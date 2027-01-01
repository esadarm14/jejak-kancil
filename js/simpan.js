// Penyimpanan kemajuan di perangkat ini (localStorage). Salinan di akun, bila dipakai, diurus oleh akun.js.
import { KONFIG } from './konfig.js';
import { HARIAN_KOSONG, beresHari } from './harian.js';

let gudang = null;
try { gudang = globalThis.localStorage; gudang.setItem('jk-uji', '1'); gudang.removeItem('jk-uji'); } catch { gudang = null; }
export const bisaSimpan = () => Boolean(gudang);

const MAKS_SALAH = 40;
const kosong = () => ({ misi: {}, topik: {}, salah: [], ujian: {}, pr: {}, lab: {}, cap: {}, hari: [], stiker: {}, bintang: {}, peti: [], harian: { ...HARIAN_KOSONG } });
const TANGGAL = /^\d{4}-\d{2}-\d{2}$/;
const profilBaru = (nama = '', kelas = null) => ({ id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nama, kelas, data: kosong() });
let isi = null;
const pendengar = new Set();
export const saatBerubah = (f) => { pendengar.add(f); return () => pendengar.delete(f); };
// Tab lain menyimpan sesuatu: buang salinan di memori supaya tulisan berikutnya tidak menimpa kemajuan dari tab itu.
globalThis.addEventListener?.('storage', (e) => { if (gudang && (e.key === KONFIG.kunciSimpan || e.key === null)) { isi = null; pendengar.forEach((f) => f()); } });

/** Membersihkan data dari penyimpanan atau berkas cadangan: hanya bentuk yang dikenal yang diterima. */
export function rapikan(x) {
  if (!x || typeof x !== 'object' || !Array.isArray(x.profil)) return null;
  const angka = (v, d = 0) => (Number.isFinite(v) ? v : d), obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const profil = x.profil.slice(0, 40).filter((p) => p && typeof p === 'object').map((p, i) => {
    const d = obj(p.data), hasil = kosong();
    for (const [k, v] of Object.entries(obj(d.misi))) hasil.misi[k] = { timun: Math.min(3, Math.max(0, angka(v?.timun))), kali: angka(v?.kali, 1), ts: angka(v?.ts) };
    for (const [k, v] of Object.entries(obj(d.topik))) hasil.topik[k] = { b: angka(v?.b), s: angka(v?.s), belok: (Array.isArray(v?.belok) ? v.belok : []).slice(0, 12).map((n) => angka(n)) };
    for (const [k, v] of Object.entries(obj(d.ujian))) hasil.ujian[k] = (Array.isArray(v) ? v : []).slice(-20).map((u) => ({ nilai: angka(u?.nilai), ts: angka(u?.ts), menit: angka(u?.menit) }));
    for (const k of ['pr', 'lab']) for (const [a, v] of Object.entries(obj(d[k]))) hasil[k][a] = angka(v);
    for (const [k, v] of Object.entries(obj(d.cap))) if (TANGGAL.test(v)) hasil.cap[k] = v;
    for (const [k, v] of Object.entries(obj(d.stiker))) if (TANGGAL.test(v)) hasil.stiker[k] = v;
    for (const [k, v] of Object.entries(obj(d.bintang))) if (TANGGAL.test(v)) hasil.bintang[k] = v;
    hasil.peti = [...new Set((Array.isArray(d.peti) ? d.peti : []).filter((t) => TANGGAL.test(t)))].slice(-400);
    if (TANGGAL.test(d.harian?.tgl)) for (const k of Object.keys(HARIAN_KOSONG)) hasil.harian[k] = k === 'tgl' ? d.harian.tgl : Math.max(0, angka(d.harian[k]));
    hasil.salah = (Array.isArray(d.salah) ? d.salah : []).slice(-MAKS_SALAH).filter((s) => s && typeof s.resep === 'string' && Number.isFinite(s.benih)).map((s) => ({ resep: s.resep, p: obj(s.p), benih: s.benih, bentuk: ['pg', 'isian', 'bs', 'urut'].includes(s.bentuk) ? s.bentuk : 'pg', jawab: s.jawab ?? null, ts: angka(s.ts) }));
    hasil.hari = (Array.isArray(d.hari) ? d.hari : []).filter((t) => TANGGAL.test(t)).slice(-400);
    const kelas = Number.isInteger(p.kelas) && p.kelas >= 0 && p.kelas <= 9 ? p.kelas : null;
    return { id: typeof p.id === 'string' && /^\w{1,24}$/.test(p.id) ? p.id : 'p' + i, nama: String(p.nama ?? '').slice(0, 24), kelas, data: hasil };
  });
  if (!profil.length) return null;
  const hapus = (Array.isArray(x.hapus) ? x.hapus : []).filter((i) => typeof i === 'string' && /^\w{1,24}$/.test(i)).slice(-100);
  return { v: 1, ...(hapus.length ? { hapus } : {}), aktif: profil.some((p) => p.id === x.aktif) ? x.aktif : profil[0].id, suara: x.suara !== false, profil };
}
function muat() {
  if (isi) return isi;
  try { const t = gudang?.getItem(KONFIG.kunciSimpan); if (t) isi = rapikan(JSON.parse(t)); } catch { isi = null; }
  if (!isi) { const p = profilBaru(); isi = { v: 1, aktif: p.id, suara: true, profil: [p] }; }
  return isi;
}
function tulis() { try { gudang?.setItem(KONFIG.kunciSimpan, JSON.stringify(isi)); } catch { /* penyimpanan penuh atau ditolak: kemajuan tetap ada selama halaman terbuka */ } pendengar.forEach((f) => f()); }

