// Mesin lab galeri IPS: satu benda tampil besar di tengah, atau semuanya berjajar untuk dicari. Asal daerahnya menyala di papan peta.
// Nama, kalimat, dan provinsi tiap benda ada di js/lab/nusantara.js.
import * as IDN from '../peta/indonesia.js';
import { luas, pembaca, tengah } from '../peta/topo.js';
import { NUSANTARA } from '../lab/nusantara.js';
import { T, V, bahan, benda, bunyi, jepit, kapsul, kayu, kelas3, kotak, tabung } from './kelas.js';
import { derau, kertas, titikan } from './panggung.js';
import { tekstur } from './tekstur.js';
import { pendar } from './ruang.js';

export const urut = (n) => Array.from({ length: n }, (_, i) => i);
const D = derau(41), RING = [22, 15];
/** Bola ringan yang boleh digepengkan: bl(jari-jari, bahan, x, y, z, [sx, sy, sz]). */
// Bahan polos dijadikan satu bahan bersama; warnanya pindah ke titik-titik bentuk, jadi kartu grafis cukup menggambar sekali.
const POLOS = {}, polos = (m) => { if (m.map || m.bumpMap || m.normalMap || m.transparent || m.userData.tetap || (m.emissive && m.emissive.getHex())) return null; const k = `${m.side}${m.metalness > 0.3 ? 'l' : m.roughness < 0.3 ? 'k' : 'p'}`; return POLOS[k] ||= bahan('#ffffff', { side: m.side, vertexColors: true, ...(k.endsWith('l') ? { metalness: 0.75, roughness: 0.3 } : k.endsWith('k') ? { roughness: 0.15, clearcoat: 1 } : { roughness: 0.75 }) }); };
/** Menyatukan grup menjadi satu bentuk per bahan. Semua warna polos masuk ke bahan bersama. */
export const satukan = (g) => {
  const M = new Map(), v = V(), m3 = new g.normalMatrix.constructor(); let A = null; g.updateMatrixWorld(true);
  g.traverse((o) => { if (!o.isMesh) return; const w = polos(o.material), m = w || o.material, a = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, d = M.get(m) || M.set(m, { p: [], n: [], u: [], c: [] }).get(m), P = a.attributes.position, N = a.attributes.normal, U = a.attributes.uv, C = a.attributes.color, q = o.material.color; A = P.constructor; m3.getNormalMatrix(o.matrixWorld); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); d.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(m3).normalize(); d.n.push(v.x, v.y, v.z); d.u.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0); if (w) d.c.push(...(C ? [C.getX(i), C.getY(i), C.getZ(i)] : [q.r, q.g, q.b])); } });
  const h = new T.Group(); for (const [m, d] of M) { const b = new T.BufferGeometry(); for (const [n, x, k] of [['position', d.p, 3], ['normal', d.n, 3], ...(d.c.length ? [['color', d.c, 3]] : [['uv', d.u, 2]])]) b.setAttribute(n, new A(new Float32Array(x), k)); h.add(benda(b, m)); } return h;
};
/** Bahan berpermukaan kasar (rumput, tanah, batu) yang tidak ikut dilebur ke bahan polos. */
export const kasar = (w, skala = 2.2, timbul = 0.6, belang = 0.3, jenis = 'bintik') => { const m = tekstur(bahan(w, { roughness: 1 }), jenis, { skala, timbul, belang }); m.userData.tetap = true; return m; };
export const bl = (r, m, x = 0, y = 0, z = 0, s = null) => { const o = benda(new T.SphereGeometry(r, ...(r < 0.06 ? [12, 8] : RING)), m, x, y, z); if (s) o.scale.set(...s); return o; };
export const balok = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.02) => { const o = kotak(w, h, d, m, r); o.position.set(x, y, z); return o; };
export const tb = (a, b, h, m, x = 0, y = 0, z = 0, n = 20) => { const o = tabung(a, b, h, m, n); o.position.set(x, y, z); return o; };
export const kerucut = (r, h, m, x = 0, y = 0, z = 0, n = 20) => benda(new T.ConeGeometry(r, h, n), m, x, y, z);
/** Bentuk putar dari titik [jari-jari, tinggi]. */
export const putar = (P, m, n = 28) => benda(new T.LatheGeometry(P.map((p) => new T.Vector2(...p)), n), m);
export const dua = (w, o = {}) => bahan(w, { side: T.DoubleSide, ...o });
/** Anyaman atap: ijuk, jerami, atau sirap. */
export const atap = (a = [58, 42, 32], b = [112, 86, 62], ulang = [3, 1]) => dua('#fff', { roughness: 0.95, map: kertas(256, 256, titikan(256, 256, (u, v) => { const n = D(u * 60, v * 5, 3), l = (v * 7) % 1 < 0.12 ? 0.7 : 1; return [0, 1, 2].map((i) => (a[i] + (b[i] - a[i]) * n) * l); }), { ulang }) });
export const batu = (a = [104, 98, 90], b = [168, 160, 146], ulang = [2, 2]) => bahan('#fff', { roughness: 0.95, map: kertas(256, 256, titikan(256, 256, (u, v) => { const n = D(u * 9, v * 9, 4), y = (v * 8) % 1, x = (u * 5 + (Math.floor(v * 8) % 2) * 0.5) % 1, l = y < 0.07 || x < 0.04 ? 0.68 : 1; return [0, 1, 2].map((i) => (a[i] + (b[i] - a[i]) * n) * l); }), { ulang }) });
/** Ragam hias yang dilukis berulang. f(c, l) melukis satu ubin berukuran l. */
export const ragam = (f, ulang = [3, 1], o = {}) => dua('#fff', { roughness: 0.7, map: kertas(128, 128, (c) => f(c, 128), { ulang }), ...o });
export const ukir = (dasar, A, B) => (c, l) => { c.fillStyle = dasar; c.fillRect(0, 0, l, l); c.lineWidth = 7; for (const [x, y, r, w] of [[l * 0.25, l * 0.3, 19, A], [l * 0.75, l * 0.3, 19, B], [l * 0.5, l * 0.72, 22, A]]) { c.strokeStyle = w; c.beginPath(); for (let i = 0; i < 34; i++) { const a = i * 0.32, q = r * (1 - i / 40); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.stroke(); } c.fillStyle = B; c.fillRect(0, 0, l, 6); c.fillRect(0, l - 6, l, 6); };

/** Atap pelana yang melengkung naik di kedua ujungnya. p panjang, l setengah lebar, t tinggi, naik lengkung bubungan, ujung tonjolan bubungan. */
export function pelana({ p, l, t, naik = 0, tepi = 0, ujung = 0, pangkat = 2.2, m, mu = m }) {
  const g = new T.Group(), q = new T.PlaneGeometry(1, 1, 28, 14), a = q.attributes.position, titik = (u, v) => { const s = Math.abs(u), w = Math.abs(v), k = s ** pangkat; return [u * (p / 2 + ujung * (1 - w)), t * (1 - w ** 0.82) + naik * k * (1 - w) + tepi * k * w, v * l * (1 - 0.18 * k)]; };
  for (let i = 0; i < a.count; i++) a.setXYZ(i, ...titik(a.getX(i) * 2, a.getY(i) * 2)); q.computeVertexNormals(); g.add(benda(q, m));
  for (const s of [-1, 1]) { const b = new T.PlaneGeometry(1, 1, 14, 1), c = b.attributes.position, u = s * 0.8, d = titik(u, 1)[1]; for (let i = 0; i < 15; i++) { const [x, y, z] = titik(u, (i / 14) * 2 - 1); c.setXYZ(i, x, y - 0.01, z); c.setXYZ(i + 15, x - s * ujung * 0.35, d, z); } b.computeVertexNormals(); g.add(benda(b, mu)); }
  return g;
}

/** Boneka anak atau tokoh bergaya mainan. Bukan potret siapa pun. Tingginya 1,72 satuan, menghadap +z. */
export function orang({ kulit = '#C68A5C', rambut = '#1F1511', baju = '#F4F1E8', bawah = '#35507A', lengan = 1, sarung = null, panjang = false, kumis = false, mata = true } = {}) {
  const mk = bahan(new T.Color(kulit).lerp(new T.Color('#FFD3A6'), 0.3), { roughness: 0.7 }), mb = baju === true ? mk : typeof baju === 'string' ? bahan(baju, { roughness: 0.8 }) : baju, mw = typeof bawah === 'string' ? bahan(bawah, { roughness: 0.8 }) : bawah, mr = bahan(rambut, { roughness: 0.55 }), mh = bahan('#140A06', { roughness: 0.1, clearcoat: 1 }), G = new T.Group();
  const bd = new T.Group(), kp = new T.Group(), kk = [-1, 1].map((s) => { const g = new T.Group(); g.position.set(s * 0.1, 0.5, 0); g.add(benda(kapsul(0.082, 0.3), sarung ? mk : mw, 0, -0.22, 0), bl(0.085, sarung ? mk : bahan('#4A3020'), 0, -0.44, 0.04, [1, 0.6, 1.5])); return satukan(g); }); kk.forEach((k, i) => { k.position.set(0, 0, 0); k.userData.s = i ? 1 : -1; });
  const ts = putar([[0.001, 0.46], [0.19, 0.47], [0.2, 0.6], [0.205, 0.85], [0.185, 0.98], [0.12, 1.07], [0.001, 1.1]], mb, 24); ts.scale.z = 0.82; bd.add(ts); if (sarung) { const s = putar([[0.235, 0.09], [0.23, 0.3], [0.215, 0.5], [0.2, 0.62]], sarung, 24); s.scale.z = 0.86; bd.add(s); }
  const tg = [-1, 1].map((s) => { const g = new T.Group(); g.position.set(s * 0.21, 0.97, 0); const h = 0.3; if (lengan < 1) g.add(benda(kapsul(0.056, h), mk, 0, -0.17, 0)); if (lengan > 0) g.add(tb(0.072, 0.08, 0.36 * lengan, mb, 0, -0.02 - 0.17 * lengan, 0, 14), bl(0.075, mb)); g.add(bl(0.066, mk, 0, -0.38, 0)); const q = satukan(g.clone()); q.children.forEach((o) => o.position.set(-g.position.x, -g.position.y, 0)); const r = new T.Group(); r.position.copy(g.position); r.add(...q.children); r.rotation.z = s * 0.22; r.userData.s = s; return r; });
  kp.position.y = 1.36; kp.add(bl(0.3, mk, 0, 0, 0, [1, 0.98, 0.94]), bl(0.055, mk, -0.295, -0.03, 0), bl(0.055, mk, 0.295, -0.03, 0), bl(0.03, mk, 0, -0.045, 0.285));
  const rb = benda(new T.SphereGeometry(0.318, 26, 16, 0, Math.PI * 2, 0, Math.PI * 0.54), mr); rb.rotation.x = -0.62; rb.position.y = 0.01; kp.add(rb); if (panjang) kp.add(bl(0.27, mr, 0, -0.17, -0.13, [1.05, 1.15, 0.75]));
  if (mata) for (const s of [-1, 1]) { const al = benda(new T.TorusGeometry(0.045, 0.009, 6, 12, Math.PI * 0.7), mr, s * 0.11, 0.075, 0.268); al.rotation.z = Math.PI * 0.15; kp.add(bl(0.04, mh, s * 0.11, 0.0, 0.265, [0.85, 1.2, 0.5]), bl(0.013, new T.MeshBasicMaterial({ color: '#fff' }), s * 0.11 - 0.011, 0.019, 0.288), al, bl(0.045, bahan('#E8806A', { roughness: 0.9 }), s * 0.185, -0.085, 0.225, [1, 0.6, 0.35])); }
  const sn = benda(new T.TorusGeometry(0.05, 0.011, 8, 14, Math.PI * 0.9), bahan('#8C2F22'), 0, -0.1, 0.268); sn.rotation.z = Math.PI * 1.05; kp.add(sn); if (kumis) { const k = bl(0.05, mr, 0, -0.078, 0.276, [1.5, 0.35, 0.5]); kp.add(k); }
  const kepala = satukan(kp); kepala.children.forEach((o) => o.position.set(0, -1.36, 0)); kepala.position.y = 1.36; const badan = satukan(bd); G.add(...kk, badan, ...tg, kepala);
  const rapat = () => { for (const q of [kepala, badan, ...tg]) { const isi = q.children.slice(), w = new T.Group(); isi.forEach((o) => { q.remove(o); w.add(o); }); q.add(...satukan(w).children.slice()); } return G; };
  return Object.assign(G, { rapat, kepala, badan, tangan: tg, kaki: kk, fase: Math.random() * 6, sikap: 'diam', gerak(t) {
    const f = t * 1 + G.fase, j = G.sikap === 'jalan', h = G.sikap === 'hormat', s = G.sikap === 'sorak'; kepala.rotation.z = Math.sin(f * 1.3) * 0.04; if (G.sikap === 'bebas') return;
    kk.forEach((k, i) => { k.rotation.x = j ? Math.sin(t * 9 + i * Math.PI) * 0.28 : 0; }); tg.forEach((a, i) => { a.rotation.x = j ? -Math.sin(t * 9 + i * Math.PI) * 0.5 : h && i === 0 ? -2.35 : s ? -2.7 + Math.sin(t * 9 + i) * 0.2 : Math.sin(f * 1.6) * 0.05; a.rotation.z = h && i === 0 ? -0.55 : a.userData.s * 0.22; });
  } });
}
/** Bendera merah putih yang berkibar. */
export const bendera = (l = 0.8, t = 0.52) => { const q = new T.PlaneGeometry(l, t, 14, 4).translate(l / 2, 0, 0), a = q.attributes.position.array.slice(), o = benda(q, dua('#fff', { roughness: 0.8, map: kertas(8, 64, (c) => { c.fillStyle = '#E0231C'; c.fillRect(0, 0, 8, 32); c.fillStyle = '#fff'; c.fillRect(0, 32, 8, 32); }) })); o.kibar = (w) => { const P = q.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, Math.sin(a[i * 3] * 7 - w * 5) * 0.07 * (a[i * 3] / l)); P.needsUpdate = true; q.computeVertexNormals(); }; return o; };
/** Api kecil dari beberapa lidah bening. */
export const api = (u = 1) => { const g = new T.Group(), L = [['#FF6A1A', 0.17, 0.5], ['#FFA726', 0.12, 0.38], ['#FFE36E', 0.07, 0.24]].map(([w, r, h], i) => { const o = new T.Mesh(new T.ConeGeometry(r, h, 14).translate(0, h / 2, 0), new T.MeshBasicMaterial({ color: w, transparent: true, opacity: 0.82 - i * 0.05, toneMapped: false })); o.position.z = i * 0.02; g.add(o); return o; }), s = pendar('#FF9A3C', 1.5); s.position.y = 0.25; g.add(s); g.scale.setScalar(u); g.nyala = (t) => { L.forEach((o, i) => { o.scale.set(1 + Math.sin(t * 9 + i) * 0.12, 1 + Math.sin(t * 13 + i * 2) * 0.2, 1); o.rotation.z = Math.sin(t * 7 + i) * 0.1; }); s.scale.setScalar(1.5 + Math.sin(t * 15) * 0.12); }; return g; };

