import { $, n } from '../alat.js';
import { svg, tajuk, teks, geser, pasangGeser, T, KUNYIT, MUDA } from './alat-lab.js';

/** Segitiga siku-siku dengan persegi di tiap sisinya. a = alas, b = tinggi. */
const bangun = (a, b, s, x, y) => { const A = a * s, B = b * s; return `<g transform="translate(${x} ${y})" stroke="${T}" stroke-width="3" stroke-linejoin="round"><path d="M0 0h${A}v${A}h${-A}z" fill="${KUNYIT}"/><path d="M0 0v${-B}h${-B}v${B}z" fill="${MUDA}"/><path d="M${A} 0L0 ${-B}L${B} ${-B - A}L${A + B} ${-A}z" fill="#E7B9CF"/><path d="M0 0H${A}L0 ${-B}z" fill="#fff"/><path d="M0-14H14V0" fill="none" stroke-width="2.500"/></g>`; };
export default {
  id: 'siku', tiga: () => import('../tiga/smp.js').then((m) => ({ pasang: m.pasang('siku') })), foto: 'gambar/lab/siku.webp', judul: 'Persegi di sisi segitiga', mapel: 'mtk', untuk: 'Kelas 8 dan 9', ket: 'Lihat kenapa a² + b² = c².', bantu: 'Luas persegi kuning ditambah luas persegi hijau selalu sama dengan luas persegi merah muda.',
  gambar: tajuk(`<rect width="320" height="180" fill="#E6E9FA"/>${bangun(4, 3, 14, 124, 112)}`),
  pasang(p) {
    const N = { a: 4, b: 3 };
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel">${geser('a', 'Sisi a', 3, 15, 4)}${geser('b', 'Sisi b', 3, 15, 3)}</div>`;
    const gbr = () => { const { a, b } = N, s = Math.min(330 / (2 * a + b), 520 / (a + 2 * b), 330 / (a + b + a)), W = (a + 2 * b) * s, H = (2 * a + b) * s, x = (600 - W) / 2 + b * s, y = (356 - H) / 2 + (a + b) * s, c2 = a * a + b * b, c = Math.sqrt(c2); $('[data-g1]', p).innerHTML = svg(600, 356, `<rect width="600" height="356" rx="18" fill="#F1FAF9"/>${bangun(a, b, s, x, y)}${teks(x + (a * s) / 2, y + (a * s) / 2 + 7, a * a, { u: 21 })}${teks(x - (b * s) / 2, y - (b * s) / 2 + 7, b * b, { u: 21 })}${teks(x + ((a + b) * s) / 2, y - ((a + b) * s) / 2 + 7, c2, { u: 21 })}`, `Segitiga siku-siku dengan sisi ${a} dan ${b}`); $('.bacaan', p).innerHTML = `${a}² + ${b}² = ${c2}<small>Sisi miring c = √${c2} ${Number.isInteger(c) ? '=' : '≈'} ${n(Math.round(c * 100) / 100)}</small>`; };
    pasangGeser(p, N, gbr); gbr(); const c = () => Math.hypot(N.a, N.b), kini = () => `Sekarang sisi miringnya ${Number.isInteger(c()) ? '' : 'kira-kira '}${n(Math.round(c() * 100) / 100)}.`;
    return { tugas: [
      { teks: 'Buat sisi a = 6 dan sisi b = 8. Berapa sisi miringnya?', cek: () => (N.a === 6 && N.b === 8 ? { kata: '36 + 64 = 100, jadi sisi miringnya 10.' } : 'Geser sisi a ke 6 dan sisi b ke 8.') },
      { teks: 'Buat sisi miring yang tepat 13.', cek: () => (c() === 13 ? { kata: '5² + 12² = 25 + 144 = 169 = 13².' } : kini()) },
      { teks: 'Buat luas persegi merah muda menjadi 25.', cek: () => (N.a ** 2 + N.b ** 2 === 25 ? true : `Luasnya sekarang ${N.a ** 2 + N.b ** 2}.`) },
      { teks: 'Buat sisi miring yang tepat 15.', cek: () => (c() === 15 ? { kata: 'Tepat. 9, 12, 15 adalah tiga kali 3, 4, 5.' } : kini()) },
      { teks: 'Sisi miring 17 dan salah satu sisinya 8. Buat segitiganya.', cek: () => (c() === 17 ? { kata: '17² − 8² = 289 − 64 = 225, jadi sisi lainnya 15.' } : kini()) }] };
  },
};
