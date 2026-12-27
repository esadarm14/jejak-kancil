import { $, n as angka } from '../alat.js';
import { BENDA as GAMBAR } from '../gambar.js';
import { tajuk } from './alat-lab.js';
import { kanvas, lin, rad, kotak, bola, elips, meja, kayu, pola, tekstur, awan } from './kanvas.js';
import { bunyi } from '../suara.js';
import { diamSaja } from '../gerak.js';

const AIR = { tawar: ['Air tawar', 1], asin: ['Air garam pekat', 1.15] };
const pasir = () => { const A = awan(11); return tekstur('pasir', 128, 64, (u, v) => { const k = 0.8 + A(u, v, 32, 2) * 0.35; return [236 * k, 206 * k, 150 * k]; }); };
/** [nama, massa jenis dalam g/cm³ (dibulatkan), setengah tinggi, lukis di sekitar 0,0] */
const B = {
  gabus: ['Gabus', 0.2, 20, (c) => { const A = awan(5), k = tekstur('gabus', 96, 64, (u, v) => { const n = A(u, v, 8, 3), g = n > 0.62 ? 0.62 : 0.88 + n * 0.25; return [214 * g, 164 * g, 108 * g]; }); kotak(c, -30, -20, 60, 40, 9); c.fillStyle = pola(c, k); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = lin(c, 0, -20, 0, 20, 'rgba(255,240,210,.55)', 'rgba(255,240,210,0)', 'rgba(70,35,5,.5)'); c.fill(); }],
  kayu: ['Balok kayu', 0.6, 22, (c) => { kotak(c, -46, -14, 92, 36, 4); c.fillStyle = pola(c, kayu('balok', [196, 134, 76])); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = lin(c, 0, -14, 0, 22, 'rgba(0,0,0,0)', 'rgba(60,25,5,.45)'); c.fill(); c.beginPath(); c.moveTo(-46, -14); c.lineTo(-36, -24); c.lineTo(54, -24); c.lineTo(46, -14); c.closePath(); c.fillStyle = pola(c, kayu('balok', [196, 134, 76])); c.fill(); c.fillStyle = 'rgba(255,235,200,.4)'; c.fill(); }],
  apel: ['Apel', 0.8, 28, (c) => { const g = c.createRadialGradient(-11, -12, 3, 0, 0, 33); g.addColorStop(0, '#FFB09A'); g.addColorStop(0.3, '#E8412F'); g.addColorStop(0.8, '#B31D14'); g.addColorStop(1, '#6E0C0A'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -20); c.bezierCurveTo(12, -31, 34, -24, 31, 2); c.bezierCurveTo(29, 20, 14, 31, 0, 26); c.bezierCurveTo(-14, 31, -29, 20, -31, 2); c.bezierCurveTo(-34, -24, -12, -31, 0, -20); c.fill(); c.shadowColor = 'transparent'; elips(c, 0, -19, 9, 3.4, 'rgba(70,10,5,.55)'); c.strokeStyle = '#5A3514'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -19); c.quadraticCurveTo(1, -29, 6, -35); c.stroke(); c.fillStyle = lin(c, 6, -34, 24, -26, '#8FD36B', '#2F8038'); c.beginPath(); c.moveTo(5, -30); c.quadraticCurveTo(12, -42, 27, -35); c.quadraticCurveTo(20, -23, 5, -30); c.fill(); elips(c, -13, -10, 5, 9, 'rgba(255,255,255,.55)', 0.5); }],
  telur: ['Telur', 1.1, 25, (c) => { const g = c.createRadialGradient(-8, -9, 2, 0, 0, 31); g.addColorStop(0, '#FFFAF0'); g.addColorStop(0.45, '#F3D3AE'); g.addColorStop(1, '#B47C4E'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -27); c.bezierCurveTo(16, -26, 23, 0, 21, 8); c.bezierCurveTo(19, 30, -19, 30, -21, 8); c.bezierCurveTo(-23, 0, -16, -26, 0, -27); c.fill(); c.shadowColor = 'transparent'; elips(c, -8, -9, 4, 8, 'rgba(255,255,255,.7)', 0.35); }],
  kelereng: ['Kelereng', 2.5, 20, (c) => { bola(c, 0, 0, 20, '#D9F1FF', '#4E86D9', '#14235E'); c.shadowColor = 'transparent'; c.save(); c.beginPath(); c.arc(0, 0, 19, 0, 7); c.clip(); c.lineWidth = 6; [['#FFC62E', 0], ['#F06A4E', 7]].forEach(([w, d]) => { c.strokeStyle = w; c.globalAlpha = 0.85; c.beginPath(); c.moveTo(-20, 9 + d); c.bezierCurveTo(-6, -16 + d, 6, 18 + d, 20, -10 + d); c.stroke(); }); c.restore(); elips(c, -7, -9, 6, 4, 'rgba(255,255,255,.85)', -0.6); elips(c, 8, 11, 5, 2, 'rgba(255,255,255,.35)', -0.6); }],
  paku: ['Paku besi', 7.9, 8, (c) => { c.fillStyle = lin(c, 0, -4, 0, 4, '#F4F8FA', '#A7B4BC', '#4C5A64'); c.beginPath(); c.moveTo(-30, -4); c.lineTo(28, -4); c.lineTo(42, 0); c.lineTo(28, 4); c.lineTo(-30, 4); c.fill(); kotak(c, -37, -9, 8, 18, 2.5); c.fillStyle = lin(c, 0, -9, 0, 9, '#fff', '#8E9CA5', '#3C4851'); c.fill(); }],
};
const bak = '<path d="M60 40V150Q60 160 70 160H250Q260 160 260 150V40" fill="#fff" opacity=".6"/><path d="M60 78Q110 66 160 78T260 78V150Q260 160 250 160H70Q60 160 60 150z" fill="url(#bh-air)"/><path d="M60 40V150Q60 160 70 160H250Q260 160 260 150V40" fill="none" stroke="#9CC4D0" stroke-width="7" stroke-linecap="round"/>';
export default {
  id: 'apung', tiga: () => import('../tiga/apung.js'), foto: 'gambar/lab/apung.webp', judul: 'Terapung atau tenggelam', mapel: 'ipas', untuk: 'Kelas 3 sampai 7', ket: 'Tebak dulu, lalu jatuhkan bendanya ke air.', bantu: 'Bandingkan massa jenis bendanya dengan massa jenis air. Airnya bisa diganti.',
  gambar: tajuk(`<rect width="320" height="180" fill="#F6E6CB"/><linearGradient id="bh-air" x2="0" y2="1"><stop stop-color="#8ADCEC"/><stop offset="1" stop-color="#146F9C"/></linearGradient><rect y="142" width="320" height="38" fill="#C98B4B"/>${bak}<g class="d-apung"><g transform="translate(98 44)">${GAMBAR.apel[1]}</g></g><radialGradient id="kl" cx=".35" cy=".3"><stop stop-color="#D9F1FF"/><stop offset=".5" stop-color="#4E86D9"/><stop offset="1" stop-color="#14235E"/></radialGradient><circle cx="212" cy="138" r="17" fill="url(#kl)"/>`),
  pasang(p) {
    const N = { benda: 'apel', air: 'tawar', jatuh: false }, W = 620, H = 390, KI = 92, KA = 528, DASAR = 338, MUKA = 150;
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite" style="font-size:22px"></p><div class="setel saring" role="group" aria-label="Benda">${Object.entries(B).map(([k, [t]]) => `<button type="button" data-benda="${k}">${t}</button>`).join('')}</div><div class="setel"><button type="button" class="tb" data-a="jatuh"></button><button type="button" class="tb kedua kecil" data-a="air"></button></div>`;
    const apung = () => B[N.benda][1] < AIR[N.air][1];
    // Permukaan air: deretan pegas yang saling menarik.
    const n = 88, tinggi = new Float32Array(n), laju = new Float32Array(n), lebar = (KA - KI) / (n - 1), o = { y: 38, v: 0, s: 0, vs: 0, basah: false };
    let tetes = [], udara = [], garam = [], asin = 0;
    const muka = (x) => { const i = Math.max(0, Math.min(n - 1, Math.round((x - KI) / lebar))); return MUKA + tinggi[i]; };
    const ganggu = (x, k, r = 5) => { const c = Math.round((x - KI) / lebar); for (let i = -r; i <= r; i++) if (tinggi[c + i] !== undefined) laju[c + i] += k * Math.cos((i / r) * Math.PI / 2); };
    const langkah = (dt, t, diam) => {
      asin += ((N.air === 'asin' ? 1 : 0) - asin) * Math.min(1, dt * 1.6);
      for (let u = 0; u < 2; u++) { for (let i = 0; i < n; i++) { const a = tinggi[Math.max(0, i - 1)], b = tinggi[Math.min(n - 1, i + 1)]; laju[i] += ((a + b - 2 * tinggi[i]) * 520 - tinggi[i] * 14) * dt / 2; laju[i] *= 1 - 1.5 * dt; } for (let i = 0; i < n; i++) tinggi[i] += laju[i] * dt / 2; }
      const [, mj, r] = B[N.benda], ma = AIR.tawar[1] + (AIR.asin[1] - 1) * asin;
      if (!N.jatuh) { o.y += (38 - o.y) * Math.min(1, dt * 7); o.v = 0; o.s *= 1 - 3 * dt; o.basah = false; }
      else {
        const m = muka(310), celup = Math.max(0, Math.min(1, (o.y + r - m) / (2 * r)));
        // Selisih yang tipis dipercepat sedikit supaya telur di air garam tidak naik terlalu lama.
        const beda = (mj - celup * ma) / (mj + 0.5 * celup * ma); o.v += 900 * beda * (1 + 2.2 * Math.exp(-Math.abs(beda) * 12)) * dt; o.v *= Math.exp(-(1.2 + Math.abs(o.v) / 90) * celup * dt); o.y += o.v * dt;
        if (celup > 0.05 && !o.basah) { o.basah = true; if (!diam) { const k = Math.min(1, o.v / 420) * (r > 12 ? 1 : 0.5); bunyi.cemplung(k); ganggu(310, o.v * 0.75 * k, 6); for (let i = 0; i < 26 * k; i++) tetes.push({ x: 310 + (Math.random() - 0.5) * r * 2, y: m, vx: (Math.random() - 0.5) * 230, vy: -120 - Math.random() * 260 * k, r: 1.5 + Math.random() * 3 }); for (let i = 0; i < 16; i++) udara.push({ x: 310 + (Math.random() - 0.5) * r * 1.6, y: m + 20 + Math.random() * 40, r: 1.5 + Math.random() * 4, a: Math.random() * 6 }); } }
        if (celup > 0 && celup < 1) { ganggu(310, o.v * dt * 1.6, 4); o.vs += (laju[Math.round((330 - KI) / lebar)] - laju[Math.round((290 - KI) / lebar)]) * 0.0016; }
        if (o.y + r > DASAR) { if (o.v > 60 && !diam) bunyi.dug(); o.y = DASAR - r; o.v *= -0.22; if (Math.abs(o.v) < 8) o.v = 0; }
        else if (celup === 1 && o.v > 30 && Math.random() < dt * 9 && !diam) udara.push({ x: 310 + (Math.random() - 0.5) * r, y: o.y - r, r: 1 + Math.random() * 2.5, a: 0 });
        o.vs += -o.s * 26 * dt; o.vs *= 1 - 1.4 * dt; o.s += o.vs * dt;
      }
      for (const d of tetes) { d.vy += 900 * dt; d.x += d.vx * dt; d.y += d.vy * dt; if (d.y > muka(d.x) && d.vy > 0) { d.mati = true; ganggu(d.x, 16, 1); } } tetes = tetes.filter((d) => !d.mati && d.x > KI && d.x < KA);
      for (const u of udara) { u.y -= (38 + u.r * 13) * dt; u.a += dt * 6; u.x += Math.sin(u.a) * 14 * dt; if (u.y < muka(u.x)) u.mati = true; } udara = udara.filter((u) => !u.mati);
      for (const g of garam) { const b = g.y > muka(g.x); g.vy = b ? 46 : g.vy + 800 * dt; g.y += g.vy * dt; g.x += b ? Math.sin(g.y / 9) * 12 * dt : 0; if (b) g.u -= dt * 0.55; } garam = garam.filter((g) => g.u > 0 && g.y < DASAR);
    };
    const lukis = (c, t, A) => {
      c.fillStyle = lin(c, 0, 0, 0, H, '#FFF6E3', '#F3DFC2'); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, 120, 20, 420, 'rgba(255,255,255,.95)', 'rgba(255,255,255,0)'); c.fillRect(0, 0, W, H);
      meja(c, W, 326, 64); elips(c, 310, 356, 250, 15, 'rgba(40,15,0,.32)');
      c.save(); kotak(c, KI, 74, KA - KI, DASAR - 74 + 8, 10); c.clip();
      c.fillStyle = 'rgba(214,240,246,.4)'; c.fillRect(KI, 74, KA - KI, 300);
      const air = () => { c.beginPath(); c.moveTo(KI, DASAR + 12); for (let i = 0; i < n; i++) c.lineTo(KI + i * lebar, MUKA + tinggi[i] + Math.sin(t * 1.8 + i * 0.28) * 0.9); c.lineTo(KA, DASAR + 12); c.closePath(); };
      air(); c.fillStyle = lin(c, 0, MUKA, 0, DASAR, '#8ADCEC', '#2E9FC4', '#146F9C'); c.fill(); if (asin > 0.02) { c.globalAlpha = asin * 0.5; c.fillStyle = lin(c, 0, MUKA, 0, DASAR, '#D9F2E4', '#6CC1A8'); c.fill(); c.globalAlpha = 1; }
      c.save(); air(); c.clip(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 6; i++) { const x = KI + 40 + i * 78 + Math.sin(t * 0.5 + i * 2) * 22; c.fillStyle = lin(c, 0, MUKA, 0, DASAR, 'rgba(255,255,255,.09)', 'rgba(255,255,255,0)'); c.beginPath(); c.moveTo(x, MUKA - 6); c.lineTo(x + 26, MUKA - 6); c.lineTo(x + 76, DASAR); c.lineTo(x + 8, DASAR); c.fill(); }
      c.globalCompositeOperation = 'source-over'; c.fillStyle = pola(c, pasir(), 0.8); c.beginPath(); c.moveTo(KI, DASAR + 12); c.lineTo(KI, DASAR - 7); c.quadraticCurveTo(210, DASAR - 15, 310, DASAR - 4); c.quadraticCurveTo(420, DASAR + 2, KA, DASAR - 12); c.lineTo(KA, DASAR + 12); c.fill(); c.restore();
      if (N.jatuh && o.y > MUKA) elips(c, 312, DASAR - 1, 30 * (o.y / DASAR), 5, `rgba(20,50,60,${0.34 * (o.y / DASAR) ** 3})`);
      c.restore();
      c.save(); c.translate(310, o.y); c.rotate(o.s); c.shadowColor = 'rgba(30,20,10,.3)'; c.shadowBlur = 9; c.shadowOffsetY = 4; B[N.benda][3](c); c.restore();
      c.save(); kotak(c, KI, 74, KA - KI, DASAR - 74 + 8, 10); c.clip(); air(); c.fillStyle = 'rgba(56,166,200,.27)'; c.fill();
      for (const u of udara) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.2; c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.arc(u.x, u.y, u.r, 0, 7); c.fill(); c.stroke(); }
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(KI + i * lebar, MUKA + tinggi[i] + Math.sin(t * 1.8 + i * 0.28) * 0.9); c.stroke(); c.restore();
      for (const d of tetes) bola(c, d.x, d.y, d.r, '#fff', '#9FE0F0', '#3FA9C9'); for (const g of garam) { c.fillStyle = `rgba(255,255,255,${Math.min(1, g.u)})`; c.fillRect(g.x, g.y, 2.6, 2.6); }
      kotak(c, KI - 5, 70, KA - KI + 10, DASAR - 74 + 16, 13); c.strokeStyle = lin(c, KI, 0, KA, 0, 'rgba(255,255,255,.95)', 'rgba(140,190,205,.75)', 'rgba(255,255,255,.95)'); c.lineWidth = 9; c.stroke(); c.strokeStyle = 'rgba(70,120,138,.5)'; c.lineWidth = 1.5; c.stroke(); kotak(c, KI - 10, 65, KA - KI + 20, 9, 5); c.fillStyle = lin(c, 0, 65, 0, 74, '#fff', '#B9D8E1'); c.fill();
      c.fillStyle = lin(c, KI + 14, 0, KI + 40, 0, 'rgba(255,255,255,.6)', 'rgba(255,255,255,.05)'); kotak(c, KI + 12, 92, 20, 210, 10); c.fill();
      A.teks(KA - 14, DASAR - 20, `${AIR[N.air][0]}: ${angka(AIR[N.air][1])} g/cm³`, { u: 18, w: '#fff', a: 'right' });
    };
    const K = kanvas($('[data-g1]', p), { w: W, h: H, langkah, lukis });
    const gbr = () => {
      const [nama, mj] = B[N.benda], [air, ma] = AIR[N.air];
      K.label(`${nama} ${N.jatuh ? (apung() ? 'terapung' : 'tenggelam') : 'di atas'} ${air.toLowerCase()}`); K.minta();
      $('.bacaan', p).textContent = N.jatuh ? `${nama} ${apung() ? 'terapung' : 'tenggelam'}. Massa jenisnya ${angka(mj)}, ${apung() ? 'lebih kecil' : 'lebih besar'} dari ${angka(ma)}.` : `${nama}, massa jenisnya sekitar ${angka(mj)} g/cm³. Terapung atau tenggelam?`;
      $('[data-a=jatuh]', p).textContent = N.jatuh ? 'Angkat lagi' : 'Jatuhkan'; $('[data-a=air]', p).textContent = N.air === 'tawar' ? 'Tambah garam' : 'Ganti air tawar'; p.querySelectorAll('[data-benda]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.benda === N.benda));
    };
    p.addEventListener('click', (e) => { const b = e.target.closest('[data-benda]'), a = e.target.closest('[data-a]')?.dataset.a; if (b) { N.benda = b.dataset.benda; N.jatuh = false; o.y = 20; } else if (a === 'jatuh') N.jatuh = !N.jatuh; else if (a === 'air') { N.air = N.air === 'tawar' ? 'asin' : 'tawar'; if (N.air === 'asin' && !diamSaja()) { bunyi.garam(); garam = Array.from({ length: 90 }, () => ({ x: 150 + Math.random() * 320, y: -Math.random() * 120, vy: 60, u: 1.6 })); } } else return; gbr(); });
    gbr(); const belum = 'Jatuhkan dulu bendanya.';
    return { bersih: () => K.bersih(), tugas: [
      { teks: 'Jatuhkan satu benda yang terapung.', cek: () => (!N.jatuh ? belum : apung() ? true : 'Yang ini tenggelam. Cari yang massa jenisnya lebih kecil dari air.') },
      { teks: 'Sekarang jatuhkan satu benda yang tenggelam.', cek: () => (!N.jatuh ? belum : !apung() ? true : 'Yang ini terapung. Cari yang massa jenisnya lebih besar dari air.') },
      { teks: 'Telur tenggelam di air tawar. Buat telurnya terapung.', siap: () => { N.air = 'tawar'; N.jatuh = false; gbr(); }, cek: () => (N.benda !== 'telur' ? 'Pilih telurnya dulu.' : !N.jatuh ? belum : apung() ? { kata: 'Air garam pekat punya massa jenis lebih besar daripada telur.' } : 'Masih tenggelam. Coba ubah airnya.') },
      { teks: 'Jatuhkan paku besi ke air garam. Bagaimana hasilnya?', cek: () => (N.benda !== 'paku' ? 'Pilih paku besi.' : N.air !== 'asin' ? 'Airnya masih tawar.' : !N.jatuh ? belum : { kata: 'Paku tetap tenggelam, karena besi jauh lebih rapat daripada air garam.' }) },
      { teks: 'Benda terapung kalau massa jenisnya …', opsi: ['lebih kecil dari zat cairnya', 'lebih besar dari zat cairnya', 'sama untuk semua benda'], benar: 0, jelas: 'Itu sebabnya balok kayu terapung, sedangkan kelereng kecil tenggelam.' }] };
  },
};
