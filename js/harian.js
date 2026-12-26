// Misi harian: tiga tugas kecil yang berganti tiap hari. Aturannya di sini, hitungannya di simpan.js.
export const HARIAN_KOSONG = { tgl: '', misi: 0, benar: 0, lab: 0, timun: 0 };
const PUTARAN = [
  { jenis: 'lab', target: 1, teks: 'Bereskan 1 tantangan di lab', ke: '#lab' },
  { jenis: 'timun', target: 1, teks: 'Dapat 3 timun di satu misi', ke: '#kelas' },
  { jenis: 'lab', target: 2, teks: 'Bereskan 2 tantangan di lab', ke: '#lab' },
];
/** Tiga misi untuk satu tanggal (YYYY-MM-DD). Tanggal yang sama selalu memberi misi yang sama. */
export function misiHari(tgl) {
  const [y, b, h] = tgl.split('-').map(Number), n = Math.round(Date.UTC(y, b - 1, h) / 864e5);
  return [{ jenis: 'misi', target: 1, teks: 'Selesaikan 1 misi', ke: '#kelas' }, { jenis: 'benar', target: [5, 8, 6][n % 3], teks: `Jawab ${[5, 8, 6][n % 3]} soal dengan benar`, ke: '#kelas' }, PUTARAN[n % 3]];
}
export const beresHari = (h) => Boolean(h.tgl) && misiHari(h.tgl).every((m) => h[m.jenis] >= m.target);
