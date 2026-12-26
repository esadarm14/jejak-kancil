// Rapor yang dikirim lewat tautan. Isinya ada di alamat setelah tanda #, jadi tidak dikirim ke server situs.
import { cariBab } from './kurikulum.js';

const angka = (x, maks = 99999) => (Number.isFinite(x) ? Math.min(maks, Math.max(0, Math.round(x))) : 0);
const ujianSah = (id) => /^s-\d-[a-z]+-(sts|sas)(-[12])?$|^t-[69]-[a-z]+$/.test(id) || Boolean(cariBab(id));
export function kemasRapor({ nama = '', kelas = null, data, tanggal }) {
  const q = Object.entries(data.topik).filter(([, t]) => t.b + t.s).sort((a, b) => b[1].b + b[1].s - a[1].b - a[1].s).slice(0, 40).map(([k, t]) => [k, t.b, t.s, t.belok || []]);
  const u = Object.entries(data.ujian).filter(([, l]) => l.length).sort((a, b) => b[1][b[1].length - 1].ts - a[1][a[1].length - 1].ts).slice(0, 12).map(([id, l]) => [id, l[l.length - 1].nilai]);
  const b = new TextEncoder().encode(JSON.stringify([1, nama.slice(0, 24), kelas, tanggal, data.hari.length, q, u]));
  return btoa(Array.from(b, (x) => String.fromCharCode(x)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
/** Kembali null bila tautannya rusak. Tautan bisa dibuat siapa saja, jadi semua isinya diperiksa. */
export function bukaKiriman(kode) {
  try {
    if (kode.length > 12000) return null;
    const x = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(kode.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));
    if (!Array.isArray(x) || x[0] !== 1 || typeof x[1] !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(x[3]) || Number.isNaN(Date.parse(x[3])) || !Array.isArray(x[5]) || !Array.isArray(x[6])) return null;
    const topik = Object.create(null); x[5].slice(0, 40).forEach((t) => { if (Array.isArray(t) && typeof t[0] === 'string') topik[t[0]] = { b: angka(t[1]), s: angka(t[2]), belok: (Array.isArray(t[3]) ? t[3] : []).slice(0, 5).map((n) => angka(n)) }; });
    return { nama: x[1].slice(0, 24), kelas: Number.isInteger(x[2]) && x[2] >= 0 && x[2] <= 9 ? x[2] : null, tanggal: x[3], hari: angka(x[4]), topik, ujian: x[6].slice(0, 12).filter((u) => Array.isArray(u) && typeof u[0] === 'string' && ujianSah(u[0])).map((u) => ({ id: u[0], nilai: angka(u[1], 100) })) };
  } catch { return null; }
}
