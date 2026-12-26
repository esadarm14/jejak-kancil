// Diagram untuk soal. Ukuran digambar proporsional supaya gambar tidak menyesatkan.
import { n } from '../alat.js';
import { BENDA } from '../gambar.js';
const T = '#12323B', L = '#0A7C8C', K = '#FFC62E', B = '#DDF5F1', C = '#D8402B';
const svg = (w, h, isi, label, kelas = '') => `<svg class="diagram ${kelas}" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${label}">${isi}</svg>`;
const teks = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.u || 15}" font-weight="700" fill="${o.w || T}" text-anchor="${o.a || 'middle'}" ${o.r ? `transform="rotate(${o.r} ${x} ${y})"` : ''} ${o.halo ? 'stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"' : ''}>${t}</text>`;

export function gbrPecahan(a, b, jenis = 'kue', warna = K) {
  if (jenis === 'batang') { const W = 240 / b; return svg(248, 52, Array.from({ length: b }, (_, i) => `<rect x="${4 + i * W}" y="4" width="${W}" height="44" fill="${i < a ? warna : '#fff'}" stroke="${T}" stroke-width="2.5"/>`).join(''), `batang dibagi ${b}, ${a} diwarnai`); }
  const p = (i) => { const s = (i / b) * 2 * Math.PI - Math.PI / 2; return [70 + 62 * Math.cos(s), 70 + 62 * Math.sin(s)].map((v) => v.toFixed(2)); };
  return svg(140, 140, Array.from({ length: b }, (_, i) => { const [x1, y1] = p(i), [x2, y2] = p(i + 1); return `<path d="M70 70L${x1} ${y1}A62 62 0 ${b === 1 ? 1 : 0} 1 ${x2} ${y2}z" fill="${i < a ? warna : '#fff'}" stroke="${T}" stroke-width="2.5" stroke-linejoin="round"/>`; }).join(''), `kue dibagi ${b}, ${a} diwarnai`);
}
export function gbrJam(j, m) {
  const arah = (d, r) => { const s = (d - 90) * Math.PI / 180; return [80 + r * Math.cos(s), 80 + r * Math.sin(s)].map((v) => v.toFixed(1)); };
  const angka = Array.from({ length: 12 }, (_, i) => { const [x, y] = arah((i + 1) * 30, 56); return teks(x, +y + 5, i + 1, { u: 14 }); }).join('');
  const garis = Array.from({ length: 60 }, (_, i) => { const [x1, y1] = arah(i * 6, 72), [x2, y2] = arah(i * 6, i % 5 ? 69 : 66); return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${T}" stroke-width="${i % 5 ? 1 : 2.4}"/>`; }).join('');
  const [hx, hy] = arah((j % 12) * 30 + m / 2, 34), [mx, my] = arah(m * 6, 54);
  return svg(160, 160, `<circle cx="80" cy="80" r="76" fill="${L}"/><circle cx="80" cy="80" r="70" fill="#fff"/>${garis}${angka}<path d="M80 80L${hx} ${hy}" stroke="${C}" stroke-width="7" stroke-linecap="round"/><path d="M80 80L${mx} ${my}" stroke="${T}" stroke-width="4.500" stroke-linecap="round"/><circle cx="80" cy="80" r="5.500" fill="${T}"/>`, 'jam dinding');
}
export function gbrPersegiPanjang(p, l, s = 'cm') {
  const k = Math.min(200 / p, 120 / l), w = p * k, h = l * k;
  return svg(w + 70, h + 44, `<rect x="6" y="6" width="${w}" height="${h}" fill="${B}" stroke="${T}" stroke-width="3"/><path d="M6 ${h - 6}h12v12" fill="none" stroke="${T}" stroke-width="2"/>${teks(6 + w / 2, h + 28, `${n(p)} ${s}`)}${teks(w + 14, 12 + h / 2, `${n(l)} ${s}`, { a: 'start' })}`, `persegi panjang ${p} kali ${l} ${s}`);
}
/** Segitiga sama kaki. m = panjang sisi miring, atau null bila tidak ditulis di gambar. */
export function gbrSegitiga(a, t, m = null) {
  const k = Math.min(210 / a, 130 / t), w = a * k, h = t * k, cx = 10 + w / 2;
  return svg(w + (m ? 66 : 20), h + 46, `<path d="M10 ${h + 10}H${10 + w}L${cx} 10z" fill="${B}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/><path d="M${cx} 12V${h + 10}" stroke="${C}" stroke-width="2.500" stroke-dasharray="6 5"/><path d="M${cx} ${h}h10v10" fill="none" stroke="${C}" stroke-width="2"/>${teks(cx, h + 32, `${a} cm`)}${teks(cx - 7, h + 1, `${t} cm`, { a: 'end', w: C, u: 14 })}${m ? teks(cx + w / 4 + 14, h / 2 + 6, `${m} cm`, { a: 'start', u: 14 }) : ''}`, `segitiga alas ${a} cm, tinggi ${t} cm${m ? `, sisi miring ${m} cm` : ''}`);
}
export function gbrBalok(p, l, t) {
  const k = 150 / Math.max(p + l * 0.5, t * 1.3 + l * 0.4), w = p * k, h = t * k, dx = l * k * 0.5, dy = l * k * 0.35;
  return svg(w + dx + 70, h + dy + 40, `<g transform="translate(6 6)" stroke="${T}" stroke-width="2.500" stroke-linejoin="round"><path d="M0 ${dy}h${w}v${h}H0z" fill="${B}"/><path d="M0 ${dy}L${dx} 0h${w}L${w} ${dy}z" fill="#fff"/><path d="M${w} ${dy}L${w + dx} 0v${h}L${w} ${dy + h}z" fill="#A9DED8"/></g>${teks(6 + w / 2, h + dy + 28, `${p} cm`)}${teks(12 + w + dx / 2 + 8, h + dy + 2, `${l} cm`, { a: 'start', u: 14 })}${teks(w + dx + 14, 6 + h / 2, `${t} cm`, { a: 'start' })}`, `balok panjang ${p}, lebar ${l}, tinggi ${t} cm`);
}
export function gbrBatang(judul, nama, nilai) {
  const W = 306, maks = Math.max(...nilai) + 2, y = (v) => 150 - (v / maks) * 120, lebar = 250 / nama.length;
  const kisi = Array.from({ length: maks / 2 + 1 }, (_, i) => `<path d="M40 ${y(i * 2)}H294" stroke="#B9D5D8" stroke-width="1"/>${teks(34, y(i * 2) + 5, i * 2, { a: 'end', u: 13.500 })}`).join('');
  return svg(W, 182, `${teks(168, 15, judul, { u: 15 })}${kisi}${nama.map((x, i) => `<rect x="${46 + i * lebar}" y="${y(nilai[i])}" width="${lebar - 12}" height="${150 - y(nilai[i])}" rx="3" fill="${[L, K, C, '#3B4BA8', '#1F8A4C'][i]}"/>${teks(46 + i * lebar + (lebar - 12) / 2, 170, x, { u: 14 })}`).join('')}<path d="M40 24V150H294" stroke="${T}" stroke-width="2" fill="none"/>`, `diagram batang ${judul}: ${nama.map((x, i) => `${x} ${nilai[i]}`).join(', ')}`);
}
export function gbrBentuk(k, w) {
  const I = { lingkaran: '<circle cx="70" cy="60" r="50"/>', segitiga: '<path d="M70 10L126 110H14z" stroke-linejoin="round"/>', persegi: '<rect x="22" y="12" width="96" height="96" rx="2"/>', 'persegi panjang': '<rect x="6" y="28" width="128" height="66" rx="2"/>' };
  return svg(140, 120, `<g fill="${w}">${I[k]}</g>`, 'bangun datar');
}
export function gbrSiku(a, b, c) {
  const k = Math.min(170 / Math.max(a, 1), 130 / b), w = a * k, h = b * k;
  return svg(w + 80, h + 44, `<path d="M40 ${h + 8}H${40 + w}L40 8z" fill="${B}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/><path d="M40 ${h - 6}h14v14" fill="none" stroke="${T}" stroke-width="2"/>${teks(40 + w / 2, h + 30, a)}${teks(28, h / 2 + 14, b, { a: 'end' })}${teks(48 + w / 2 + 8, h / 2, c, { a: 'start', w: C, u: 17 })}`, `segitiga siku-siku dengan sisi ${a}, ${b}, dan ${c}`);
}
export function gbrSudutSegitiga(A, B2) {
  const r = Math.PI / 180, C2 = 180 - A - B2, c = 210, b = (c * Math.sin(B2 * r)) / Math.sin(C2 * r), x = b * Math.cos(A * r), y = b * Math.sin(A * r), s = Math.min(1, 140 / y), x0 = 12 - Math.min(0, x * s);
  // Angka sudut digeser sejauh kemiringan sisinya supaya tidak menabrak garis; x diletakkan di garis bagi sudut puncak.
  const geser = (d) => 21 + Math.max(0, 19 / Math.tan(d * r)), px = Math.cos(B2 * r) - Math.cos(A * r), py = Math.sin(A * r) + Math.sin(B2 * r), pj = Math.hypot(px, py), alas = y * s + 14;
  return svg(Math.max(c, x) * s + x0 + 14, alas + 20, `<path d="M${x0} ${alas}h${c * s}L${x0 + x * s} 14z" fill="${B}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>${teks(x0 + geser(A), alas - 8, `${A}°`, { u: 14 })}${teks(x0 + c * s - geser(B2), alas - 8, `${B2}°`, { u: 14 })}${teks(x0 + x * s + (28 * px) / pj, 19 + (28 * py) / pj, 'x', { w: C, u: 17 })}`, `segitiga dengan sudut ${A} derajat dan ${B2} derajat`);
}
export function gbrPelurus(a) {
  const r = Math.PI / 180, p = (d, j, k = j) => [130 + j * Math.cos(d * r), 110 - k * Math.sin(d * r)].map((v) => v.toFixed(1)), [x, y] = p(a, 95), [bx, by] = p(a, 24), [cx, cy] = p(a, 18), jauh = a < 40 ? 74 : 50, [tx, ty] = p(a / 2, jauh, jauh * 0.74), [ux, uy] = p(90 + a / 2, a > 140 ? 66 : 46, a > 140 ? 50 : 38);
  return svg(260, 136, `<path d="M154 110A24 24 0 0 0 ${bx} ${by}" stroke="${L}" stroke-width="3" fill="none"/><path d="M112 110A18 18 0 0 1 ${cx} ${cy}" stroke="${C}" stroke-width="3" fill="none"/><path d="M12 110H248M130 110L${x} ${y}" stroke="${T}" stroke-width="3.500" stroke-linecap="round"/><circle cx="130" cy="110" r="5" fill="${T}"/>${teks(tx, +ty + 4, `${a}°`, { u: 14 })}${teks(ux, +uy + 5, 'x', { w: C, u: 17 })}`, `dua sudut berpelurus, salah satunya ${a} derajat`);
}
export function gbrKoordinat(titik, garis = true) {
  const s = 17, X = (x) => 120 + x * s, Y = (y) => 120 - y * s; let k = '';
  for (let i = -6; i <= 6; i++) k += `<path d="M${X(i)} ${Y(-6)}V${Y(6)}M${X(-6)} ${Y(i)}H${X(6)}" stroke="#C7DEE0" stroke-width="1"/>`;
  const [[x1, y1], [x2, y2] = [0, 0]] = titik, m = (y2 - y1) / (x2 - x1), ujung = [-6, 6].map((x) => [x, y1 + m * (x - x1)]);
  const kiri = (x) => x > (garis ? 2 : 3) || (!garis && x < 0 && x > -4);
  const potong = ujung.map(([x, y]) => (Math.abs(y) <= 6 ? [x, y] : [x1 + (Math.sign(y) * 6 - y1) / m, Math.sign(y) * 6]));
  return svg(240, 240, `${k}<path d="M${X(-6)} ${Y(0)}H${X(6)}M${X(0)} ${Y(-6)}V${Y(6)}" stroke="${T}" stroke-width="2"/>${garis ? `<path d="M${X(potong[0][0])} ${Y(potong[0][1])}L${X(potong[1][0])} ${Y(potong[1][1])}" stroke="${L}" stroke-width="3.500" stroke-linecap="round"/>` : ''}${titik.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="5.500" fill="${C}"/>${teks(X(x) + (kiri(x) ? -9 : 9), Y(y) + ((garis ? (x > 2) === (m > 0) : y > 0) ? -8 : 18), `(${n(x)}, ${n(y)})`, { a: kiri(x) ? 'end' : 'start', u: 13, halo: true })}`).join('')}`, `${garis ? 'garis melalui ' : 'bidang koordinat dengan '}titik ${titik.map((t) => `(${t})`).join(' dan ')}`);
}
export function gbrTabung(r, t) {
  const h = Math.max(20, (t * 60) / r), a = 40, d = a + h;
  return svg(196, d + 28, `<path d="M20 ${a}V${d}A60 18 0 0 0 140 ${d}V${a}" fill="${B}"/><path d="M104 ${a}V${d + 16}Q136 ${d + 12} 140 ${d}V${a}z" fill="#A9DED8"/><path d="M20 ${a}V${d}A60 18 0 0 0 140 ${d}V${a}" fill="none" stroke="${T}" stroke-width="3"/><ellipse cx="80" cy="${a}" rx="60" ry="18" fill="#fff" stroke="${T}" stroke-width="3"/><path d="M80 ${a}H139" stroke="${C}" stroke-width="3.500"/><circle cx="80" cy="${a}" r="3.500" fill="${C}"/>${teks(112, 15, `${r} cm`, { u: 14, w: C })}${teks(149, a + h / 2 + 8, `${t} cm`, { a: 'start' })}`, `tabung jari-jari ${r} cm, tinggi ${t} cm`);
}
export function gbrSebangun(a, b, k) {
  const s = 74 / Math.max(a * k, b * k), P = (x, y, w, h, t1, t2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${B}" stroke="${T}" stroke-width="3"/>${teks(x + w / 2, y + h + 18, t1, { u: 14 })}${teks(x + w + 6, y + h / 2 + 5, t2, { a: 'start', u: 14 })}`;
  const w1 = Math.max(26, a * s * 1.4), h1 = Math.max(20, b * s * 1.4), w2 = w1 * Math.min(k, 2.4), h2 = h1 * Math.min(k, 2.4);
  return svg(w1 + w2 + 120, h2 + 32, P(6, h2 - h1 + 4, w1, h1, `${a} cm`, `${b} cm`) + P(w1 + 66, 4, w2, h2, `${a * k} cm`, 'x'), `dua persegi panjang sebangun, ${a} kali ${b} dan ${a * k} kali x`);
}
/** Segitiga siku-siku dengan sisi tegak yang dicari (x); bentuknya tetap proporsional terhadap ukuran asli. */
export const gbrSikuX = (a, b, m) => gbrSiku(a, b, m).replace(`>${b}</text>`, `>x</text>`).replace(`${a}, ${b}, dan ${m}`, `${a}, x, dan ${m}`);
/** Benda di dalam, di atas, di bawah, di samping, atau di belakang kotak atau meja. */
export function gbrLetak(b, letak) {
  const B1 = (x, y, u) => `<g transform="translate(${x} ${y}) scale(${u / 64})">${BENDA[b][1]}</g>`;
  const meja = `<path d="M46 92H194V106H46z" fill="#C98B4A"/><path d="M46 100H194V106H46z" fill="#8A5A2B"/><path d="M58 106h12v58H58zM170 106h12v58h-12z" fill="#A46A34"/>`;
  const kotakB = `<path d="M70 78H170V164H70z" fill="#A46A34"/>`, kotakD = `<path d="M62 92H178V166H62z" fill="#D9A05B"/><path d="M62 92H178V104H62z" fill="#C98B4A"/><path d="M112 92h16v26l-8-6-8 6z" fill="#F8DF9B"/>`;
  const lantai = `<path d="M14 166H226" stroke="${T}" stroke-width="3" stroke-linecap="round"/>`;
  const isi = { on: B1(92, 38, 56) + meja, under: meja + B1(94, 114, 52), in: kotakB + B1(88, 44, 64) + kotakD, 'next to': kotakB + kotakD + B1(182, 114, 52), behind: B1(144, 70, 80) + kotakD }[letak];
  return svg(letak === 'next to' ? 246 : 240, 176, lantai + isi, 'letak benda');
}
