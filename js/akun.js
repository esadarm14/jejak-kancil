// Akun orang tua, akses berlangganan, dan kemajuan yang ikut ke perangkat lain. Berbicara langsung dengan Supabase lewat fetch.
// Selama KONFIG.akun kosong, semua yang ada di sini tidur dan situs berjalan tanpa akun.
import { KONFIG } from './konfig.js';
import { semuaIsi, pasangIsi, lepasIsi, gabung, rapikan, saatBerubah } from './simpan.js';

const KUNCI = 'jejak-kancil:akun', { url, kunci } = KONFIG.akun;
/** true bila situs ini memakai akun orang tua. */
export const berakun = Boolean(url && kunci);
/** true bila bab selain Bab 1 butuh akses berbayar. */
export const berjualan = Boolean(berakun && KONFIG.jualan);
const gudang = (() => { try { return globalThis.localStorage ?? null; } catch { return null; } })();
let S = null, jadwal = null, segar = null, tarik = false;
const baca = () => { try { return JSON.parse(gudang?.getItem(KUNCI)) || null; } catch { return null; } };
if (berakun) S = baca();
const simpan = () => { try { if (S) gudang?.setItem(KUNCI, JSON.stringify(S)); else gudang?.removeItem(KUNCI); } catch { /* tetap masuk selama halaman terbuka */ } };
globalThis.addEventListener?.('storage', (e) => { if (berakun && e.key === KUNCI) S = baca(); });

export const pengguna = () => (S ? { email: S.email, sampai: S.sampai || null, pengelola: Boolean(S.pengelola) } : null);
export const aksesBerlaku = (kini = Date.now()) => Boolean(S && (S.pengelola || (S.sampai && Date.parse(S.sampai) > kini)));
/** Bab pertama tiap mata pelajaran selalu gratis. */
export const babTerbuka = (bab) => !berjualan || bab.urut === 1 || aksesBerlaku();
export const ujianTerbuka = () => !berjualan || aksesBerlaku();

const PESAN = [
  [/invalid login credentials/i, 'Email atau kata sandinya belum cocok.'], [/email not confirmed/i, 'Emailnya belum dikonfirmasi. Buka tautan yang kami kirim ke emailmu.'], [/already (been )?registered/i, 'Email ini sudah punya akun. Coba masuk.'],
  [/password should|weak.?password/i, 'Kata sandinya terlalu mudah ditebak. Pakai paling sedikit 8 huruf dan angka.'], [/different from the old/i, 'Kata sandi baru harus berbeda dari yang lama.'], [/rate limit|too many|security purposes/i, 'Terlalu sering mencoba. Tunggu beberapa menit, lalu coba lagi.'],
  [/invalid.*email|validate email/i, 'Alamat emailnya belum benar.'], [/sudah diproses/i, 'Pesanan ini sudah diproses atau paketnya baru diganti. Muat ulang daftarnya.'],
];
export class GalatAkun extends Error { constructor(pesan, status = 0) { super(pesan); this.status = status; } }
async function kirim(jalan, { metode = 'POST', isi, token, kepala = {} } = {}) {
  let j; try { j = await fetch(url + jalan, { method: metode, headers: { apikey: kunci, 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...kepala }, body: isi === undefined ? undefined : JSON.stringify(isi) }); } catch { throw new GalatAkun('Tidak tersambung. Periksa internet, lalu coba lagi.'); }
  const t = await j.text(); let d = null; try { d = t ? JSON.parse(t) : null; } catch { /* bukan JSON */ }
  if (!j.ok) { const m = String(d?.msg || d?.message || d?.error_description || d?.error || ''); throw new GalatAkun(PESAN.find(([p]) => p.test(m))?.[1] || 'Ada gangguan di server. Coba lagi sebentar.', j.status); }
  return d;
}
const pasangSesi = (d) => { S = { ...(S?.id === d.user.id ? S : {}), token: d.access_token, segar: d.refresh_token, habis: Date.now() + (d.expires_in || 3600) * 1000, id: d.user.id, email: d.user.email }; simpan(); };
async function token() {
  if (!S) throw new GalatAkun('Masuk dulu.', 401);
  if (S.habis - Date.now() > 60000) return S.token;
  segar ||= kirim('/auth/v1/token?grant_type=refresh_token', { isi: { refresh_token: S.segar } }).then(pasangSesi).catch((e) => {
    const l = baca(); if (l && S && l.segar !== S.segar) { S = l; return; } // tab lain sudah menyegarkannya
    if (e.status === 400 || e.status === 401) { S = null; simpan(); throw new GalatAkun('Sesi berakhir. Masuk lagi, ya.', 401); } throw e;
  }).finally(() => { segar = null; });
  await segar; return S.token;
}
const data = async (jalan, o = {}) => kirim('/rest/v1/' + jalan, { metode: 'GET', ...o, token: await token() });
const rpc = (nama, isi = {}) => data(`rpc/${nama}`, { metode: 'POST', isi });
// Email yang terakhir meminta tautan di perangkat ini. Tautan untuk email lain harus disetujui dulu, supaya tidak ada yang dimasukkan diam-diam ke akun orang lain.
const MINTA = 'jejak-kancil:minta', diminta = () => { try { return gudang?.getItem(MINTA); } catch { return null; } }, ingatMinta = (e) => { try { if (e) gudang?.setItem(MINTA, e.toLowerCase()); else gudang?.removeItem(MINTA); } catch { /* nanti ditanya */ } };
const pulang = () => encodeURIComponent(location.origin + location.pathname);

