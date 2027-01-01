// Pemakaian: node alat/naskah-soal.mjs [kelas,kelas] [banyak benih] [benih awal]
// Daftar potongan ucapan yang perlu direkam untuk soal TK sampai kelas 6, dalam JSON: [[id, teks, bahasa], ...].
import { BAB, misiBab } from '../js/kurikulum.js';
import { buatMisi, periksa } from '../js/soal/mesin.js';
import { kartu } from '../js/kartu.js';
import { buatPR } from '../js/tampil/pr.js';
import { bisaPR } from '../js/maju.js';
import { KELAS_BERSUARA, LAIN, PUJIAN, bilangan, idUcap, inggris, ucapanPR, ucapKeping, ucapanHasil, ucapanKartu, ucapanSoal } from '../js/soal/ucapan.js';

/** Semua ucapan satu soal, termasuk penjelasan untuk tiap jawaban yang mungkin dipilih. */
export function ucapanLengkap(q) {
  const P = ucapanSoal(q).flatMap((x) => x.p), J = q.tipe === 'pg' ? q.opsi.map((_, i) => i) : q.tipe === 'isian' ? [-1, ...q.jebakan.map((x) => x.nilai)] : q.tipe === 'urut' ? [[...q.urutan].reverse()] : [];
  for (const j of J) P.push(...ucapanHasil(q, periksa(q, j)));
  if (q.tipe === 'urut') for (const x of q.urutan) P.push(...(ucapKeping(q, x) || []));
  return P;
}
export const babBersuara = BAB.filter((b) => b.kelas <= KELAS_BERSUARA);
export function naskahSoal({ benih = 250, awal = 1, kelas = null } = {}) {
  const S = new Map(), tambah = (l) => l.forEach((p) => S.set(idUcap(p), p));
  [...PUJIAN, ...Object.values(LAIN)].forEach((t) => tambah([{ t }]));
  // Semua bilangan bulat yang mungkin disambung, di tengah dan di akhir kalimat.
  for (const n of [...Array(100).keys(), ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((i) => [i * 100, i * 1000]), 10000, 11000, 2e6, 1e6]) bilangan(n).forEach((t) => tambah([{ t }, { t: `${t}.` }]));
  for (const b of babBersuara.filter((x) => !kelas || kelas.includes(x.kelas))) {
    for (const [r, p] of b.isi) { const k = kartu(r, p || {}); tambah(ucapanKartu(k, b.mapel === 'bing')); if (k.tabel?.inggris) tambah(k.tabel.data.flatMap(([a]) => inggris(a))); }
    if (bisaPR(b)) for (let i = 0; i < benih; i++) for (const { q, jawab } of buatPR(b, (awal + i) * 31)) tambah(ucapanPR(q, q.opsi[jawab]));
    for (const m of misiBab(b)) for (let i = 0; i < benih; i++) for (const q of buatMisi(m.isi, 5, (awal + i) * 7919, m.jenis)) tambah(ucapanLengkap(q));
  }
  return S;
}
if (process.argv[1]?.endsWith('naskah-soal.mjs')) { const [k, n, a] = process.argv.slice(2); process.stdout.write(JSON.stringify([...naskahSoal({ kelas: k && k !== 'semua' ? k.split(',').map(Number) : null, benih: Number(n) || undefined, awal: Number(a) || undefined })].map(([id, p]) => [id, p.t, p.en ? 'en' : 'id']))); }
