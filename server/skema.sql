-- Akun, akses berlangganan, pesanan, dan kemajuan belajar Jejak Kancil (Supabase / Postgres).
-- Aman dijalankan ulang. Harga hanya ada di fungsi harga_paket, jadi tidak bisa diubah dari peramban.

create table if not exists public.akses (
  user_id uuid primary key references auth.users (id) on delete cascade,
  sampai timestamptz not null
);
create table if not exists public.pengelola (
  user_id uuid primary key references auth.users (id) on delete cascade
);
create table if not exists public.pesanan (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kode text not null unique,
  email text not null,
  paket text not null check (paket in ('1b', '6b', '12b')),
  harga integer not null check (harga > 0),
  metode text not null check (metode in ('midtrans', 'bca', 'bri', 'seabank', 'superbank')),
  status text not null default 'menunggu' check (status in ('menunggu', 'lunas', 'batal')),
  tautan text,
  dibuat timestamptz not null default now(),
  diproses timestamptz
);
-- Satu akun hanya punya satu pesanan transfer yang menunggu. Pesanan Midtrans dicatat satu per percobaan bayar.
create unique index if not exists pesanan_satu_menunggu on public.pesanan (user_id) where status = 'menunggu' and metode <> 'midtrans';
create table if not exists public.kemajuan (
  user_id uuid primary key references auth.users (id) on delete cascade,
  isi jsonb not null check (pg_column_size(isi) < 2000000),
  diubah timestamptz not null default now()
);

alter table public.akses enable row level security;
alter table public.pengelola enable row level security;
alter table public.pesanan enable row level security;
alter table public.kemajuan enable row level security;

revoke all on public.akses, public.pengelola, public.pesanan, public.kemajuan from anon, authenticated;
grant select on public.akses, public.pengelola, public.pesanan to authenticated;
grant select, insert, update, delete on public.kemajuan to authenticated;

create or replace function public.saya_pengelola() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.pengelola where user_id = (select auth.uid()))
$$;

drop policy if exists "baca akses sendiri" on public.akses;
create policy "baca akses sendiri" on public.akses for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "baca status pengelola sendiri" on public.pengelola;
create policy "baca status pengelola sendiri" on public.pengelola for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "baca pesanan" on public.pesanan;
create policy "baca pesanan" on public.pesanan for select to authenticated using (user_id = (select auth.uid()) or (select public.saya_pengelola()));
drop policy if exists "kemajuan sendiri" on public.kemajuan;
create policy "kemajuan sendiri" on public.kemajuan for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create or replace function public.harga_paket(p text) returns integer
language sql immutable set search_path = '' as $$
  select case p when '1b' then 15000 when '6b' then 50000 when '12b' then 90000 end
$$;

