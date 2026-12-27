// Semua kalimat yang diucapkan Kancil di pelajaran terpandu. Rekamannya ada di suara/kancil, dibuat dengan alat/rekam-suara.py.
import { CERNA, DARAH } from './pelajaran.js';

export const SALAH = 'Belum tepat. Ingat lagi yang tadi kita lihat, lalu coba pilihan lain.';
export const URUT_AWAL = 'Bukan itu. Dari mana perjalanannya mulai?';
export const urutLanjut = (nama) => `Bukan itu. Apa yang ada setelah ${nama.toLowerCase()}?`;
export const betul = (kata) => `Betul! ${kata}`;
export const TAMAT = 'Semua tantangan beres! Sekarang ketuk organ mana saja, lalu masuk dan jelajahi sesukamu.';
/** Pertanyaan tanpa bantuan setelah pelajaran. organ: jawaban yang benar, [id, nama]. */
export const UJIAN = {
  cerna: [
    { organ: [['halus', 'usus halus']], teks: 'Sekarang tanpa bantuan. Organ mana yang menyerap sari makanan? Putar tubuhnya, lalu ketuk organnya.', kata: 'Jonjotnya yang menyerap sari makanan tadi.' },
    { organ: [['hati', 'hati'], ['empedu', 'kantong empedu'], ['pankreas', 'pankreas']], teks: 'Terakhir. Ketuk satu organ yang membantu pencernaan, tapi tidak dilewati makanan.', kata: 'Tadi kita memang tidak lewat di sana, tapi cairannya ikut membantu.' }],
  darah: [
    { organ: [['jantung', 'jantung']], teks: 'Sekarang tanpa bantuan. Organ mana yang memompa darah? Ketuk organnya.', kata: 'Coba juga tombol Berlari, lalu lihat detaknya.' },
    { organ: [['paru', 'paru-paru']], teks: 'Terakhir. Di organ mana darah mengambil oksigen?', kata: 'Setelah itu darahnya kembali ke jantung sebelah kiri.' }],
};
/** Potongan kalimat, ditampilkan satu per satu mengikuti ucapan. */
export const kalimat = (t) => t.split(/(?<=[.!?…])\s+/).filter(Boolean);
/** Nama berkas rekaman: sidik pendek dari kalimatnya. */
export const sidik = (t) => { let h = 0x811c9dc5; for (const c of t) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
export function naskah() {
  const S = new Set([SALAH, URUT_AWAL, TAMAT]);
  for (const o of [...Object.values(CERNA), ...Object.values(DARAH)]) { if (o.jalan) S.add(o.jalan); for (const s of o.langkah) { S.add(s.teks); if (s.hasil) S.add(s.hasil); if (s.opsi) S.add(betul(s.jelas)); s.urut?.slice(0, -1).forEach((n) => S.add(urutLanjut(n))); } }
  for (const u of Object.values(UJIAN).flat()) { S.add(u.teks); for (const [, n] of u.organ) S.add(betul(`Itu ${n}. ${u.kata}`)); }
  return [...S];
}
