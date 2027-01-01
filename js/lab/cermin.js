import { $ } from '../alat.js';
import { kanvas, lin, rad, kotak, elips, kayu, pola } from './kanvas.js';
import { bunyi } from '../suara.js';
import { tajuk, teks, geser, pasangGeser, T, KUNYIT, CABAI, LAUT } from './alat-lab.js';

const R = Math.PI / 180, titik = (a, r) => [300 + r * Math.sin(a * R), 262 - r * Math.cos(a * R)];
const bintang = (x, y, r, w) => `<path d="${Array.from({ length: 10 }, (_, i) => { const s = (i * 36 - 90) * R, q = i % 2 ? r * 0.45 : r; return `${i ? 'L' : 'M'}${(x + q * Math.cos(s)).toFixed(1)} ${(y + q * Math.sin(s)).toFixed(1)}`; }).join('')}z" fill="${w}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>`;
const busur = (a) => { const [x, y] = titik(a, 62); return `M300 200A62 62 0 0 ${a > 0 ? 1 : 0} ${x.toFixed(1)} ${y.toFixed(1)}`; };
const label = (a, s) => { const [x, y] = a < 44 ? titik(s * (a + 17), 96) : titik(s * a / 2, 90); return teks(x, y + 6, `${a}°`, { u: 19, w: LAUT }); };
const adegan = (a, target, kena) => { const [x1, y1] = titik(-a, Math.min(236, 198 / Math.cos(a * R))), [x2, y2] = titik(a, 640), [tx, ty] = titik(target, 214); return `<path d="M300 262V44" stroke="#7F9CA3" stroke-width="3" stroke-dasharray="8 8"/><path d="M${x1} ${y1}L300 262" stroke="${CABAI}" stroke-width="6"/><path d="M300 262L${x2} ${y2}" stroke="${CABAI}" stroke-width="6"/><path d="${busur(-a)}" fill="none" stroke="${LAUT}" stroke-width="4"/><path d="${busur(a)}" fill="none" stroke="${LAUT}" stroke-width="4"/>${label(a, -1)}${label(a, 1)}<g transform="translate(${x1} ${y1}) rotate(${90 - a})"><rect x="-46" y="-14" width="50" height="28" rx="6" fill="${T}"/><rect x="0" y="-17" width="11" height="34" rx="4" fill="${KUNYIT}"/></g>${target == null ? '' : bintang(tx, ty, kena ? 28 : 22, kena ? KUNYIT : '#fff')}`; };
export default {
  id: 'cermin', tiga: () => import('../tiga/alam.js').then((m) => ({ pasang: m.pasang('cermin') })), foto: 'gambar/lab/cermin.webp', judul: 'Cermin dan cahaya', mapel: 'ipas', untuk: 'Kelas 5', ket: 'Arahkan sinar supaya pantulannya mengenai bintang.', bantu: 'Garis putus-putus tegak lurus dengan cermin. Kedua sudut diukur dari garis itu.',
  gambar: tajuk(`<rect width="320" height="180" fill="#DDF3DF"/><g transform="translate(-20 -6) scale(.6 .62)">${adegan(48, 48, true)}</g><path d="M40 158H282V170H40z" fill="#8FB7C4"/>`),
  pasang(p) {
    const N = { a: 20 }, W = 620, H = 340, X = 310, Y = 282; let target = 40, a = 20, tg = 40, sinar = 0, bunga = []; const kena = () => Math.abs(N.a - target) <= 1;
    const debu = Array.from({ length: 70 }, (_, i) => ({ x: (i * 97) % W, y: (i * 53) % 280, a: i }));
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel">${geser('a', 'Sudut senter', 5, 80, 20)}</div>`;
    const tt = (s, r) => [X + r * Math.sin(s * R), Y - r * Math.cos(s * R)];
    const langkah = (dt, t, diam) => { a += (N.a - a) * Math.min(1, dt * 12); tg += (target - tg) * Math.min(1, dt * 6); sinar += ((kena() ? 1 : 0) - sinar) * Math.min(1, dt * 7); for (const d of debu) { d.a += dt; d.x += Math.sin(d.a * 0.6) * 7 * dt; d.y += Math.cos(d.a * 0.4) * 5 * dt; } if (kena() && !diam && Math.random() < dt * 18) { const s = Math.random() * 6.3; bunga.push({ s, r: 26, u: 1 }); } for (const b of bunga) { b.r += 46 * dt; b.u -= dt * 1.4; } bunga = bunga.filter((b) => b.u > 0); };
    const lukis = (c, t, A) => {
      c.fillStyle = lin(c, 0, 0, 0, H, '#16233F', '#0C1428'); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, X, Y, 330, 'rgba(90,150,200,.35)', 'rgba(90,150,200,0)'); c.fillRect(0, 0, W, H);
      const [x1, y1] = tt(-a, Math.min(250, 214 / Math.cos(a * R))), [x2, y2] = tt(a, 720), [bx, by] = tt(tg, 222);
      c.strokeStyle = 'rgba(220,240,255,.55)'; c.lineWidth = 2; c.setLineDash([7, 8]); c.beginPath(); c.moveTo(X, Y); c.lineTo(X, 40); c.stroke(); c.setLineDash([]);
      // Cermin kaca di alas kayu
      c.fillStyle = pola(c, kayu('alas', [128, 78, 44])); c.fillRect(60, Y + 14, 500, 22); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(60, Y + 30, 500, 6); c.fillStyle = lin(c, 66, 0, 554, 0, '#9DB9C9', '#F6FCFF', '#8FAEC0', '#EAF6FC', '#86A4B5'); c.fillRect(66, Y, 488, 15); c.fillStyle = 'rgba(255,255,255,.95)'; c.fillRect(66, Y, 488, 2.5);
      // Sinar: lapisan cahaya dari lebar dan redup ke sempit dan terang
      c.save(); c.beginPath(); c.rect(0, 0, W, Y + 1); c.clip(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; [[30, 'rgba(255,60,40,.07)'], [16, 'rgba(255,70,45,.16)'], [7, 'rgba(255,90,60,.55)'], [2.6, '#FFE9DF']].forEach(([l, w]) => { c.strokeStyle = w; c.lineWidth = l; c.beginPath(); c.moveTo(x1, y1); c.lineTo(X, Y); c.lineTo(x2, y2); c.stroke(); });
      const jarak = (d, q) => { const vx = Math.sin(q * R), vy = -Math.cos(q * R), dx = d.x - X, dy = d.y - Y; return dx * vx + dy * vy > 0 ? Math.abs(dx * vy - dy * vx) : 99; }; for (const d of debu) { const j = Math.min(jarak(d, a), jarak(d, -a)); c.fillStyle = `rgba(255,190,160,${j < 14 ? 0.95 - j * 0.06 : 0.1})`; c.beginPath(); c.arc(d.x, d.y, j < 14 ? 1.7 : 1, 0, 7); c.fill(); }
      c.fillStyle = rad(c, X, Y, 46, 'rgba(255,220,200,.95)', 'rgba(255,90,60,0)'); c.fillRect(X - 50, Y - 50, 100, 60); c.restore();
      // Sudut
      c.strokeStyle = '#7FE0E6'; c.lineWidth = 3; c.beginPath(); c.arc(X, Y, 62, (-90 - a) * R, (-90 + a) * R); c.stroke(); const lb = Math.round(N.a); [[-1], [1]].forEach(([s]) => { const [lx, ly] = a < 44 ? tt(s * (a + 17), 100) : tt((s * a) / 2, 92); A.teks(lx, ly + 6, `${lb}°`, { u: 20, w: '#CFF8FA' }); });
      // Senter logam
      c.save(); c.translate(x1, y1); c.rotate((90 - a) * R); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 12; kotak(c, -66, -14, 58, 28, 6); c.fillStyle = lin(c, 0, -14, 0, 14, '#7B8A96', '#2B353D', '#10161B'); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 6; i++) c.fillRect(-60 + i * 7, -14, 2.5, 28); c.beginPath(); c.moveTo(-10, -14); c.lineTo(8, -20); c.lineTo(8, 20); c.lineTo(-10, 14); c.closePath(); c.fillStyle = lin(c, 0, -20, 0, 20, '#FFE9A6', '#D79A12', '#7C5200'); c.fill(); elips(c, 8, 0, 4, 18, '#FFF1E8'); kotak(c, -40, -18, 13, 6, 2); c.fillStyle = '#E8513A'; c.fill(); c.restore();
      // Bintang kaca
      c.save(); c.translate(bx, by); if (sinar > 0.02) { c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 0, 0, 90, `rgba(255,214,90,${0.8 * sinar})`, 'rgba(255,170,40,0)'); c.fillRect(-90, -90, 180, 180); for (const b of bunga) elips(c, Math.cos(b.s) * b.r, Math.sin(b.s) * b.r, 2.6, 2.6, `rgba(255,236,160,${b.u})`); c.globalCompositeOperation = 'source-over'; } c.rotate(Math.sin(t * 1.4) * 0.06); c.beginPath(); for (let i = 0; i < 10; i++) { const s = (i * 36 - 90) * R, q = i % 2 ? 12 : 26 + sinar * 3; c.lineTo(q * Math.cos(s), q * Math.sin(s)); } c.closePath(); c.lineJoin = 'round'; c.fillStyle = lin(c, -20, -24, 20, 24, sinar > 0.4 ? '#FFF6C9' : '#C7D6E4', sinar > 0.4 ? '#FFC62E' : '#7E93A8', sinar > 0.4 ? '#D98A00' : '#4E6178'); c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; c.stroke(); c.restore();
    };
    const K = kanvas($('[data-g1]', p), { w: W, h: H, langkah, lukis }); let tadi = false;
    const gbr = () => { const k = kena(); if (k && !tadi) bunyi.kring(); tadi = k; K.label(`Sudut datang ${N.a} derajat, sudut pantul ${N.a} derajat. Bintang ${k ? 'terkena sinar' : 'belum terkena'}.`); K.minta(); $('.bacaan', p).innerHTML = `Sudut datang ${N.a}°, sudut pantul ${N.a}°<small>${k ? 'Bintangnya terkena sinar.' : 'Bintangnya belum terkena.'}</small>`; };
    pasangGeser(p, N, gbr); gbr(); const T3 = [40, 25, 65];
    return { bersih: () => K.bersih(), tugas: [...T3.map((v, i) => ({ teks: ['Kenai bintangnya dengan sinar pantul.', 'Bintangnya pindah. Kenai lagi.', 'Sekali lagi, bintangnya lebih rendah.'][i], siap: () => { target = v; gbr(); }, cek: () => (kena() ? { kata: `Sudut datang ${N.a}°, sudut pantulnya juga ${N.a}°.` } : N.a < target ? 'Sinarnya lewat di atas bintang. Miringkan lagi senternya.' : 'Sinarnya lewat di bawah bintang. Tegakkan senternya.') })),
      { teks: 'Sinar datang dengan sudut 35°. Berapa sudut pantulnya?', opsi: ['35°', '55°', '70°'], benar: 0, jelas: 'Sudut pantul selalu sama dengan sudut datang.' }, { teks: 'Sinar datang tegak lurus ke cermin. Pantulannya …', opsi: ['kembali ke arah semula', 'berbelok 90°', 'menembus cermin'], benar: 0, jelas: 'Sudut datangnya 0°, jadi sudut pantulnya juga 0°.' }] };
  },
};
