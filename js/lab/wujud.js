import { $ } from '../alat.js';
import { tajuk, geser, pasangGeser, T } from './alat-lab.js';
import { kanvas, lin, rad, kotak, bola as bulat, elips, meja, kayu, pola } from './kanvas.js';
import { bunyi } from '../suara.js';

const bola = (x, y, r, w = '#0A7C8C') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${w}"/>`;
const wujud = (t) => (t <= 0 ? 'padat' : t < 100 ? 'cair' : 'gas');
const NAMA = { padat: ['Es, wujud padat', 'Partikelnya rapat dan hanya bergetar di tempat.'], cair: ['Air, wujud cair', 'Partikelnya masih dekat, tetapi bisa bergeser.'], gas: ['Uap air, wujud gas', 'Partikelnya berjauhan dan bergerak bebas.'] };
export default {
  id: 'wujud', tiga: () => import('../tiga/alam.js').then((m) => ({ pasang: m.pasang('wujud') })), foto: 'gambar/lab/wujud.webp', judul: 'Es, air, dan uap', mapel: 'ipas', untuk: 'Kelas 3 sampai 7', ket: 'Ubah suhunya dan lihat gerak partikelnya.', bantu: 'Air membeku di 0 °C dan mendidih di 100 °C.',
  gambar: tajuk(`<rect width="320" height="180" fill="#DDF3DF"/><path d="M36 60V150H100V60M128 60V150H192V60M220 60V150H284V60" fill="none" stroke="${T}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => bola(52 + (i % 3) * 16, 104 + Math.floor(i / 3) * 16, 7.5)).join('')}${[[140, 138], [157, 140], [175, 138], [148, 122], [167, 123], [182, 124], [138, 121]].map(([x, y]) => bola(x, y, 7.5)).join('')}${[[232, 40], [270, 56], [240, 86], [268, 118], [234, 134], [290, 28]].map(([x, y]) => bola(x, y, 7.5)).join('')}`),
  pasang(p) {
    const N = { t: 25 }, P = Array.from({ length: 30 }, (_, i) => ({ i, a: i * 2.4, b: i * 1.7 })), W = 620, H = 340; let w = 0, suhu = 25, beku = 0, sembur = 0, letup = 0;
    let gel = [], uap = [];
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel">${geser('t', 'Suhu', -20, 130, 25, 5)}</div>`;
    const letak = (o) => { const s = wujud(N.t), g = (0.4 + (N.t + 20) / 90), k = o.i % 6, b = Math.floor(o.i / 6), gx = Math.sin(w * 9 * g + o.a), gy = Math.cos(w * 8 * g + o.b);
      if (s === 'padat') return [-80 + k * 32 + gx * 1.8, -64 + b * 32 + gy * 1.8]; if (s === 'cair') return [-98 + ((k * 40 + b * 17 + Math.sin(w * g + o.a) * 22 + 400) % 200), -46 + b * 32 + gy * 4 + Math.sin(w * 1.3 * g + o.b) * 7]; return [-118 + ((o.i * 67 + w * (46 + (o.i * 13) % 60) * (o.i % 2 ? 1 : -1) + 23600) % 236), -118 + ((o.i * 41 + w * (38 + (o.i * 17) % 54) * (o.i % 3 ? 1 : -1) + 23600) % 236)]; };
    const XY = P.map((o) => letak(o));
    const langkah = (dt, t, diam) => {
      w += dt; suhu += (N.t - suhu) * Math.min(1, dt * 4); beku += ((N.t <= 0 ? 1 : 0) - beku) * Math.min(1, dt * 2.4); const didih = Math.max(0, Math.min(1, (suhu - 60) / 45));
      P.forEach((o, i) => { const [x, y] = letak(o), k = Math.min(1, dt * 9); if (Math.hypot(x - XY[i][0], y - XY[i][1]) > 120) XY[i] = [x, y]; else { XY[i][0] += (x - XY[i][0]) * k; XY[i][1] += (y - XY[i][1]) * k; } });
      if (diam) return;
      sembur += dt * didih * (N.t >= 100 ? 60 : 12); while (sembur > 1) { sembur--; gel.push({ x: 176 + Math.random() * 128, y: 244, r: 1 + Math.random() * (N.t >= 100 ? 5 : 2), a: Math.random() * 6 }); }
      for (const g of gel) { g.y -= (50 + g.r * 22) * dt; g.r += dt * 2; g.a += dt * 7; g.x += Math.sin(g.a) * 18 * dt; } gel = gel.filter((g) => g.y > 143);
      if (Math.random() < dt * didih * 26) uap.push({ x: 180 + Math.random() * 120, y: 138, r: 9, u: 1 }); for (const u of uap) { u.y -= 46 * dt; u.r += 15 * dt; u.u -= dt * 0.5; u.x += Math.sin(u.y / 22) * 14 * dt; } uap = uap.filter((u) => u.u > 0);
      letup -= dt; if (N.t >= 100 && letup < 0) { letup = 0.12 + Math.random() * 0.25; if (navigator.userActivation?.hasBeenActive) bunyi.gelembung(); }
    };
    const lukis = (c, t, A) => {
      const dingin = Math.max(0, Math.min(1, (15 - suhu) / 30)), panas = Math.max(0, Math.min(1, (suhu - 30) / 80));
      c.fillStyle = lin(c, 0, 0, 0, H, '#F4F9FB', '#CFE1E8'); c.fillRect(0, 0, W, H); meja(c, W, 276, 64, [168, 112, 70]);
      // Termometer kaca
      const y0 = 232, Y = (v) => y0 - 10 - ((v + 20) / 150) * 178; kotak(c, 42, 30, 26, 200, 13); c.fillStyle = lin(c, 42, 0, 68, 0, '#fff', '#D3E4EA', '#fff'); c.shadowColor = 'rgba(0,40,60,.3)'; c.shadowBlur = 8; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#8FB0BC'; c.lineWidth = 1.5; c.stroke();
      const cair = suhu > 0 ? ['#FF9C86', '#D93A25', '#8E1A0C'] : ['#A5E3FF', '#2C8FD0', '#114E86']; c.fillStyle = lin(c, 50, 0, 60, 0, ...cair); c.fillRect(50, Y(suhu), 10, y0 - Y(suhu)); bulat(c, 55, 238, 19, ...cair);
      for (let v = -20; v <= 120; v += 10) { c.fillStyle = '#4B6872'; c.fillRect(70, Y(v), v % 50 ? 6 : 12, 1.6); } A.teks(86, Y(0) + 5, '0 °C', { u: 15, a: 'left' }); A.teks(86, Y(100) + 5, '100 °C', { u: 15, a: 'left' });
      // Alas pemanas dan pendingin
      kotak(c, 146, 264, 188, 24, 7); c.fillStyle = lin(c, 0, 264, 0, 288, '#E9EFF2', '#8696A0', '#4A5862'); c.shadowColor = 'rgba(30,10,0,.5)'; c.shadowBlur = 12; c.shadowOffsetY = 5; c.fill(); c.shadowColor = 'transparent'; c.shadowOffsetY = 0;
      kotak(c, 160, 257, 160, 9, 4); c.fillStyle = '#39454E'; c.fill(); if (panas > 0.02) { c.globalAlpha = panas; c.fillStyle = lin(c, 0, 257, 0, 266, '#FFD27A', '#F0431C'); c.shadowColor = '#FF5A20'; c.shadowBlur = 26; c.fill(); c.shadowColor = 'transparent'; } if (dingin > 0.02) { c.globalAlpha = dingin; c.fillStyle = '#C9F1FF'; c.shadowColor = '#7FD6FF'; c.shadowBlur = 20; c.fill(); c.shadowColor = 'transparent'; } c.globalAlpha = 1;
      // Isi gelas
      c.save(); kotak(c, 164, 84, 152, 172, 12); c.clip(); const cairnya = 1 - beku;
      if (cairnya > 0.02) { c.globalAlpha = cairnya; const muka = () => { c.beginPath(); c.moveTo(160, 262); for (let x = 160; x <= 322; x += 6) c.lineTo(x, 142 + Math.sin(x / 13 + t * (2 + panas * 9)) * (0.8 + Math.max(0, panas - 0.6) * 7)); c.lineTo(322, 262); c.closePath(); }; muka(); c.fillStyle = lin(c, 0, 140, 0, 256, 'rgba(160,226,243,.85)', 'rgba(60,160,200,.9)'); c.fill(); for (const g of gel) { c.beginPath(); c.arc(g.x, g.y, g.r, 0, 7); c.fillStyle = 'rgba(255,255,255,.38)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1; c.stroke(); } c.globalAlpha = 1; }
      if (beku > 0.02) { c.globalAlpha = beku; [[170, 206, 46, -0.1], [222, 208, 45, 0.08], [266, 204, 47, -0.05], [186, 160, 45, 0.12], [240, 158, 48, -0.12]].forEach(([x, y, u, s]) => { c.save(); c.translate(x + u / 2, y + u / 2); c.rotate(s); kotak(c, -u / 2, -u / 2, u, u, 8); c.fillStyle = lin(c, -u / 2, -u / 2, u / 2, u / 2, 'rgba(255,255,255,.98)', 'rgba(176,226,246,.88)', 'rgba(110,184,220,.92)'); c.fill(); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 2; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-u * 0.25, -u * 0.3); c.lineTo(u * 0.05, 0); c.lineTo(-u * 0.1, u * 0.3); c.moveTo(u * 0.05, 0); c.lineTo(u * 0.32, -u * 0.12); c.stroke(); c.restore(); }); c.globalAlpha = 1; } c.restore();
      kotak(c, 160, 78, 160, 180, 14); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 7; c.stroke(); c.strokeStyle = 'rgba(90,140,158,.75)'; c.lineWidth = 1.6; c.stroke(); kotak(c, 154, 72, 172, 9, 5); c.fillStyle = lin(c, 0, 72, 0, 81, '#fff', '#A9C6D1'); c.fill(); kotak(c, 174, 94, 13, 146, 7); c.fillStyle = 'rgba(255,255,255,.45)'; c.fill();
      if (beku > 0.4) { c.globalAlpha = (beku - 0.4) * 1.2; for (let i = 0; i < 40; i++) elips(c, 162 + ((i * 47) % 156), 250 - ((i * 29) % 58), 1.6, 1.6, '#fff'); c.globalAlpha = 1; }
      for (const u of uap) { c.fillStyle = rad(c, u.x, u.y, u.r, `rgba(255,255,255,${u.u * 0.75})`, 'rgba(255,255,255,0)'); c.beginPath(); c.arc(u.x, u.y, u.r, 0, 7); c.fill(); }
      // Kaca pembesar: yang terlihat di dalamnya partikel
      const x = 474, y = 156, r = 114; c.strokeStyle = 'rgba(18,50,59,.35)'; c.lineWidth = 2; c.setLineDash([5, 6]); c.beginPath(); c.moveTo(292, 190); c.lineTo(x - 88, y - 74); c.moveTo(292, 206); c.lineTo(x - 84, y + 78); c.stroke(); c.setLineDash([]);
      c.save(); c.translate(x, y); c.rotate(0.75); kotak(c, r + 4, -11, 66, 22, 9); c.fillStyle = pola(c, kayu('gagang', [120, 66, 34])); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 10; c.fill(); c.restore();
      c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = rad(c, x - 30, y - 40, r * 1.5, '#F4FCFF', '#A9DAE8'); c.fill(); c.clip(); XY.forEach(([a, b]) => { elips(c, x + a + 3, y + b + 12, 11, 4, 'rgba(0,50,70,.16)'); bulat(c, x + a, y + b, 13, '#C9F6FF', '#1E93A8', '#07404E'); }); c.fillStyle = 'rgba(255,255,255,.24)'; c.beginPath(); c.ellipse(x - 34, y - 64, 62, 26, -0.5, 0, 7); c.fill(); c.restore();
      c.beginPath(); c.arc(x, y, r + 4, 0, 7); c.strokeStyle = lin(c, x - r, y - r, x + r, y + r, '#FFF3C4', '#C48D1C', '#FFE79A', '#8A5D06'); c.lineWidth = 12; c.stroke(); A.teks(x, y + r + 34, 'Partikel air', { u: 17, w: '#fff' });
    };
    const K = kanvas($('[data-g1]', p), { w: W, h: H, langkah, lukis });
    const gbr = () => { const [a, b] = NAMA[wujud(N.t)]; K.label(`${a}, suhu ${N.t} derajat`); K.minta(); $('.bacaan', p).innerHTML = `${String(N.t).replace('-', '−')} °C: ${a}<small>${b}</small>`; };
    pasangGeser(p, N, gbr); gbr();
    return { bersih: () => K.bersih(), tugas: [
      { teks: 'Bekukan airnya menjadi es.', cek: () => (wujud(N.t) === 'padat' ? { kata: 'Mencair dan membeku terjadi di suhu yang sama, 0 °C.' } : 'Turunkan suhunya sampai 0 °C atau kurang.') },
      { teks: 'Cairkan esnya. Suhunya jangan lebih dari 50 °C.', cek: () => (wujud(N.t) === 'cair' && N.t <= 50 ? true : 'Atur suhunya di atas 0 °C dan tidak lebih dari 50 °C.') },
      { teks: 'Buat partikelnya bergerak paling bebas.', cek: () => (wujud(N.t) === 'gas' ? { kata: 'Dalam wujud gas, partikel memenuhi seluruh ruang.' } : 'Panaskan sampai airnya mendidih.') },
      { teks: 'Pagi hari ada titik air di luar gelas dingin. Uap air di udara mengalami …', opsi: ['pengembunan', 'penguapan', 'pembekuan'], benar: 0, jelas: 'Uap air menyentuh gelas yang dingin, lalu berubah menjadi cair.' },
      { teks: 'Wujud mana yang bentuknya tetap walau wadahnya diganti?', opsi: ['Padat', 'Cair', 'Gas'], benar: 0, jelas: 'Zat cair mengikuti bentuk wadah, gas memenuhi seluruh wadah.' }] };
  },
};
