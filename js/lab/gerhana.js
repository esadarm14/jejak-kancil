import { tajuk } from './alat-lab.js';

const RAD = Math.PI / 180;
/** Ukuran model, jari-jari Bumi = 1. Jaraknya jauh lebih dekat dari aslinya supaya muat di layar. */
export const MODEL = { bulan: 0.3, orbit: 3.4, surya: 1.6, jauh: 16, miring: 32 };
/** Letak Bulan. a: derajat sejak bulan baru. w: arah titik potong orbit dengan bidang orbit Bumi. Matahari ada di arah -x. */
export function posisi(a, miring = 0, w = 90) { const b = miring * RAD * Math.sin((a - w) * RAD), d = MODEL.orbit; return [-Math.cos(a * RAD) * Math.cos(b) * d, Math.sin(b) * d, Math.sin(a * RAD) * Math.cos(b) * d]; }
/** Gerhana apa yang terjadi kalau Bulan ada di titik itu. */
export function keadaan([x, y, z]) {
  const s = Math.hypot(y, z), { bulan: r, surya: R, jauh: D } = MODEL, t = Math.abs(x);
  if (x < 0) { const samar = r + ((R + r) / (D - t)) * t; return s < 0.97 ? 'surya' : s < 1 + samar - 0.12 ? 'surya-sebagian' : ''; }
  const inti = 1 - ((R - 1) / D) * t; return s < inti - r ? 'bulan' : s < inti + r ? 'bulan-sebagian' : '';
}
export const NAMA = { surya: 'Gerhana Matahari', 'surya-sebagian': 'Gerhana Matahari sebagian', bulan: 'Gerhana Bulan total', 'bulan-sebagian': 'Gerhana Bulan sebagian' };
export const fase = (a) => { a = ((a % 360) + 360) % 360; return a < 12 || a > 348 ? 'Bulan baru' : a < 78 ? 'Bulan sabit' : a < 102 ? 'Bulan separuh' : a < 168 ? 'Bulan cembung' : a <= 192 ? 'Bulan purnama' : a < 258 ? 'Bulan cembung' : a <= 282 ? 'Bulan separuh' : 'Bulan sabit'; };

const gambar = `<rect width="320" height="180" fill="#070C1E"/>${[[30, 24], [92, 150], [150, 22], [206, 160], [288, 30], [262, 148]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')}<path d="M52 44 172 74V106L52 136z" fill="#FFC72E" opacity=".28"/><path d="M172 74 264 88V92L172 106z" fill="#D8321D" opacity=".75"/><circle cx="46" cy="90" r="46" fill="#FFC72E"/><circle cx="46" cy="90" r="33" fill="#FFDD7A"/><circle cx="172" cy="90" r="16" fill="#B9BCC4"/><path d="M172 74A16 16 0 0 1 172 106z" fill="#30343F"/><circle cx="276" cy="90" r="32" fill="#2B7FB8"/><path d="M262 70q16-8 24 4-2 14-16 12zM258 100q14-6 22 4-4 12-16 8z" fill="#4FB569"/><path d="M276 58A32 32 0 0 1 276 122z" fill="#041F2B" opacity=".55"/>`;
export default {
  id: 'gerhana', judul: 'Gerhana', mapel: 'ipas', untuk: 'Kelas 6 dan 7', ket: 'Geser Bulan, lalu berdiri di Bumi saat siang mendadak gelap.', bantu: 'Gerhana terjadi saat Matahari, Bumi, dan Bulan segaris.',
  tiga: () => import('../tiga/gerhana.js'), foto: 'gambar/lab/gerhana.webp',
  gambar: tajuk(gambar),
  pasang(p) {
    p.innerHTML = `<div><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Bulan berada di antara Matahari dan Bumi, bayangannya jatuh ke Bumi">${gambar}</svg></div><p class="bacaan" style="font-size:20px">Saat Bulan tepat di antara Matahari dan Bumi, bayangannya jatuh ke Bumi. Itulah gerhana Matahari.</p>`;
    return { tugas: [
      { teks: 'Gerhana Matahari terjadi saat urutannya …', opsi: ['Matahari, Bulan, Bumi', 'Matahari, Bumi, Bulan', 'Bulan, Matahari, Bumi'], benar: 0, jelas: 'Bulan ada di tengah dan menutupi Matahari.' },
      { teks: 'Saat gerhana Bulan, Bulan masuk ke bayangan …', opsi: ['Bumi', 'Matahari', 'Mars'], benar: 0, jelas: 'Bumi berada di antara Matahari dan Bulan.' },
      { teks: 'Bagaimana cara aman melihat gerhana Matahari?', opsi: ['Memakai kacamata gerhana', 'Memakai kacamata hitam biasa', 'Melihat langsung sebentar saja'], benar: 0, jelas: 'Kacamata hitam biasa tidak cukup melindungi mata.' }] };
  },
};
