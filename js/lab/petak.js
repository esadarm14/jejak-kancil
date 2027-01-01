import { $ } from '../alat.js';
import { svg, tajuk, teks, hitungan, pasangHitungan, T, KUNYIT } from './alat-lab.js';

const petak = (p, l, s, ox, oy) => `<rect x="${ox}" y="${oy}" width="${p * s}" height="${l * s}" fill="#BFEBE4"/><path d="${Array.from({ length: p - 1 }, (_, i) => `M${ox + (i + 1) * s} ${oy}v${l * s}`).join('')}${Array.from({ length: l - 1 }, (_, i) => `M${ox} ${oy + (i + 1) * s}h${p * s}`).join('')}" stroke="#fff" stroke-width="3"/><rect x="${ox}" y="${oy}" width="${p * s}" height="${l * s}" fill="none" stroke="${KUNYIT}" stroke-width="9" stroke-linejoin="round"/><rect x="${ox}" y="${oy}" width="${p * s}" height="${l * s}" fill="none" stroke="${T}" stroke-width="2.500"/>`;
export default {
  id: 'petak', tiga: () => import('../tiga/hitung.js').then((m) => ({ pasang: m.pasang('petak') })), foto: 'gambar/lab/petak.webp', judul: 'Petak luas dan keliling', mapel: 'mtk', untuk: 'Kelas 3 sampai 5', ket: 'Luas sama, kelilingnya bisa berbeda. Buktikan sendiri.', bantu: 'Kotak di dalam adalah luas. Garis kuning di tepi adalah keliling.',
  gambar: tajuk(`<rect width="320" height="180" fill="#E6E9FA"/>${petak(7, 4, 32, 48, 26)}`),
  pasang(p) {
    const N = { p: 4, l: 2 };
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel">${hitungan('p', 'Panjang', 4)}${hitungan('l', 'Lebar', 2)}</div>`;
    const gbr = () => { const s = 24, ox = 300 - (N.p * s) / 2, oy = 150 - (N.l * s) / 2; $('[data-g1]', p).innerHTML = svg(600, 312, `<rect width="600" height="312" rx="18" fill="#F1FAF9"/>${petak(N.p, N.l, s, ox, oy)}${teks(300, oy + N.l * s + 30, `${N.p} cm`)}${teks(ox + N.p * s + 12, 157, `${N.l} cm`, { a: 'start' })}`, `persegi panjang ${N.p} kali ${N.l} sentimeter`); $('.bacaan', p).innerHTML = `Luas ${N.p * N.l} cm², keliling ${2 * (N.p + N.l)} cm<small>${N.p} × ${N.l} = ${N.p * N.l}, dan 2 × (${N.p} + ${N.l}) = ${2 * (N.p + N.l)}</small>`; };
    pasangHitungan(p, N, { p: [1, 18], l: [1, 9] }, gbr); gbr();
    const L = () => N.p * N.l, K = () => 2 * (N.p + N.l), kini = () => `Sekarang luasnya ${L()} dan kelilingnya ${K()}.`;
    return { tugas: [
      { teks: 'Buat petak dengan luas 12 cm².', cek: () => (L() === 12 ? true : kini()) },
      { teks: 'Buat luasnya tetap 12 cm², tetapi kelilingnya 16 cm.', cek: () => (L() === 12 && K() === 16 ? { kata: 'Tepat. Luas sama tidak berarti keliling sama.' } : kini()) },
      { teks: 'Buat keliling 20 cm dengan luas yang paling besar.', cek: () => (K() !== 20 ? kini() : N.p === N.l ? { kata: 'Tepat. Dengan keliling yang sama, persegi punya luas terbesar.' } : `Kelilingnya sudah 20, luasnya ${L()}. Masih bisa lebih besar.`) },
      { teks: 'Buat petak yang angka luas dan angka kelilingnya sama.', cek: () => (L() === K() ? true : kini()) },
      { teks: 'Panjangnya 9 cm dan luasnya 45 cm². Berapa lebarnya? Buat petaknya.', cek: () => (N.p === 9 && L() === 45 ? { kata: 'Tepat. 45 ÷ 9 = 5.' } : kini()) }] };
  },
};
