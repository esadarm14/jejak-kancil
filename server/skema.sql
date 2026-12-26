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
  metode text not null check (metode in ('qris', 'bca', 'bri', 'seabank', 'superbank')),
  status text not null default 'menunggu' check (status in ('menunggu', 'lunas', 'batal')),
  dibuat timestamptz not null default now(),
  diproses timestamptz
);
-- Satu akun hanya punya satu pesanan yang menunggu.
create unique index if not exists pesanan_satu_menunggu on public.pesanan (user_id) where status = 'menunggu';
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
  select email into s from auth.users where id = u;
  insert into public.pesanan (user_id, kode, email, paket, harga, metode)
  values (u, 'JK-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)), coalesce(s, ''), p_paket, h, p_metode)
  on conflict (user_id) where status = 'menunggu'
  do update set paket = excluded.paket, harga = excluded.harga, metode = excluded.metode
  returning * into hasil;
  return hasil;
end $$;

-- Hanya pengelola. Harga yang dilihat pengelola ikut dikirim, supaya paket yang ditukar di saat terakhir tertolak. Lunas menambah masa akses dari tanggal habis yang masih berlaku, atau dari sekarang.
create or replace function public.proses_pesanan(p_id bigint, p_lunas boolean, p_harga integer) returns public.pesanan
language plpgsql security definer set search_path = '' as $$
declare hasil public.pesanan; lama interval;
begin
  if not public.saya_pengelola() then raise exception 'Hanya untuk pengelola'; end if;
  update public.pesanan set status = case when p_lunas then 'lunas' else 'batal' end, diproses = now()
  where id = p_id and status = 'menunggu' and harga = p_harga returning * into hasil;
  if hasil.id is null then raise exception 'Pesanan sudah diproses atau paketnya berubah'; end if;
  if p_lunas then
    lama := case hasil.paket when '1b' then interval '1 month' when '6b' then interval '6 months' else interval '12 months' end;
    insert into public.akses (user_id, sampai) values (hasil.user_id, now() + lama)
    on conflict (user_id) do update set sampai = greatest(public.akses.sampai, now()) + lama;
  end if;
  return hasil;
end $$;

-- Menghapus akun sendiri beserta semua datanya.
create or replace function public.hapus_akun() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null then raise exception 'Masuk dulu'; end if;
  delete from auth.users where id = (select auth.uid());
end $$;

revoke execute on function public.saya_pengelola(), public.buat_pesanan(text, text), public.proses_pesanan(bigint, boolean, integer), public.hapus_akun() from public, anon;
grant execute on function public.saya_pengelola(), public.buat_pesanan(text, text), public.proses_pesanan(bigint, boolean, integer), public.hapus_akun() to authenticated;