/** Kembali true bila langsung masuk, false bila emailnya harus dikonfirmasi dulu. */
export async function daftar(email, sandi) { ingatMinta(email); const d = await kirim(`/auth/v1/signup?redirect_to=${pulang()}`, { isi: { email, password: sandi } }); if (!d?.access_token) return false; pasangSesi(d); await perbarui(); return true; }
export async function masuk(email, sandi) { pasangSesi(await kirim('/auth/v1/token?grant_type=password', { isi: { email, password: sandi } })); await perbarui(); }
export const lupaSandi = (email) => { ingatMinta(email); return kirim(`/auth/v1/recover?redirect_to=${pulang()}`, { isi: { email } }); };
export const gantiSandi = async (sandi) => { await kirim('/auth/v1/user', { metode: 'PUT', isi: { password: sandi }, token: await token() }); };
/** Kemajuan dikirim dulu ke akun, baru perangkat dikosongkan. Gagal mengirim berarti tidak jadi keluar. */
export async function keluar() {
  clearTimeout(jadwal); await sinkron(); const t = await token(); S = null; simpan(); lepasIsi();
  await kirim('/auth/v1/logout?scope=local', { token: t }).catch(() => {});
}
export async function hapusAkun() { await rpc('hapus_akun'); clearTimeout(jadwal); S = null; simpan(); lepasIsi(); }

/** Mengambil masa akses dan kemajuan terbaru. */
export async function perbarui() {
  const [a, p] = await Promise.all([data('akses?select=sampai'), data('pengelola?select=user_id')]);
  if (!S) return; S.sampai = a[0]?.sampai || null; S.pengelola = p.length > 0; simpan(); await sinkron();
}
export async function sinkron() {
  const id = S?.id, [l] = await data('kemajuan?select=isi'), awan = l && rapikan(l.isi); if (S?.id !== id) return;
  if (awan) { tarik = true; try { pasangIsi(gabung(semuaIsi(), awan)); } finally { tarik = false; } }
  await data('kemajuan?on_conflict=user_id', { metode: 'POST', isi: { user_id: id, isi: semuaIsi(), diubah: new Date().toISOString() }, kepala: { Prefer: 'resolution=merge-duplicates,return=minimal' } });
}
if (berakun) saatBerubah(() => { if (!S || tarik) return; clearTimeout(jadwal); jadwal = setTimeout(() => { sinkron().catch(() => { /* dicoba lagi pada perubahan berikutnya */ }); }, 4000); });

// ---------- Pesanan ----------
export const buatPesanan = (paket, metode) => rpc('buat_pesanan', { p_paket: paket, p_metode: metode });
/** Membuat transaksi Midtrans dan mengembalikan alamat halaman bayarnya. */
export async function bayarMidtrans(paket) {
  const d = await kirim('/functions/v1/bayar', { isi: { paket }, token: await token() }); let u; try { u = new URL(d.tautan); } catch { u = null; }
  if (!u || u.protocol !== 'https:' || !/(^|\.)midtrans\.com$/.test(u.hostname)) throw new GalatAkun('Halaman bayarnya belum bisa dibuka. Coba lagi sebentar.'); return u.href;
}
export const pesananku = async () => { await token(); return data(`pesanan?user_id=eq.${S.id}&select=*&order=id.desc&limit=10`); };
/** Jumlah pengunjung per hari. Hanya terbaca oleh pengelola. */
export const bacaKunjungan = () => data('kunjungan?select=hari,langkah,asal,jumlah&order=hari.desc&limit=1000');
export const semuaPesanan = () => data('pesanan?select=*&order=id.desc&limit=200');
export const prosesPesanan = (o, lunas) => rpc('proses_pesanan', { p_id: o.id, p_lunas: lunas, p_harga: o.harga });

/** Tautan dari email (konfirmasi akun, ganti kata sandi) kembali ke sini dengan token di belakang tanda #. */
export function terimaTautan(setuju) {
  if (!berakun || !/(^|[#&])(access_token|error_description)=/.test(location.hash)) return null;
  const p = new URLSearchParams(location.hash.slice(1)), t = p.get('access_token'); history.replaceState(null, '', location.pathname + location.search + '#akun');
  if (!t) return { galat: 'Tautannya sudah tidak berlaku. Minta tautan baru, lalu buka yang paling akhir.' };
  const jadi = kirim('/auth/v1/user', { metode: 'GET', token: t }).then(async (user) => { if (diminta() !== user.email && !(await setuju(user.email))) return false; ingatMinta(''); pasangSesi({ access_token: t, refresh_token: p.get('refresh_token'), expires_in: Number(p.get('expires_in')) || 3600, user }); await perbarui(); return true; });
  return { jadi, sandi: p.get('type') === 'recovery' };
}