/** Papan peta Indonesia. sorot([provinsi]) menyalakan asal benda dan menancapkan pin. */
function papanPeta(A) {
  const L = 4.5, H = 1.9, G = new T.Group(), K = document.createElement('canvas'), c = K.getContext('2d'), baca = pembaca(IDN), B0 = 94, B1 = 142, S = 1024 / (B1 - B0), LT = 7.4; K.width = 1024; K.height = Math.round(1024 * H / L);
  const W = IDN.PROVINSI.map((q) => { const P = baca(q.a); return { n: q.n, R: P.filter((p) => luas(p[0]) > 0.004).map((p) => p[0]), t: tengah(P) }; }), tx = new T.CanvasTexture(K); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4;
  const lukis = (N) => { c.fillStyle = '#2E97C4'; c.fillRect(0, 0, K.width, K.height); c.lineJoin = 'round'; for (const ada of [false, true]) for (const w of W) { if (N.includes(w.n) !== ada) continue; c.fillStyle = ada ? '#FFC62E' : '#8FCB77'; c.strokeStyle = ada ? '#B04A12' : '#F3F8E6'; c.lineWidth = ada ? 4 : 1.2; for (const R of w.R) { c.beginPath(); R.forEach(([x, y]) => c.lineTo((x - B0) * S, (LT - y) * S)); c.closePath(); c.fill(); c.stroke(); } } tx.needsUpdate = true; };
  const mk = kayu(true), m = new T.Mesh(new T.PlaneGeometry(L, H), new T.MeshBasicMaterial({ map: tx, toneMapped: false })); m.position.z = 0.056; G.add(balok(L + 0.2, H + 0.2, 0.1, mk, 0, 0, 0, 0.04), m); G.children[0].castShadow = false;
  const pin = new T.Group(), mp = bahan('#E0231C', { roughness: 0.25, clearcoat: 1 }), kn = benda(new T.ConeGeometry(0.1, 0.26, 18).rotateX(Math.PI), mp, 0, 0.13, 0.05); pin.add(kn, bl(0.13, mp, 0, 0.3, 0.05), bl(0.055, '#fff', 0, 0.3, 0.155)); G.add(pin);
  let kini = ''; A.S.add(G); G.visible = false; let px = 0, py = 0;
  return { G, sorot(N) { G.visible = Boolean(N?.length); if (!G.visible || kini === N.join()) return; kini = N.join(); lukis(N); const [x, y] = W.find((w) => w.n === N[0]).t; px = (x - B0) * S / 1024 * L - L / 2; py = H / 2 - (LT - y) * S / 1024 * L; }, langkah(t) { if (!G.visible) return; pin.position.set(px, py + Math.abs(Math.sin(t * 3)) * 0.1, 0.08); const tegak = A.W.C.aspect < 0.9; if (tegak) { G.position.set(0, 4.55, -1.9); G.rotation.set(0.1, 0, 0); G.scale.setScalar(0.94); } else { G.position.set(2.72, 2.72, -2.3); G.rotation.set(0, -0.3, 0); G.scale.setScalar(0.66); } } };
}