-- Membuat pesanan, atau mengubah pesanan yang masih menunggu. Tidak pernah membuka akses.
create or replace function public.buat_pesanan(p_paket text, p_metode text) returns public.pesanan
language plpgsql security definer set search_path = '' as $$
declare u uuid := (select auth.uid()); h integer := public.harga_paket(p_paket); s text; hasil public.pesanan;
begin
  if u is null then raise exception 'Masuk dulu'; end if;
  if h is null then raise exception 'Paket tidak dikenal'; end if;
  if p_metode = 'midtrans' then raise exception 'Metode tidak dikenal'; end if;
  select email into s from auth.users where id = u;
  insert into public.pesanan (user_id, kode, email, paket, harga, metode)
  values (u, 'JK-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)), coalesce(s, ''), p_paket, h, p_metode)
  on conflict (user_id) where status = 'menunggu' and metode <> 'midtrans'
  do update set paket = excluded.paket, harga = excluded.harga, metode = excluded.metode
  returning * into hasil;
  return hasil;
end $$;

-- Menambah masa akses dari tanggal habis yang masih berlaku, atau dari sekarang. Hanya dipanggil fungsi lain di berkas ini.
create or replace function public.tambah_akses(p_user uuid, p_paket text) returns void
language plpgsql security definer set search_path = '' as $$
declare lama interval := case p_paket when '1b' then interval '1 month' when '6b' then interval '6 months' when '12b' then interval '12 months' end;
begin
  insert into public.akses (user_id, sampai) values (p_user, now() + lama)
  on conflict (user_id) do update set sampai = greatest(public.akses.sampai, now()) + lama;
end $$;

-- Hanya pengelola. Harga yang dilihat pengelola ikut dikirim, supaya paket yang ditukar di saat terakhir tertolak.
create or replace function public.proses_pesanan(p_id bigint, p_lunas boolean, p_harga integer) returns public.pesanan
language plpgsql security definer set search_path = '' as $$
declare hasil public.pesanan;
begin
  if not public.saya_pengelola() then raise exception 'Hanya untuk pengelola'; end if;
  update public.pesanan set status = case when p_lunas then 'lunas' else 'batal' end, diproses = now()
  where id = p_id and status = 'menunggu' and harga = p_harga and metode <> 'midtrans' returning * into hasil;
  if hasil.id is null then raise exception 'Pesanan sudah diproses atau paketnya berubah'; end if;
  if p_lunas then perform public.tambah_akses(hasil.user_id, hasil.paket); end if;
  return hasil;
end $$;

-- Midtrans. Keempat fungsi ini hanya bisa dipanggil dari Edge Function dengan kunci rahasia, tidak dari peramban.
create or replace function public.midtrans_baru(p_user uuid, p_paket text) returns public.pesanan
language plpgsql security definer set search_path = '' as $$
declare h integer := public.harga_paket(p_paket); hasil public.pesanan;
begin
  if h is null then raise exception 'Paket tidak dikenal'; end if;
  perform pg_advisory_xact_lock(hashtext(p_user::text));
  select * into hasil from public.pesanan where user_id = p_user and metode = 'midtrans' and status = 'menunggu' and paket = p_paket and harga = h
    and tautan is not null and dibuat > now() - interval '20 hours' order by id desc limit 1;
  if found then return hasil; end if;
  if (select count(*) from public.pesanan where user_id = p_user and metode = 'midtrans' and dibuat > now() - interval '1 hour') >= 10 then raise exception 'too many'; end if;
  insert into public.pesanan (user_id, kode, email, paket, harga, metode)
  select id, 'JK-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12)), coalesce(email, ''), p_paket, h, 'midtrans' from auth.users where id = p_user
  returning * into hasil;
  if hasil.id is null then raise exception 'Akun tidak ditemukan'; end if;
  return hasil;
end $$;
create or replace function public.midtrans_tautan(p_id bigint, p_tautan text) returns void
language sql security definer set search_path = '' as $$ update public.pesanan set tautan = p_tautan where id = p_id and metode = 'midtrans' $$;
-- Aman dipanggil berulang: masa akses hanya bertambah sekali per pesanan. false berarti pesanannya tidak ada atau jumlahnya berbeda.
create or replace function public.midtrans_lunas(p_kode text, p_harga integer) returns boolean
language plpgsql security definer set search_path = '' as $$
declare o public.pesanan;
begin
  select * into o from public.pesanan where kode = p_kode and metode = 'midtrans' for update;
  if not found or o.harga <> p_harga then return false; end if;
  if o.status <> 'lunas' then
    update public.pesanan set status = 'lunas', diproses = now() where id = o.id;
    perform public.tambah_akses(o.user_id, o.paket);
  end if;
  return true;
end $$;
create or replace function public.midtrans_batal(p_kode text) returns void
language sql security definer set search_path = '' as $$ update public.pesanan set status = 'batal', diproses = now() where kode = p_kode and metode = 'midtrans' and status = 'menunggu' $$;

-- Menghapus akun sendiri beserta semua datanya.
create or replace function public.hapus_akun() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null then raise exception 'Masuk dulu'; end if;
  delete from auth.users where id = (select auth.uid());
end $$;

revoke execute on function public.saya_pengelola(), public.buat_pesanan(text, text), public.proses_pesanan(bigint, boolean, integer), public.hapus_akun() from public, anon;
grant execute on function public.saya_pengelola(), public.buat_pesanan(text, text), public.proses_pesanan(bigint, boolean, integer), public.hapus_akun() to authenticated;
revoke execute on function public.tambah_akses(uuid, text) from public, anon, authenticated;
revoke execute on function public.midtrans_baru(uuid, text), public.midtrans_tautan(bigint, text), public.midtrans_lunas(text, integer), public.midtrans_batal(text) from public, anon, authenticated;
grant execute on function public.midtrans_baru(uuid, text), public.midtrans_tautan(bigint, text), public.midtrans_lunas(text, integer), public.midtrans_batal(text) to service_role;

-- Kunci Midtrans dari Vault (nama: midtrans_server_key). Hanya terbaca oleh Edge Function. null berarti pakai secret MIDTRANS_SERVER_KEY.
create or replace function public.kunci_midtrans() returns text
language sql stable security definer set search_path = '' as $$ select decrypted_secret from vault.decrypted_secrets where name = 'midtrans_server_key' limit 1 $$;
revoke execute on function public.kunci_midtrans() from public, anon, authenticated;
grant execute on function public.kunci_midtrans() to service_role;
-- Nomor WhatsApp dari Vault (nama: nomor_wa, contoh isi 628123456789). Hanya terbaca oleh Edge Function tanya.
create or replace function public.nomor_wa() returns text
language sql stable security definer set search_path = '' as $$ select decrypted_secret from vault.decrypted_secrets where name = 'nomor_wa' limit 1 $$;
revoke execute on function public.nomor_wa() from public, anon, authenticated;
grant execute on function public.nomor_wa() to service_role;

-- Hitungan pengunjung tanpa data pribadi: hanya tanggal, nama langkah, dan jumlahnya. Siapa pun boleh menambah satu, hanya pengelola yang boleh membaca.
create table if not exists public.kunjungan (
  hari date not null,
  langkah text not null check (langkah in ('buka', 'mulai', 'misi')),
  jumlah integer not null default 0 check (jumlah >= 0),
  primary key (hari, langkah)
);
alter table public.kunjungan enable row level security;
revoke all on public.kunjungan from anon, authenticated;
grant select on public.kunjungan to authenticated;
drop policy if exists "pengelola baca kunjungan" on public.kunjungan;
create policy "pengelola baca kunjungan" on public.kunjungan for select to authenticated using ((select public.saya_pengelola()));
-- Asal pengunjung, misalnya tiktok. Baris lama tercatat sebagai lain.
alter table public.kunjungan add column if not exists asal text not null default 'lain' check (asal in ('tiktok', 'threads', 'instagram', 'whatsapp', 'youtube', 'lain'));
alter table public.kunjungan drop constraint if exists kunjungan_pkey, add constraint kunjungan_pkey primary key (hari, langkah, asal);
create or replace function public.catat_asal(p_langkah text, p_asal text) returns void
language plpgsql security definer set search_path = '' as $$
declare a text := case when p_asal in ('tiktok', 'threads', 'instagram', 'whatsapp', 'youtube', 'lain') then p_asal else 'lain' end;
begin
  if p_langkah is null or p_langkah not in ('buka', 'mulai', 'misi') then raise exception 'Langkah tidak dikenal'; end if;
  insert into public.kunjungan as k (hari, langkah, asal, jumlah) values ((now() at time zone 'Asia/Jakarta')::date, p_langkah, a, 1)
  on conflict (hari, langkah, asal) do update set jumlah = k.jumlah + 1 where k.jumlah < 1000000;
end $$;
-- Dipakai halaman versi lama yang masih terbuka di perangkat orang.
create or replace function public.catat_kunjungan(p_langkah text) returns void
language sql security definer set search_path = '' as $$ select public.catat_asal(p_langkah, 'lain') $$;
revoke execute on function public.catat_asal(text, text), public.catat_kunjungan(text) from public;
grant execute on function public.catat_asal(text, text), public.catat_kunjungan(text) to anon, authenticated;
