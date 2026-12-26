// Perhitungan kemajuan dari data yang tersimpan: per bab, per topik, dan apa yang sebaiknya dikerjakan berikutnya.
import { BAB, misiBab, cariBab, punyaLangkah, judulMisi } from './kurikulum.js';
import { data, profil, kunciTopik, timunMisi, hariIni } from './simpan.js';

/** Semua perhentian sebuah bab, berurutan, beserta status selesainya. */
export function hentiBab(bab, namaLab = () => null) {
  const d = data(), out = [{ jenis: 'ringkasan', judul: 'Ringkasan', url: `#ringkasan-${bab.id}`, selesai: Boolean(d.lab[`ringkas-${bab.id}`]) }];
  bab.lab.forEach((id) => { const judul = namaLab(id); if (judul) out.push({ jenis: 'lab', judul, url: `#lab-${id}`, selesai: Boolean(d.lab[id]) }); });
  misiBab(bab).forEach((m) => { const t = timunMisi(bab.id, m.no); out.push({ jenis: 'misi', no: m.no, judul: m.judul, url: `#misi-${bab.id}-${m.no}`, timun: t, selesai: t !== null }); });
  if (bisaPR(bab)) out.push({ jenis: 'pr', judul: 'PR Kancil', url: `#pr-${bab.id}`, selesai: Boolean(d.pr[bab.id]) });
  const u = d.ujian[bab.id]; out.push({ jenis: 'ujian', judul: 'Ujian bab', url: `#ujian-${bab.id}`, selesai: Boolean(u?.length), nilai: u?.length ? Math.max(...u.map((x) => x.nilai)) : null });
  return out;
}
export const bisaPR = (bab) => bab.kelas > 0 && bab.isi.some(([r]) => punyaLangkah(r));
export function kemajuanBab(bab) {
  const m = misiBab(bab), t = m.map((x) => timunMisi(bab.id, x.no)), selesai = t.filter((x) => x !== null).length;
  return { selesai, total: m.length, persen: Math.round((selesai / m.length) * 100), timun: t.reduce((a, x) => a + (x || 0), 0) };
}
/** Cap paspor sebuah bab: null bila babnya belum tamat, selain itu { tanggal, emas }. Emas berarti semua timunnya lengkap. */
export function capBab(bab) {
  const k = kemajuanBab(bab), d = data(), t = d.cap[bab.id]; if (!t && k.selesai < k.total) return null;
  return { tanggal: t || hariIni(new Date(Math.max(...misiBab(bab).map((m) => d.misi[`${bab.id}#${m.no}`].ts)))), emas: k.timun === 3 * k.total };
}
/** Bab yang terakhir dikerjakan dan misi berikutnya, atau null bila belum pernah mulai. */
export function lanjutan() {
  const akhir = Object.entries(data().misi).sort((a, b) => b[1].ts - a[1].ts)[0]; if (!akhir) return null;
  let bab = cariBab(akhir[0].split('#')[0]); if (!bab) return null;
  const cari = (b) => misiBab(b).find((m) => timunMisi(b.id, m.no) === null);
  let m = cari(bab);
  if (!m) { const l = BAB.filter((x) => x.kelas === bab.kelas && x.mapel === bab.mapel); bab = l.slice(l.indexOf(bab) + 1).find(cari) || null; if (!bab) return null; m = cari(bab); }
  return { bab, misi: m };
}
/** Daftar topik yang pernah dikerjakan. Topik yang muncul di beberapa kelas dicatat pada kelas anak, atau kelas yang paling dekat.
 *  Bentuknya { kunci, resep, p, judul, mapel, kelas, b, s, persen, belok }. */
export function daftarTopik() {
  const T = data().topik, peta = new Map(), k0 = profil().kelas ?? lanjutan()?.bab.kelas ?? 0, urut = [...BAB].sort((a, b) => Math.abs(a.kelas - k0) - Math.abs(b.kelas - k0));
  for (const bab of urut) for (const [r, p] of bab.isi) { const k = kunciTopik(r, p); if (T[k] && !peta.has(k)) { const { b, s, belok } = T[k]; if (b + s) peta.set(k, { kunci: k, resep: r, p: p || {}, judul: judulMisi(r, p), mapel: bab.mapel, kelas: bab.kelas, bab: bab.id, b, s, persen: Math.round((b / (b + s)) * 100), belok }); } }
  return [...peta.values()];
}
