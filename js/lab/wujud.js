import { $ } from '../alat.js';
import { tenang } from '../ui.js';
import { svg, tajuk, teks, geser, pasangGeser, T, MUDA, CABAI } from './alat-lab.js';

const bola = (x, y, r, w = '#0A7C8C') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${w}"/>`;
const wujud = (t) => (t <= 0 ? 'padat' : t < 100 ? 'cair' : 'gas');
const NAMA = { padat: ['Es, wujud padat', 'Partikelnya rapat dan hanya bergetar di tempat.'], cair: ['Air, wujud cair', 'Partikelnya masih dekat, tetapi bisa bergeser.'], gas: ['Uap air, wujud gas', 'Partikelnya berjauhan dan bergerak bebas.'] };
export default {
  id: 'wujud', judul: 'Es, air, dan uap', mapel: 'ipas', untuk: 'Kelas 3 sampai 7', ket: 'Ubah suhunya dan lihat gerak partikelnya.', bantu: 'Air membeku di 0 °C dan mendidih di 100 °C.',
  gambar: tajuk(`<rect width="320" height="180" fill="#DDF3DF"/><path d="M36 60V150H100V60M128 60V150H192V60M220 60V150H284V60" fill="none" stroke="${T}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => bola(52 + (i % 3) * 16, 104 + Math.floor(i / 3) * 16, 7.5)).join('')}${[[140, 138], [157, 140], [175, 138], [148, 122], [167, 123], [182, 124], [138, 121]].map(([x, y]) => bola(x, y, 7.5)).join('')}${[[232, 40], [270, 56], [240, 86], [268, 118], [234, 134], [290, 28]].map(([x, y]) => bola(x, y, 7.5)).join('')}`),
  pasang(p) {
    const N = { t: 25 }, P = Array.from({ length: 30 }, (_, i) => ({ i, x: 0, y: 0, a: i * 2.4, b: i * 1.7 })); let rAF = 0, w = 0;
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel">${geser('t', 'Suhu', -20, 130, 25, 5)}</div>`;
    const letak = (o) => { const s = wujud(N.t), g = (0.4 + (N.t + 20) / 90); const k = o.i % 6, b = Math.floor(o.i / 6), gx = Math.sin(w * 9 * g + o.a), gy = Math.cos(w * 8 * g + o.b);
      if (s === 'padat') return [212 + k * 34 + gx * 2, 116 + b * 34 + gy * 2]; if (s === 'cair') return [188 + ((k * 46 + b * 17 + Math.sin(w * g + o.a) * 22 + 230) % 230), 176 + b * 20 + gy * 5 + Math.sin(w * 1.3 * g + o.b) * 6]; return [178 + ((o.i * 67 + w * 46 * (o.i % 2 ? 1 : -1) + 9000) % 246), 34 + ((o.i * 41 + w * 38 * (o.i % 3 ? 1 : -1) + 9000) % 234)]; };
    const wadah = () => { const s = wujud(N.t), h = Math.max(4, ((N.t + 20) / 150) * 196); return `<rect width="600" height="310" rx="18" fill="#F1FAF9"/>${s === 'cair' ? `<path d="M168 162q34-10 66 0t66 0 66 0 66 0V276H168z" fill="#BFEBE4"/>` : s === 'padat' ? '<rect x="190" y="94" width="216" height="182" rx="12" fill="#D7EEF8"/>' : ''}<path d="M164 30V280H436V30" fill="none" stroke="${T}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(36 30)"><rect x="-14" y="0" width="28" height="218" rx="14" fill="#fff" stroke="${T}" stroke-width="4"/><rect x="-7" y="${212 - h}" width="14" height="${h}" rx="7" fill="${N.t > 0 ? CABAI : MUDA}"/><circle cy="226" r="24" fill="${N.t > 0 ? CABAI : MUDA}" stroke="${T}" stroke-width="4"/></g>${[[0, '0'], [100, '100']].map(([v, k]) => { const y = 242 - ((v + 20) / 150) * 196; return `<path d="M52 ${y}h12" stroke="${T}" stroke-width="3"/>${teks(69, y + 6, `${k} °C`, { a: 'start', u: 16 })}`; }).join('')}<g data-pt></g>`; };
    const pt = () => { const g = $('[data-pt]', p); if (g) g.innerHTML = P.map((o) => { const [x, y] = letak(o); return bola(Math.max(180, Math.min(420, x)), Math.max(28, Math.min(264, y)), 12); }).join(''); };
    const gbr = () => { const s = wujud(N.t), [a, b] = NAMA[s]; $('[data-g1]', p).innerHTML = svg(600, 310, wadah(), `${a}, suhu ${N.t} derajat`); $('.bacaan', p).innerHTML = `${String(N.t).replace('-', '−')} °C: ${a}<small>${b}</small>`; pt(); };
    pasangGeser(p, N, gbr); gbr();
    if (!tenang()) { let lalu = performance.now(); const jalan = (kini) => { w += Math.min(0.05, (kini - lalu) / 1000); lalu = kini; if (!document.hidden) pt(); rAF = requestAnimationFrame(jalan); }; rAF = requestAnimationFrame(jalan); }
    return { bersih: () => cancelAnimationFrame(rAF), tugas: [
      { teks: 'Bekukan airnya menjadi es.', cek: () => (wujud(N.t) === 'padat' ? { kata: 'Mencair dan membeku terjadi di suhu yang sama, 0 °C.' } : 'Turunkan suhunya sampai 0 °C atau kurang.') },
      { teks: 'Cairkan esnya. Suhunya jangan lebih dari 50 °C.', cek: () => (wujud(N.t) === 'cair' && N.t <= 50 ? true : 'Atur suhunya di atas 0 °C dan tidak lebih dari 50 °C.') },
      { teks: 'Buat partikelnya bergerak paling bebas.', cek: () => (wujud(N.t) === 'gas' ? { kata: 'Dalam wujud gas, partikel memenuhi seluruh ruang.' } : 'Panaskan sampai airnya mendidih.') },
      { teks: 'Pagi hari ada titik air di luar gelas dingin. Uap air di udara mengalami …', opsi: ['pengembunan', 'penguapan', 'pembekuan'], benar: 0, jelas: 'Uap air menyentuh gelas yang dingin, lalu berubah menjadi cair.' },
      { teks: 'Wujud mana yang bentuknya tetap walau wadahnya diganti?', opsi: ['Padat', 'Cair', 'Gas'], benar: 0, jelas: 'Zat cair mengikuti bentuk wadah, gas memenuhi seluruh wadah.' }] };
  },
};
