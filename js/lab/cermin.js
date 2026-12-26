import { $ } from '../alat.js';
import { svg, tajuk, teks, geser, pasangGeser, T, KUNYIT, CABAI, LAUT } from './alat-lab.js';

const R = Math.PI / 180, titik = (a, r) => [300 + r * Math.sin(a * R), 262 - r * Math.cos(a * R)];
const bintang = (x, y, r, w) => `<path d="${Array.from({ length: 10 }, (_, i) => { const s = (i * 36 - 90) * R, q = i % 2 ? r * 0.45 : r; return `${i ? 'L' : 'M'}${(x + q * Math.cos(s)).toFixed(1)} ${(y + q * Math.sin(s)).toFixed(1)}`; }).join('')}z" fill="${w}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>`;
const busur = (a) => { const [x, y] = titik(a, 62); return `M300 200A62 62 0 0 ${a > 0 ? 1 : 0} ${x.toFixed(1)} ${y.toFixed(1)}`; };
const label = (a, s) => { const [x, y] = a < 44 ? titik(s * (a + 17), 96) : titik(s * a / 2, 90); return teks(x, y + 6, `${a}°`, { u: 19, w: LAUT }); };
const adegan = (a, target, kena) => { const [x1, y1] = titik(-a, Math.min(236, 198 / Math.cos(a * R))), [x2, y2] = titik(a, 640), [tx, ty] = titik(target, 214); return `<path d="M300 262V44" stroke="#7F9CA3" stroke-width="3" stroke-dasharray="8 8"/><path d="M${x1} ${y1}L300 262" stroke="${CABAI}" stroke-width="6"/><path d="M300 262L${x2} ${y2}" stroke="${CABAI}" stroke-width="6"/><path d="${busur(-a)}" fill="none" stroke="${LAUT}" stroke-width="4"/><path d="${busur(a)}" fill="none" stroke="${LAUT}" stroke-width="4"/>${label(a, -1)}${label(a, 1)}<g transform="translate(${x1} ${y1}) rotate(${90 - a})"><rect x="-46" y="-14" width="50" height="28" rx="6" fill="${T}"/><rect x="0" y="-17" width="11" height="34" rx="4" fill="${KUNYIT}"/></g>${target == null ? '' : bintang(tx, ty, kena ? 28 : 22, kena ? KUNYIT : '#fff')}`; };
export default {
  id: 'cermin', judul: 'Cermin dan cahaya', mapel: 'ipas', untuk: 'Kelas 5', ket: 'Arahkan sinar supaya pantulannya mengenai bintang.', bantu: 'Garis putus-putus tegak lurus dengan cermin. Kedua sudut diukur dari garis itu.',
  gambar: tajuk(`<rect width="320" height="180" fill="#DDF3DF"/><g transform="translate(-20 -6) scale(.6 .62)">${adegan(48, 48, true)}</g><path d="M40 158H282V170H40z" fill="#8FB7C4"/>`),
  pasang(p) {
    const N = { a: 20 }; let target = 40; const kena = () => Math.abs(N.a - target) <= 1;
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel">${geser('a', 'Sudut senter', 5, 80, 20)}</div>`;
    const gbr = () => { $('[data-g1]', p).innerHTML = svg(600, 296, `<rect width="600" height="296" rx="18" fill="#F1FAF9"/><clipPath id="cr"><rect width="600" height="296" rx="18"/></clipPath><g clip-path="url(#cr)">${adegan(N.a, target, kena())}<path d="M70 262H530V276H70z" fill="#8FB7C4"/><path d="${Array.from({ length: 23 }, (_, i) => `M${78 + i * 20} 288l12-12`).join('')}" stroke="${T}" stroke-width="3"/></g>`, `Sudut datang ${N.a} derajat, sudut pantul ${N.a} derajat. Bintang ${kena() ? 'terkena sinar' : 'belum terkena'}.`); $('.bacaan', p).innerHTML = `Sudut datang ${N.a}°, sudut pantul ${N.a}°<small>${kena() ? 'Bintangnya terkena sinar.' : 'Bintangnya belum terkena.'}</small>`; };
    pasangGeser(p, N, gbr); gbr(); const T3 = [40, 25, 65];
    return { tugas: [...T3.map((v, i) => ({ teks: ['Kenai bintangnya dengan sinar pantul.', 'Bintangnya pindah. Kenai lagi.', 'Sekali lagi, bintangnya lebih rendah.'][i], siap: () => { target = v; gbr(); }, cek: () => (kena() ? { kata: `Sudut datang ${N.a}°, sudut pantulnya juga ${N.a}°.` } : N.a < target ? 'Sinarnya lewat di atas bintang. Miringkan lagi senternya.' : 'Sinarnya lewat di bawah bintang. Tegakkan senternya.') })),
      { teks: 'Sinar datang dengan sudut 35°. Berapa sudut pantulnya?', opsi: ['35°', '55°', '70°'], benar: 0, jelas: 'Sudut pantul selalu sama dengan sudut datang.' }, { teks: 'Sinar datang tegak lurus ke cermin. Pantulannya …', opsi: ['kembali ke arah semula', 'berbelok 90°', 'menembus cermin'], benar: 0, jelas: 'Sudut datangnya 0°, jadi sudut pantulnya juga 0°.' }] };
  },
};
