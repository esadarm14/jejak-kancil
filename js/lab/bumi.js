import { $ } from '../alat.js';
import { tajuk, geser, pasangGeser, KUNYIT, CABAI } from './alat-lab.js';
import { kanvas, lin, rad, kotak, bola, elips, awan } from './kanvas.js';
import { diamSaja } from '../gerak.js';
import { DARATAN } from './peta-dunia.js';

const dua = (x) => String(x).padStart(2, '0');
const matahari = (x, y, r) => `<g transform="translate(${x} ${y})"><g stroke="${KUNYIT}" stroke-width="${r * 0.16}" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => { const s = i * Math.PI / 6; return `<path d="M${(r * 1.25 * Math.cos(s)).toFixed(1)} ${(r * 1.25 * Math.sin(s)).toFixed(1)}L${(r * 1.55 * Math.cos(s)).toFixed(1)} ${(r * 1.55 * Math.sin(s)).toFixed(1)}"/>`; }).join('')}</g><circle r="${r}" fill="${KUNYIT}"/><circle r="${r * 0.72}" fill="#FFDD7A"/></g>`;
/** Bumi dilihat dari atas Kutub Utara. Matahari di kiri, Bumi berputar berlawanan arah jarum jam. */
const bumi = (jam, x, y, r) => { const s = (jam / 24) * 2 * Math.PI, px = Math.cos(s) * r * 0.8, py = -Math.sin(s) * r * 0.8, d = (jam / 24) * -360; return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#2B7FB8"/><g transform="rotate(${d})" fill="#4FB569"><path d="M${r * 0.3} ${-r * 0.5}q${r * 0.3}-${r * 0.14} ${r * 0.4} ${r * 0.16} ${-r * 0.06} ${r * 0.3} ${-r * 0.3} ${r * 0.22}z"/><path d="M${-r * 0.7} ${-r * 0.3}q${r * 0.26}-${r * 0.32} ${r * 0.5}-${r * 0.1} ${r * 0.14} ${r * 0.34} ${-r * 0.14} ${r * 0.44} ${-r * 0.4} ${r * 0.06} ${-r * 0.36}-${r * 0.34}z"/><path d="M${-r * 0.2} ${r * 0.44}q${r * 0.3}-${r * 0.12} ${r * 0.46} ${r * 0.06} ${-r * 0.04} ${r * 0.26} ${-r * 0.3} ${r * 0.24}z"/></g><path d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}z" fill="#041F2B" opacity=".62"/><circle r="3" fill="#fff"/><g transform="translate(${px.toFixed(1)} ${py.toFixed(1)})"><circle r="13" fill="${CABAI}" stroke="#fff" stroke-width="4"/></g></g>`; };
/** Warna permukaan Bumi 720 x 360: laut, hutan, gurun, es, dan awan. */
let muka = null;
function permukaan() {
  if (muka) return muka; const b = atob(DARATAN), A = awan(4), D = awan(9), w = 720, h = 360, d = new Uint8Array(w * h * 4), darat = (x, y) => { x = (x + 360) % 360; y = Math.max(0, Math.min(179, y)); return (b.charCodeAt(y * 45 + (x >> 3)) >> (7 - (x & 7))) & 1; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const n = A(x / w, y / h, 16, 4), fx = x / 2 - 0.5 + (n - 0.5) * 1.6, fy = y / 2 - 0.5 + (A(y / h, x / w, 16, 3) - 0.5) * 1.6, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy;
    const m = (darat(ix, iy) * (1 - u) + darat(ix + 1, iy) * u) * (1 - v) + (darat(ix, iy + 1) * (1 - u) + darat(ix + 1, iy + 1) * u) * v, l = 90 - y / 2, al = Math.abs(l), k = 0.72 + n * 0.55; let r, g, q;
    if (m > 0.5) { const gurun = Math.max(0, 1 - Math.abs(al - 24) / 13) * (n > 0.4 ? 1 : 0.55), dingin = Math.max(0, Math.min(1, (al - 50) / 14)); r = 58 + gurun * 150 + dingin * 60; g = 118 + gurun * 62 + dingin * 14; q = 52 + gurun * 66 + dingin * 34; if (al > 66 + n * 8) { r = 236; g = 243; q = 248; } }
    else { const dangkal = m * 1.6; r = 12 + dangkal * 40; g = 62 + dangkal * 80 + n * 18; q = 128 + dangkal * 50 + n * 26; if (l > 77 + n * 3 || l < -70) { r = 222; g = 236; q = 244; } }
    const c = Math.max(0, D(x / w, y / h, 8, 5) - 0.53) * 3.4, i = (y * w + x) * 4; d[i] = Math.min(255, (r * k) * (1 - c) + 255 * c); d[i + 1] = Math.min(255, (g * k) * (1 - c) + 255 * c); d[i + 2] = Math.min(255, (q * k) * (1 - c) + 255 * c); d[i + 3] = m > 0.5 && al < 62 && A(y / h, x / w, 32, 1) > 0.5 && (x * 7 + y * 13 + ((x * y) % 11)) % 9 < 2 ? 255 : 0;
  } return (muka = d);
}
/** Bola Bumi dilihat dari atas Kutub Utara, cahaya datang dari kiri. Hasilnya fungsi yang menggambar untuk pukul tertentu di Indonesia. */
function bolaBumi(u) {
  const k = document.createElement('canvas'); k.width = k.height = u; const c = k.getContext('2d'), I = c.createImageData(u, u), P = permukaan(), r = u / 2, L = []; let terakhir = null;
  for (let y = 0; y < u; y++) for (let x = 0; x < u; x++) { const a = (x + 0.5 - r) / r, b = (r - y - 0.5) / r, q = a * a + b * b; if (q > 1) continue; const z = Math.sqrt(1 - q); L.push([(y * u + x) * 4, Math.atan2(b, a) * 180 / Math.PI, Math.round((90 - Math.asin(z) * 180 / Math.PI) * 2), Math.max(0, Math.min(1, (-a + 0.09) / 0.22)), 0.42 + 0.72 * Math.max(0, -a * 0.72 + z * 0.62), Math.min(1, (1 - Math.sqrt(q)) * r)]); }
  const f = (jam) => { if (terakhir !== null && Math.abs(terakhir - jam) < 0.004) return; terakhir = jam; const geser = 118 - (jam / 24) * 360; // 118 BT = Indonesia
    for (const [i, bujur, lin, siang, cahaya, tepi] of L) { const kol = ((Math.round((bujur + geser + 180) * 2) % 720) + 720) % 720, p = (Math.min(359, lin) * 720 + kol) * 4, kota = P[p + 3] ? (1 - siang) * 0.85 : 0, s = 0.07 + siang * 0.93 * cahaya; I.data[i] = P[p] * s + 255 * kota; I.data[i + 1] = P[p + 1] * s + 205 * kota; I.data[i + 2] = P[p + 2] * (s + 0.04) + 110 * kota; I.data[i + 3] = 255 * tepi; } c.putImageData(I, 0, 0); };
  f.k = k; return f;
}
const campur = (a, b, k) => a.map((x, i) => Math.round(x + (b[i] - x) * k)), rgb = (a, o = 1) => `rgba(${a.join()},${o})`;
const LANGIT = [[0, [6, 14, 40], [18, 36, 78]], [4.6, [10, 22, 56], [40, 56, 104]], [5.8, [78, 92, 150], [250, 160, 96]], [7.2, [96, 178, 226], [255, 224, 170]], [10, [62, 158, 226], [190, 232, 246]], [15.5, [62, 158, 226], [196, 232, 240]], [17.4, [96, 120, 178], [255, 176, 92]], [18.4, [50, 44, 96], [226, 96, 70]], [19.6, [10, 20, 52], [36, 44, 92]], [24, [6, 14, 40], [18, 36, 78]]];
/** Pantai di Indonesia pada pukul tertentu. */
export function pantai(c, jam, t) {
  const i = Math.max(1, LANGIT.findIndex(([x]) => x >= jam)), [a, a1, a2] = LANGIT[i - 1], [b, b1, b2] = LANGIT[i], k = (jam - a) / (b - a), atas = campur(a1, b1, k), bawah = campur(a2, b2, k), terang = Math.max(0, Math.min(1, 1.15 - Math.abs(jam - 12) / 6.2)), X = 416, L = 186;
  c.fillStyle = lin(c, 0, 26, 0, 206, rgb(atas), rgb(bawah)); c.fillRect(X, 26, L, 190); if (terang < 0.35) for (let q = 0; q < 34; q++) elips(c, X + ((q * 71) % L), 34 + ((q * 43) % 140), 1.1, 1.1, `rgba(255,255,255,${(0.35 - terang) * 2.4 * (0.5 + 0.5 * Math.sin(t * 1.5 + q))})`);
  const s = ((jam - 6) / 12) * Math.PI, mx = X + L / 2 - Math.cos(s) * 78, my = 204 - Math.sin(s) * 142, di = jam > 5.4 && jam < 18.6; if (di) { const m = 1 - terang; c.fillStyle = rad(c, mx, my, 74, `rgba(255,${240 - m * 60},${190 - m * 90},.9)`, 'rgba(255,200,120,0)'); c.fillRect(X, 26, L, 190); bola(c, mx, my, 14, '#fff', '#FFF0B8', m > 0.5 ? '#FF9A3D' : '#FFD75E'); } else { bola(c, X + 132, 74, 13, '#fff', '#F1F0DE', '#B9BCC4'); }
  const laut = campur([5, 24, 48], [18, 134, 160], terang); c.fillStyle = lin(c, 0, 204, 0, 314, rgb(campur(laut, bawah, 0.45)), rgb(laut)); c.fillRect(X, 204, L, 112); for (let q = 0; q < 26; q++) { const y = 210 + ((q * 37) % 60), g = 0.5 + 0.5 * Math.sin(t * 2 + q * 1.7), x = di ? mx : X + 138; elips(c, x + Math.sin(q * 5.1) * (y - 196) * 0.5, y, 3 + g * 8, 1.1, `rgba(255,${di ? 236 : 245},${di ? 190 : 255},${g * 0.6})`); }
  const gelap = 0.16 + terang * 0.84, w = (r, g, q) => `rgb(${r * gelap | 0},${g * gelap | 0},${q * gelap | 0})`; c.fillStyle = w(74, 122, 118); c.beginPath(); c.moveTo(X, 206); c.quadraticCurveTo(X + 40, 168, X + 84, 206); c.fill();
  c.fillStyle = lin(c, 0, 262, 0, 314, w(248, 226, 170), w(206, 160, 98)); c.beginPath(); c.moveTo(X, 268); c.quadraticCurveTo(X + 80, 252 + Math.sin(t) * 2, X + L, 274); c.lineTo(X + L, 316); c.lineTo(X, 316); c.fill(); c.strokeStyle = `rgba(255,255,255,${0.3 + terang * 0.6})`; c.lineWidth = 3; c.beginPath(); c.moveTo(X, 267); c.quadraticCurveTo(X + 80, 251 + Math.sin(t) * 2, X + L, 273); c.stroke();
  c.strokeStyle = w(120, 78, 44); c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(X + 156, 290); c.quadraticCurveTo(X + 158, 236, X + 136, 190); c.stroke(); const an = Math.sin(t * 1.2) * 0.05; [-2.7, -2.1, -1.4, -0.7, -0.1, 0.5].forEach((q, z) => { c.save(); c.translate(X + 136, 190); c.rotate(q + an * (1 + z * 0.2)); c.fillStyle = w(48 + z * 6, 136, 62); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(26, -13, 54, 7); c.quadraticCurveTo(26, 0, 0, 0); c.fill(); c.restore(); });
}
const nama = (j) => (j === 0 || j === 24 ? 'Tengah malam' : j < 5 ? 'Malam' : j < 7 ? 'Matahari terbit' : j < 11 ? 'Pagi' : j < 14 ? (j === 12 ? 'Tengah hari' : 'Siang') : j < 17 ? 'Sore' : j < 19 ? 'Matahari terbenam' : 'Malam');
export default {
  id: 'bumi', tiga: () => import('../tiga/bumi.js'), foto: 'gambar/lab/bumi.webp', judul: 'Siang dan malam', mapel: 'ipas', untuk: 'Kelas 6 dan 7', ket: 'Putar Bumi dan lihat kapan Indonesia terang.', bantu: 'Titik merah adalah Indonesia. Bumi dilihat dari atas Kutub Utara.',
  gambar: tajuk(`<rect width="320" height="180" fill="#0B2A45"/>${[[40, 26], [130, 30], [292, 24], [300, 150], [150, 156], [184, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" fill="#fff"/>`).join('')}<g class="l-surya">${matahari(60, 92, 34)}</g><g class="l-bumi">${bumi(9, 222, 92, 66)}</g>`),
  pasang(p) {
    const N = { j: 9 }, W = 620, H = 340, X = 262, Y = 168, U = 118; let j = 9, sendiri = 0, hitung = 0;
    const gambarBola = bolaBumi(U * 2);
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel">${geser('j', 'Putar Bumi', 0, 24, 9)}<button type="button" class="tb kedua kecil" data-sendiri aria-pressed="false">Putar sendiri</button></div>`;
    const langkah = (dt) => { let d = N.j - j; if (d < -20) { j -= 24; d += 24; } j += d * Math.min(1, dt * 7); if (sendiri) { hitung += dt; if (hitung > 0.55) { hitung = 0; N.j = N.j >= 24 ? 1 : N.j + 1; $('[data-g=j]', p).value = N.j; gbr(); } } };
    const lukis = (c, t, A) => {
      c.fillStyle = lin(c, 0, 0, W, H, '#040A1C', '#0B1B3E'); c.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { const k = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.8 + i)); elips(c, (i * 151) % W, (i * 89) % H, i % 9 ? 0.9 : 1.7, i % 9 ? 0.9 : 1.7, `rgba(255,255,255,${k})`); }
      // Matahari
      c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, 34, Y, 190, 'rgba(255,214,110,.95)', [0.22, 'rgba(255,170,50,.55)'], [0.5, 'rgba(255,130,30,.16)'], 'rgba(255,120,20,0)'); c.fillRect(0, 0, 240, H); c.restore(); bola(c, 34, Y, 46 + Math.sin(t * 2) * 0.8, '#FFFDF0', '#FFD257', '#F2900F');
      // Bumi
      gambarBola(j); const cakram = c.createRadialGradient(X, Y, U * 0.94, X, Y, U * 1.13); cakram.addColorStop(0, 'rgba(120,200,255,.5)'); cakram.addColorStop(1, 'rgba(120,200,255,0)'); c.save(); c.fillStyle = cakram; c.beginPath(); c.arc(X, Y, U * 1.13, 0, 7); c.fill(); c.restore(); c.drawImage(gambarBola.k, X - U, Y - U, U * 2, U * 2);
      // Tanda Indonesia
      const s = (j / 24) * 2 * Math.PI, px = X + Math.cos(s) * U * 0.97, py = Y - Math.sin(s) * U * 0.97, ox = X + Math.cos(s) * (U + 15), oy = Y - Math.sin(s) * (U + 15); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(px, py); c.lineTo(ox, oy); c.stroke(); bola(c, ox, oy, 11 + Math.sin(t * 4) * 0.8, '#FFB9AB', '#E8432C', '#8E1808'); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke();
      // Jendela pantai
      c.save(); kotak(c, 416, 26, 186, 288, 18); c.clip(); pantai(c, ((j % 24) + 24) % 24, t); A.teks(509, 300, 'Di Indonesia', { u: 17, w: '#fff' }); c.restore(); kotak(c, 416, 26, 186, 288, 18); c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke();
    };
    const K = kanvas($('[data-g1]', p), { w: W, h: H, langkah, lukis });
    const gbr = () => { K.label(`Pukul ${dua(N.j)}.00 di Indonesia, ${nama(N.j).toLowerCase()}`); K.minta(); $('.bacaan', p).innerHTML = `Pukul ${dua(N.j % 24)}.00<small>${nama(N.j)} di Indonesia</small>`; };
    const henti = () => { sendiri = 0; const b = $('[data-sendiri]', p); b.setAttribute('aria-pressed', 'false'); b.textContent = 'Putar sendiri'; };
    pasangGeser(p, N, () => { henti(); gbr(); }); $('[data-sendiri]', p).addEventListener('click', (e) => { if (sendiri) return henti(); if (diamSaja()) { N.j = N.j >= 24 ? 1 : N.j + 1; $('[data-g=j]', p).value = N.j; return gbr(); } sendiri = 1; e.target.setAttribute('aria-pressed', 'true'); e.target.textContent = 'Berhenti'; }); gbr();
    return { bersih: () => K.bersih(), tugas: [
      { teks: 'Putar Bumi sampai Indonesia tepat tengah hari.', cek: () => (N.j === 12 ? { kata: 'Titik merahnya menghadap Matahari.' } : 'Titik merah harus tepat menghadap Matahari.') },
      { teks: 'Putar sampai Indonesia tengah malam.', cek: () => (N.j % 24 === 0 ? { kata: 'Titik merahnya membelakangi Matahari.' } : 'Titik merah harus tepat membelakangi Matahari.') },
      { teks: 'Putar sampai Matahari terbit di Indonesia.', cek: () => (N.j === 6 || N.j === 5 ? true : 'Cari saat titik merah baru berpindah dari sisi gelap ke sisi terang.') },
      { teks: 'Kenapa siang dan malam bergantian?', opsi: ['Bumi berputar pada porosnya', 'Matahari mengelilingi Bumi', 'Bulan menutupi Matahari'], benar: 0, jelas: 'Satu putaran Bumi pada porosnya (rotasi) kira-kira 24 jam.' },
      { teks: 'Di Indonesia sedang tengah hari. Di sisi Bumi yang berlawanan sedang …', opsi: ['tengah malam', 'tengah hari', 'pagi'], benar: 0, jelas: 'Sisi yang berlawanan membelakangi Matahari, jadi gelap.' }] };
  },
};