// ---------- Profil ----------
export const semuaProfil = () => muat().profil;
export const profil = () => { const m = muat(); return m.profil.find((p) => p.id === m.aktif) || m.profil[0]; };
export const data = () => profil().data;
/** Profil pertama lahir tanpa nama. Mengisi nama berarti menamai profil itu, supaya kemajuan yang sudah ada tetap ikut. */
export function tambahProfil(nama, kelas) {
  const m = muat(), p0 = m.profil[0];
  if (m.profil.length === 1 && !p0.nama) { p0.nama = nama; p0.kelas = kelas ?? p0.kelas; } else { const p = profilBaru(nama, kelas); m.profil.push(p); m.aktif = p.id; }
  tulis();
}
export function ubahProfil(id, ubahan) { const p = muat().profil.find((x) => x.id === id); if (p) { Object.assign(p, ubahan); tulis(); } }
export function pilihProfil(id) { const m = muat(); if (m.profil.some((p) => p.id === id)) { m.aktif = id; tulis(); } }
export function hapusProfil(id) { const m = muat(); m.hapus = [...(m.hapus || []), id]; m.profil = m.profil.filter((p) => p.id !== id); if (!m.profil.length) m.profil.push(profilBaru()); if (!m.profil.some((p) => p.id === m.aktif)) m.aktif = m.profil[0].id; tulis(); }
export const suaraNyala = () => muat().suara;
export function aturSuara(nyala) { muat().suara = nyala; tulis(); }

// ---------- Kemajuan ----------
export const hariIni = (t = new Date()) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
export const kunciTopik = (resep, p = {}) => { const k = Object.keys(p).filter((x) => x !== 'balik').sort().map((x) => `${x}=${p[x]}`).join(','); return k ? `${resep}|${k}` : resep; };
const tandaiHari = (d) => { const h = hariIni(); if (d.hari[d.hari.length - 1] !== h) d.hari.push(h); };
/** Hitungan misi harian. Kembali ke nol di hari baru, dan petinya dicatat sekali saat ketiganya beres. */
function hitungHarian(d, k) { const t = hariIni(); if (d.harian.tgl !== t) d.harian = { ...HARIAN_KOSONG, tgl: t }; d.harian[k]++; if (beresHari(d.harian) && !d.peti.includes(t)) d.peti.push(t); }
export function catatStiker(id) { const d = data(); d.stiker[id] ||= hariIni(); tulis(); }
/** Bintang lab: satu untuk tiap bagian yang selesai, kuncinya lab:bagian. Hasilnya true hanya untuk bintang baru. */
export function catatBintang(lab, bagian) { const d = data(), k = `${lab}:${bagian}`; if (d.bintang[k]) return false; d.bintang[k] = hariIni(); tandaiHari(d); tulis(); return true; }
export const punyaBintang = (lab, bagian) => Boolean(data().bintang[`${lab}:${bagian}`]);
export function catatSoal(q, hasil, jawab, bentuk = q.tipe) {
  const d = data(), k = kunciTopik(q.resep, q.p), t = (d.topik[k] ||= { b: 0, s: 0, belok: [] });
  if (hasil.benar) { t.b++; hitungHarian(d, 'benar'); } else { t.s++; if (Number.isInteger(hasil.belok)) t.belok[hasil.belok] = (t.belok[hasil.belok] || 0) + 1; for (let i = 0; i < t.belok.length; i++) t.belok[i] ||= 0; d.salah.push({ resep: q.resep, p: q.p, benih: q.benih, bentuk, jawab, ts: Date.now() }); d.salah = d.salah.slice(-MAKS_SALAH); }
  tandaiHari(d); tulis();
}
export function catatMisi(bab, no, timun) { const d = data(), k = `${bab}#${no}`, l = d.misi[k]; d.misi[k] = { timun: Math.max(timun, l?.timun || 0), kali: (l?.kali || 0) + 1, ts: Date.now() }; hitungHarian(d, 'misi'); if (timun === 3) hitungHarian(d, 'timun'); tandaiHari(d); tulis(); }
/** Cap paspor diberi sekali, pada hari babnya tamat. Mengulang misi tidak mengubah tanggalnya. Hasilnya true hanya untuk cap baru. */
export function catatCap(bab) { const d = data(); if (d.cap[bab]) return false; d.cap[bab] = hariIni(); tulis(); return true; }
export function catatUjian(id, nilai, menit) { const d = data(); (d.ujian[id] ||= []).push({ nilai, menit, ts: Date.now() }); d.ujian[id] = d.ujian[id].slice(-20); tandaiHari(d); tulis(); }
export function catatAngka(jenis, id, nilai) { const d = data(); d[jenis][id] = Math.max(nilai, d[jenis][id] || 0); if (jenis === 'lab' && !id.startsWith('ringkas-')) hitungHarian(d, 'lab'); tandaiHari(d); tulis(); }
export const timunMisi = (bab, no) => data().misi[`${bab}#${no}`]?.timun ?? null;

