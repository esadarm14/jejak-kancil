// Daftar potongan ucapan yang perlu direkam untuk soal TK dan kelas 1, dalam JSON: [[id, teks, bahasa], ...].
import { BAB, misiBab } from '../js/kurikulum.js';
import { buatMisi, periksa } from '../js/soal/mesin.js';
import { kartu } from '../js/kartu.js';
import { KELAS_BERSUARA, LAIN, PUJIAN, idUcap, ucapKeping, ucapanHasil, ucapanKartu, ucapanSoal } from '../js/soal/ucapan.js';

/** Semua ucapan satu soal, termasuk penjelasan untuk tiap jawaban yang mungkin dipilih. */
export function ucapanLengkap(q) {
  const P = ucapanSoal(q).flatMap((x) => x.p), J = q.tipe === 'pg' ? q.opsi.map((_, i) => i) : q.tipe === 'isian' ? [-1, ...q.jebakan.map((x) => x.nilai)] : q.tipe === 'urut' ? [[...q.urutan].reverse()] : [];
  for (const j of J) P.push(...ucapanHasil(q, periksa(q, j)));
  if (q.tipe === 'urut') for (const x of q.urutan) P.push(...(ucapKeping(q, x) || []));
  return P;
}
export const babBersuara = BAB.filter((b) => b.kelas <= KELAS_BERSUARA);
export function naskahSoal(benih = 2500, awal = 1) {
  const S = new Map(), tambah = (l) => l.forEach((p) => S.set(idUcap(p), p));
  [...PUJIAN, ...Object.values(LAIN)].forEach((t) => tambah([{ t }]));
  for (const b of babBersuara) {
    for (const [r, p] of b.isi) { const k = kartu(r, p || {}); tambah(ucapanKartu(k)); if (k.tabel?.inggris) tambah(k.tabel.data.map(([a]) => ({ t: a.toLowerCase(), en: true }))); }
    for (const m of misiBab(b)) for (let i = 0; i < benih; i++) for (const q of buatMisi(m.isi, 5, (awal + i) * 7919, m.jenis)) tambah(ucapanLengkap(q));
  }
  return S;
}
if (process.argv[1]?.endsWith('naskah-soal.mjs')) console.log(JSON.stringify([...naskahSoal()].map(([id, p]) => [id, p.t, p.en ? 'en' : 'id'])));