/**
 * Membuat adegan galeri. M: { id: (A) => ({ g, s, lihat: [y, r, ph?, th?], jajar, kc: [x, z, putar], awal(), akhir(), jalan(n, s), langkah(dt, t), ...khusus }) }.
 * g benda di tengah, s skalanya saat tampil besar, jajar skalanya saat berjajar.
 */
export const galeri = (idLab, M, O = {}) => (A) => {
  const DT = NUSANTARA[idLab], ID = Object.keys(DT), ptl = O.tanpaPeta ? null : papanPeta(A), kc = A.kancil(0.85, 0, 0, 0), I = {}; let kini = null, n = 0, pilih = null, kata = '', jj = 2.9, dd = 2.8;
  for (const k of ID) { const o = M[k](A, kc), w = new T.Group(); w.add(o.g); if (idLab !== 'busana') { const B = []; o.g.traverse((q) => { if (q.rapat) B.push(q); }); B.forEach((q) => q.rapat()); } w.userData.kunci = k; A.S.add(w); I[k] = { s: 1, jajar: 0.62, kc: [-1.9, 1.3, 0.35], lihat: [1.35, 8.4], ...o, w }; }
  /** Kancil hanya tampil di tempat yang ia naiki atau kerjakan (ikut: true). */
  const taruhKancil = (x, z, r, y = 0) => { A.W.S.add(kc); kc.visible = Boolean(kini && I[kini].ikut); kc.position.set(x, y, z); kc.rotation.set(0, r, 0); kc.sikap = 'diam'; }, ukuran = (u) => kc.scale.setScalar(u);
  const besar = (k, baru = true) => { kini = k; n = 0; for (const q of ID) { I[q].w.visible = q === k; if (q !== k) I[q].tinggal?.(); } const o = I[k], tegak = A.W.C.aspect < 0.9; o.w.position.set(0, O.y || 0, 0); o.w.rotation.y = 0; o.awal?.(); ptl?.sorot(DT[k][2]); O.saat?.(k); A.kamera({ pusat: V(0, o.lihat[0] + (tegak ? 0.75 : 0.1), 0), r: o.lihat[1] * (tegak ? 0.66 : 1.2), ph: o.lihat[2] ?? 1.3, th: o.lihat[3] ?? 0.05 }); ukuran(o.ku || 0.85); { const [x, z, r] = o.kc; if (tegak && Math.abs(x) > 2) taruhKancil(Math.sign(x) * 1.5, z + 1.1, r * 0.6); else taruhKancil(x, z, r); } if (baru) A.muncul(o.w, 0, o.s); else o.w.scale.setScalar(o.s); };
  const jajar = () => { kini = null; n = 0; const tegak = A.W.C.aspect < 0.9, kol = tegak ? 2 : 3, bar = Math.ceil(ID.length / kol); jj = tegak ? 2.75 : 3; dd = tegak ? 3.1 : 2.9; (O.deret || ID).forEach((k, i) => { const o = I[k], b = Math.floor(i / kol); o.awal?.(); o.akhir?.(); o.tinggal?.(); o.w.visible = true; o.w.scale.setScalar(o.jajar); o.w.position.set((i % kol - (kol - 1) / 2) * jj, O.y || 0, (b - (bar - 1) / 2) * dd - (tegak ? 0.5 : 0.4)); }); ptl?.sorot(null); O.saat?.(null); A.kamera(tegak ? { pusat: V(0, 0.2, 0), r: 8, ph: 0.82, th: 0 } : { pusat: V(0, 0.55, 0), r: 10 * 1.2, ph: 0.98, th: 0 }); ukuran(0.85); taruhKancil(tegak ? 0 : -4.7, tegak ? 4.3 : 1.2, tegak ? 0 : 0.5); };
  const tampak = (s) => (DT[s.k] ? s.k : null);
  return { ketuk: ID.map((k) => I[k].w), diketuk: (k, s) => { if (s?.coba && s.k === 'cari') A.tekan(k); else if (s?.bebas && !kini) A.tekan(k); else I[kini]?.diketuk?.(k); },
    saat: (s) => { pilih = null; kata = ''; const k = tampak(s), sama = k && k === kini; if (!k) jajar(); else { besar(k, !sama); if (!s.aksi) I[k].akhir?.(); } if (s.coba && I[k]?.mulai) I[k].mulai(s); },
    jalan: async (s) => { const o = I[s.k]; await o.jalan(n++, s, kc); }, tuntas: () => {},
    tombol: (s) => (I[s.k]?.tombol ? I[s.k].tombol(s) : s.bebas && kini ? [['semua', 'Lihat semua']] : ID.map((k) => [k, DT[k][0], true])),
    tekan: async (k, s) => { const o = I[s.k]; if (o?.tekan) return o.tekan(k, s); pilih = k; kata = ''; if (k === 'semua') { A.tandai([]); jajar(); return; } const w = I[k].w; if (s.bebas) { kata = DT[k][1]; besar(k); I[k].akhir?.(); A.tandai([[V(0, I[k].puncak ?? I[k].lihat[0] * 2.1, 0), DT[k][0]]]); await A.jeda(0.4); return; } A.tandai([[w.position.clone().add(V(0, (I[k].puncak ?? 2.6) * I[k].jajar, 0)), DT[k][0]]]); const y = w.position.y; bunyi.lompat(); await A.main(0.5, (e) => { w.position.y = y + Math.sin(e * Math.PI) * 0.35; }); w.position.y = y; },
    cek: (s) => (I[s.k]?.cek ? I[s.k].cek(s) : s.bebas ? kata || null : pilih === s.coba ? true : DT[pilih]?.[1] ?? null), baca: (s) => I[s.k]?.baca?.(s) ?? '',
    langkah: (dt, t) => { ptl?.langkah(t); for (const k of ID) if (I[k].w.visible) I[k].langkah?.(dt, t, kini === k); O.langkah?.(dt, t, kini); },
    titik: { benda: () => V(0, (kini && I[kini].puncak) || 2.6, 0), ...O.titik } };
};
export const pasangGaleri = (id, label, latar, M, O = {}) => (p) => kelas3(p, { id, label, latar, buat: galeri(id, M, O), kamera: { pusat: V(0, 1.4, 0), sisi: 5, r: 8.6, ph: 1.15, th: 0.05, minR: 4, maksR: 22, minPh: 0.25 } });
export { T, V, bahan, benda, bunyi, jepit, kapsul, kayu, kotak, tabung };