/** Hari belajar berturut-turut sampai hari ini (atau kemarin bila hari ini belum belajar). */
export function runtun(hari = data().hari, sekarang = new Date()) {
  const ada = new Set(hari), t = new Date(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate()); let k = 0;
  if (!ada.has(hariIni(t))) t.setDate(t.getDate() - 1);
  while (ada.has(hariIni(t))) { k++; t.setDate(t.getDate() - 1); }
  return k;
}

// ---------- Cadangan ----------
export const cadangan = () => JSON.stringify({ aplikasi: KONFIG.nama, dibuat: new Date().toISOString(), ...muat() }, null, 1);
export function pulihkan(teks) { let x = null; try { x = rapikan(JSON.parse(teks)); } catch { /* bukan JSON */ } if (!x) return false; isi = x; tulis(); return true; }
export function kosongkan() { const p = profilBaru(), hapus = [...(muat().hapus || []), ...muat().profil.map((x) => x.id)].slice(-100); isi = { hapus, v: 1, aktif: p.id, suara: true, profil: [p] }; tulis(); }

// ---------- Kemajuan di akun ----------
export const semuaIsi = () => muat();
/** Memasang isi dari akun ke perangkat ini. */
export function pasangIsi(x) { const y = rapikan(x); if (y) { isi = y; tulis(); } }
/** Mengosongkan perangkat saat keluar dari akun, tanpa menandai profilnya sebagai dihapus. */
export function lepasIsi() { const p = profilBaru(); isi = { v: 1, aktif: p.id, suara: muat().suara, profil: [p] }; tulis(); }
/** Menggabungkan kemajuan dua perangkat. Yang lebih maju dipakai, profil yang pernah dihapus tidak hidup lagi. */
export function gabung(a, b) {
  const hapus = [...new Set([...(a.hapus || []), ...(b.hapus || [])])].slice(-100), peta = new Map();
  for (const p of [...a.profil, ...b.profil]) { if (hapus.includes(p.id)) continue; const l = peta.get(p.id); peta.set(p.id, l ? { ...l, nama: l.nama || p.nama, kelas: l.kelas ?? p.kelas, data: gabungData(l.data, p.data) } : p); }
  const berisi = (p) => p.nama || p.data.hari.length; let profil = [...peta.values()]; if (profil.some(berisi)) profil = profil.filter(berisi);
  return rapikan({ v: 1, hapus, aktif: a.aktif, suara: a.suara, profil: profil.length ? profil : [profilBaru()] });
}
function gabungData(a, b) {
  const h = kosong(), dua = (k, f) => { for (const x of new Set([...Object.keys(a[k]), ...Object.keys(b[k])])) h[k][x] = !(x in a[k]) ? b[k][x] : !(x in b[k]) ? a[k][x] : f(a[k][x], b[k][x]); };
  const unik = (l) => [...new Map(l.map((x) => [x.ts + '|' + (x.benih ?? x.nilai), x])).values()].sort((x, y) => x.ts - y.ts);
  dua('misi', (x, y) => ({ timun: Math.max(x.timun, y.timun), kali: Math.max(x.kali, y.kali), ts: Math.max(x.ts, y.ts) }));
  dua('topik', (x, y) => (x.b + x.s >= y.b + y.s ? x : y)); dua('ujian', (x, y) => unik([...x, ...y]).slice(-20)); dua('pr', Math.max); dua('lab', Math.max); dua('cap', (x, y) => (x < y ? x : y)); dua('stiker', (x, y) => (x < y ? x : y)); dua('bintang', (x, y) => (x < y ? x : y));
  h.peti = [...new Set([...a.peti, ...b.peti])].sort().slice(-400);
  h.harian = a.harian.tgl === b.harian.tgl ? Object.fromEntries(Object.keys(HARIAN_KOSONG).map((k) => [k, k === 'tgl' ? a.harian.tgl : Math.max(a.harian[k], b.harian[k])])) : { ...(a.harian.tgl > b.harian.tgl ? a.harian : b.harian) };
  h.salah = unik([...a.salah, ...b.salah]).slice(-MAKS_SALAH); h.hari = [...new Set([...a.hari, ...b.hari])].sort().slice(-400); return h;
}
