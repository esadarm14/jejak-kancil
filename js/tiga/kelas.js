// Mesin pelajaran 3D: satu adegan, Kancil yang menerangkan langkah demi langkah, lalu anak mencoba sendiri.
// Materinya di js/lab/materi.js. Tiap lab hanya membangun bendanya dan menggerakkannya.
import { $ } from '../alat.js';
import { bunyi } from '../suara.js';
import { diamSaja } from '../gerak.js';
import { T, GLSL, derau, dunia, halus, jepit, kertas, titikan } from './panggung.js';
import { guru } from './guru.js';
import { tanda } from './ruang.js';
import { MATERI } from '../lab/materi.js';

export { T, jepit, halus, bunyi };
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const bahan = (w, o = {}) => new T.MeshPhysicalMaterial({ color: w, roughness: 0.55, ...o });
/** Satu benda dengan bayangan. */
export const benda = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, typeof m === 'string' ? bahan(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
/** Menyatukan semua bentuk dalam satu grup menjadi satu bentuk per bahan, supaya ringan di HP. */
export const satukan = (g) => {
  const M = new Map(), m3 = new g.normalMatrix.constructor(), v = V(); let Atr = null; g.updateMatrixWorld(true);
  g.traverse((o) => { if (!o.isMesh) return; const a = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, d = M.get(o.material) || M.set(o.material, { p: [], n: [], u: [] }).get(o.material), P = a.attributes.position, N = a.attributes.normal, U = a.attributes.uv; Atr = P.constructor; m3.getNormalMatrix(o.matrixWorld); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); d.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(m3).normalize(); d.n.push(v.x, v.y, v.z); d.u.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0); } });
  const h = new T.Group(); for (const [m, d] of M) { const b = new T.BufferGeometry(); for (const [n, x, k] of [['position', d.p, 3], ['normal', d.n, 3], ['uv', d.u, 2]]) b.setAttribute(n, new Atr(new Float32Array(x), k)); h.add(benda(b, m)); } return h;
};
export const grup = (...a) => { const g = new T.Group(); g.add(...a); return g; };
export const kotak = (w, h, d, m, r = 0.04) => benda(new T.RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m);
export const bola = (r, m, x = 0, y = 0, z = 0) => benda(new T.SphereGeometry(r, 32, 22), m, x, y, z);
export const tabung = (a, b, h, m, n = 32) => benda(new T.CylinderGeometry(a, b, h, n), m);
/** Bentuk kapsul: tabung berujung bulat, h panjang bagian lurusnya. */
export const kapsul = (r, h) => new T.LatheGeometry(Array.from({ length: 18 }, (_, i) => { const a = -Math.PI / 2 + (i / 17) * Math.PI; return new T.Vector2(Math.max(0, Math.cos(a) * r), Math.sin(a) * r + (i < 9 ? -h / 2 : h / 2)); }), 18);
/** Pipa melalui titik-titik [x, y, z]. */
export const pipa = (P, r, m, n = 40) => benda(new T.TubeGeometry(new T.CatmullRomCurve3(P.map((q) => V(...q))), n, r, 10), m);

const D = derau(23);
const kayuPeta = (a, b) => kertas(512, 512, titikan(512, 512, (u, v) => { const w = (v * 4) % 1, n = D(u * 4 + Math.floor(v * 4) * 7, v * 9, 3), g = Math.abs(Math.sin((v * 20 + n * 5) * 3.14)), k = g * 0.45 + D(u * 5, v * 120, 2) * 0.6, s = w < 0.03 ? 0.5 : 1; return [0, 1, 2].map((i) => (a[i] + (b[i] - a[i]) * k) * s); }), { ulang: [1, 1] });
export const kayu = (terang = false) => bahan('#fff', { map: terang ? kayuPeta([176, 122, 68], [226, 176, 112]) : kayuPeta([96, 52, 26], [176, 112, 62]), roughness: 0.6 });

/** Tulisan pada papan kecil yang selalu menghadap kita. */
export function tulisan(isi, { u = 0.5, w = '#12323B', latar = '#fff', tepi = null } = {}) {
  const k = document.createElement('canvas'), c = k.getContext('2d'), s = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false })); s.renderOrder = 12;
  s.tulis = (x) => { x = String(x); if (x === s.isi) return s; s.isi = x; const F = '800 76px Grandstander, sans-serif'; c.font = F; const l = Math.max(116, Math.ceil(c.measureText(x).width) + 52); k.width = l; k.height = 116; c.font = F; if (latar) { c.fillStyle = latar; c.beginPath(); c.roundRect(4, 4, l - 8, 108, 34); c.fill(); if (tepi) { c.lineWidth = 7; c.strokeStyle = tepi; c.stroke(); } } c.fillStyle = w; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(x, l / 2, 63); s.material.map?.dispose(); s.material.map = new T.CanvasTexture(k); s.material.map.colorSpace = T.SRGBColorSpace; s.material.needsUpdate = true; s.scale.set(u * l / 116, u, 1); return s; };
  return s.tulis(isi);
}
/** Lembar bertulisan untuk ditempel di permukaan benda. */
export function label(isi, l, t, { w = '#12323B', latar = '#fff', u = 0.62 } = {}) { const k = 256, m = new T.MeshBasicMaterial({ map: kertas(Math.round(k * l / t), k, (c, a, b) => { if (latar) { c.fillStyle = latar; c.fillRect(0, 0, a, b); } c.fillStyle = w; let z = b * u; do { c.font = `800 ${z}px Grandstander, sans-serif`; z *= 0.94; } while (c.measureText(isi).width > a * 0.9 && z > 10); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(isi, a / 2, b * 0.54); }), transparent: !latar, toneMapped: false }); return new T.Mesh(new T.PlaneGeometry(l, t), m); }

/** Kancil 3D. fase jalan, lompat, dan sorak diatur lewat sikap. */
export function kancil3(u = 1, { warna = '#DB8A46', jambul = '#A85A24', syal = '#D8402B', telinga = 1 } = {}) {
  const C = bahan(warna, { roughness: 0.75 }), M = bahan('#FFF0D6', { roughness: 0.8 }), K = bahan('#4A2614', { roughness: 0.5 }), H = bahan('#190B06', { roughness: 0.08, clearcoat: 1 }), P = new T.MeshBasicMaterial({ color: '#fff' }), R = bahan(syal, { roughness: 0.7 }), G = new T.Group(), b = new T.Group(); G.add(b);
  const bd = bola(0.3, C, 0, 0.52, 0); bd.scale.set(0.95, 1.12, 0.85); const pr = bola(0.22, M, 0, 0.5, 0.1); pr.scale.set(0.9, 1.1, 0.8); b.add(bd, pr);
  const kp = new T.Group(); kp.position.set(0, 0.98, 0.02); b.add(kp); const ka = bola(0.36, C); ka.scale.set(1.05, 0.98, 0.95); const mo = bola(0.2, M, 0, -0.12, 0.22); mo.scale.set(1.15, 0.78, 0.9); kp.add(ka, mo, bola(0.048, H, 0, -0.045, 0.405)); const se = benda(new T.TorusGeometry(0.055, 0.012, 8, 16, Math.PI), K, 0, -0.12, 0.395); se.rotation.z = Math.PI; kp.add(se);
  const jb = benda(new T.ConeGeometry(0.07, 0.17, 14), bahan(jambul, { roughness: 0.8 }), 0, 0.37, 0.1); jb.rotation.x = 0.35; kp.add(jb);
  const mata = []; for (const s of [-1, 1]) {
    const m = new T.Group(); m.position.set(s * 0.155, 0.03, 0.295); const a = bola(0.072, H); a.scale.set(0.85, 1.15, 0.55); m.add(a, new T.Mesh(new T.SphereGeometry(0.024, 12, 8), P)); m.children[1].position.set(-0.018, 0.035, 0.036); kp.add(m); mata.push(m);
    const pi = bola(0.055, bahan('#FF9A8B', { roughness: 0.9 }), s * 0.25, -0.08, 0.235); pi.scale.set(1, 0.65, 0.35); kp.add(pi);
    const kt = new T.Group(); kt.position.set(s * 0.26, 0.24, -0.02); kt.rotation.z = -s * 0.75; const ku = bola(0.15, C, 0, 0.15, 0); ku.scale.set(0.62, 1.35, 0.35); const kd = bola(0.11, bahan('#FFB6A3', { roughness: 0.9 }), 0, 0.15, 0.035); kd.scale.set(0.55, 1.35, 0.25); kt.add(ku, kd); kt.scale.y = telinga; kp.add(kt); kt.userData.s = s; (kp.userData.kuping ||= []).push(kt);
  }
  const sy = benda(new T.TorusGeometry(0.2, 0.062, 12, 28), R, 0, 0.745, 0.01); sy.rotation.x = Math.PI / 2; const uj = benda(new T.ConeGeometry(0.075, 0.22, 4), R, 0.06, 0.64, 0.25); uj.rotation.x = -0.15; b.add(sy, uj);
  const ek = bola(0.09, M, 0, 0.46, -0.27); ek.scale.set(0.8, 1.1, 1); b.add(ek);
  const anggota = (x, y, h, r) => { const g = new T.Group(); g.position.set(x, y, 0.02); const a = benda(kapsul(r, h), C, 0, -h / 2, 0), c = bola(r * 1.18, K, 0, -h - r * 0.35, 0.01); c.scale.y = 0.75; g.add(a, c); b.add(g); return g; };
  const tg = [-1, 1].map((s) => anggota(s * 0.27, 0.66, 0.2, 0.062)), kk = [-1, 1].map((s) => anggota(s * 0.13, 0.28, 0.14, 0.085)); tg.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * 0.35; }); G.scale.setScalar(u);
  return Object.assign(G, { sikap: 'diam', badan: b, tangan: tg, kepala: kp, hidup(t) {
    const j = G.sikap === 'jalan', l = G.sikap === 'lompat', s = G.sikap === 'sorak', f = t * 11; b.position.y = j ? Math.abs(Math.sin(f)) * 0.05 : s ? Math.abs(Math.sin(t * 7)) * 0.16 : 0; bd.scale.y = 1.12 + Math.sin(t * 2.2) * 0.02;
    kk.forEach((a, i) => { a.rotation.x = j ? Math.sin(f + i * Math.PI) * 0.75 : l ? (i ? 0.5 : -0.5) : 0; }); tg.forEach((a, i) => { const k = i ? 1 : -1; a.rotation.x = j ? -Math.sin(f + i * Math.PI) * 0.7 : 0; const z = s || l ? 2.5 + Math.sin(t * 14) * 0.15 : 0.35; a.rotation.z += (k * z - a.rotation.z) * 0.25; });
    kp.rotation.z = Math.sin(t * 1.3) * 0.05; const kd = (t % 3.7) < 0.12 ? 0.1 : 1; mata.forEach((m) => { m.scale.y = kd; }); kp.userData.kuping.forEach((e) => { e.rotation.z = -e.userData.s * (0.75 + Math.max(0, Math.sin(t * 1.7)) ** 20 * 0.35); });
  } });
}
/** Apel sederhana yang mengilap. */
export const apel3 = (r = 0.2, w = '#D3202A') => { const a = bola(r, bahan(w, { roughness: 0.25, clearcoat: 0.7 })); a.scale.y = 0.92; const t = tabung(r * 0.07, r * 0.09, r * 0.5, '#5B3A1C', 8); t.position.y = r; const d = bola(r * 0.3, '#4C9A3A', r * 0.28, r * 1.12, 0); d.scale.set(1, 0.25, 0.5); d.rotation.z = 0.5; return grup(a, t, d); };
export const pohon3 = (r = 1, h = 1.6) => { const g = new T.Group(), a = pipa([[0, 0, 0], [0.06 * r, h * 0.5, 0], [0, h, 0]], 0.16 * r, kayu()); g.add(a); [[0, 0, 0, 1], [-0.75, -0.15, 0.1, 0.72], [0.78, -0.1, 0.05, 0.75], [-0.3, 0.5, -0.1, 0.75], [0.35, 0.48, 0, 0.72], [0.05, 0, 0.45, 0.7]].forEach(([x, y, z, s], i) => { const d = benda(new T.SphereGeometry(s * r * 0.85, 48, 32), bahan(['#3C9A4B', '#2F8541', '#4BAF55'][i % 3], { roughness: 0.9 }), x * r, h + (0.45 + y) * r, z * r), q = d.geometry.attributes.position; for (let k = 0; k < q.count; k++) { const n = 0.86 + D(q.getX(k) * 4 + i * 9 + 20, q.getY(k) * 4 + q.getZ(k) * 3 + 20, 3) * 0.3; q.setXYZ(k, q.getX(k) * n, q.getY(k) * n, q.getZ(k) * n); } d.geometry.computeVertexNormals(); g.add(d); }); return g; };

/** Latar: meja belajar di ruang hangat, atau alam terbuka. */
function pasangLatar(S, jenis) {
  const luar = jenis === 'luar', malam = jenis === 'gelap', lampu = new T.DirectionalLight(luar ? '#FFF1CF' : '#FFE9C4', malam ? 0.7 : 2.5); lampu.position.set(-5, 10, 6.5); lampu.castShadow = true; lampu.shadow.mapSize.set(2048, 2048); Object.assign(lampu.shadow.camera, { left: -9, right: 9, top: 9, bottom: -7, near: 1, far: 30 }); lampu.shadow.normalBias = 0.025; lampu.shadow.radius = 5;
  const langit = new T.HemisphereLight(luar ? '#DDF3FF' : '#FFF7E6', luar ? '#6B9A4A' : '#8A5A30', malam ? 0.15 : 0.45); S.add(lampu, langit); S.environmentIntensity = malam ? 0.15 : 0.42;
  const U = { a: { value: new T.Color(luar ? '#9ADBEA' : malam ? '#071724' : '#0A3442') }, b: { value: new T.Color(luar ? '#2F9BD0' : malam ? '#020910' : '#06222E') }, c: { value: luar ? 1 : 0 } };
  const kubah = new T.Mesh(new T.SphereGeometry(90, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { uA: U.a, uB: U.b, uC: U.c }, vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 v;uniform vec3 uA,uB;uniform float uC;${GLSL}void main(){vec3 c=mix(uA,uB,smoothstep(-.05,.75,v.y));vec2 p=vec2(atan(v.x,-v.z)*2.2,v.y*5.);float n=smoothstep(.52,.78,fbm(p+3.));c=mix(c,vec3(1.),n*uC*.8*smoothstep(-.02,.2,v.y));for(int i=0;i<18;i++){float f=float(i);vec2 q=vec2((h2(vec2(f,1.))-.5)*5.,h2(vec2(f,2.))*3.-.9);float r=.06+.16*h2(vec2(f,3.)),d=length(p-q);c+=mix(vec3(1.,.6,.2),vec3(.25,.75,.7),step(.6,h2(vec2(f,5.))))*.13*(1.-uC)*smoothstep(r,r*.86,d);}gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}` })); S.add(kubah);
  const bukit = []; let alas; if (luar) { alas = benda(new T.PlaneGeometry(140, 140).rotateX(-Math.PI / 2), bahan('#fff', { roughness: 1, map: kertas(512, 512, titikan(512, 512, (u, v, x, y) => { const a = (q) => 1 - Math.abs(2 * q - 1), n = D(a(u) * 5, a(v) * 5, 3), k = 0.72 + D(x * 0.6, y * 0.25, 2) * 0.5; return [(96 + n * 50) * k, (164 + n * 30) * k, 62 * k]; }), { ulang: [22, 22] }) })); alas.castShadow = false; for (let i = 0; i < 9; i++) { const a = -1.25 + i * 0.31, b = bola(5 + (i * 7 % 4), bahan(['#5FA85A', '#4E9950', '#74B765'][i % 3], { roughness: 1 }), Math.sin(a) * 40, -2.5, -Math.cos(a) * 34); b.scale.y = 0.75; b.castShadow = false; S.add(b); bukit.push(b.material); } } else { alas = kotak(24, 0.5, 13, kayu(), 0.12); alas.position.y = -0.25; alas.material.clearcoat = 0.25; alas.castShadow = false; }
  S.add(alas); return { lampu, langit, kubah, alas, bukit, U };
}

/**
 * o: { id, label, latar, kamera, buat(A) }. buat mengembalikan:
 * { saat(s, aktif), jalan(s), tombol(s), tekan(k, s), cek(s), baca(s), langkah(dt, t), titik: {nama: Vector3 | fungsi} }.
 */
export function kelas3(p, o) {
  const M = MATERI[o.id], gerakan = new Set(), karakter = []; let B = null, G = null, kini = null, hidup = true, L = [], terakhir = 0; p.innerHTML = '';
  const k0 = { th: 0.14, ph: 1.15, r: 9, minR: 5, maksR: 20, minPh: 0.5, maksPh: 1.45, batasTh: 1.1, ...o.kamera }; k0.pusat ||= V(0, 1, 0);
  k0.r *= 1.2;
  const W = dunia(p, { label: o.label, fov: 34, paparan: o.latar === 'luar' ? 0.84 : 0.92, lebarAcuan: (k0.sisi || 4) / (0.263 * k0.r), kamera: k0, langkah: (dt, t) => {
    terakhir = t; for (const g of [...gerakan]) { if (!gerakan.has(g)) continue; if (g.tunda > 0 && !diamSaja()) { g.tunda -= dt; continue; } g.t = diamSaja() ? 1 : Math.min(1, g.t + dt / g.lama); g.pada(g.t); if (g.t >= 1) { gerakan.delete(g); g.ya(); } } if (gerakan.size) W.terus();
    karakter.forEach((c) => c.hidup(t)); B?.langkah?.(dt, t); const kotakLabel = []; for (const [n, q] of L) { const a = typeof n === 'string' ? B.titik?.[n] : n; if (a) q.pada(typeof a === 'function' ? a() : a, W.C, true, kotakLabel); }
  } });
  const A = { W, S: W.S, p, T,
    /** Menjalankan pada(k) dari 0 sampai 1. */
    main: (lama, pada, tunda = 0) => new Promise((ya) => { const g = { lama, pada, tunda, t: 0, ya }; gerakan.add(g); W.minta(); }),
    /** Menerbangkan benda ke titik (dalam ruang induknya) dengan lengkungan. */
    terbang: (b, ke, { lama = 0.6, tinggi = 0.8, tunda = 0, skala = null, putar = 0 } = {}) => { b.userData.gerak && gerakan.delete(b.userData.gerak); let a = null, s0 = 1, r0 = 0; return new Promise((ya) => { const g = { lama, tunda, t: 0, ya, pada(k) { if (!a) { a = b.position.clone(); s0 = b.scale.x; r0 = b.rotation.y; } const e = k * k * (3 - 2 * k); b.position.lerpVectors(a, ke, e); b.position.y += 4 * tinggi * k * (1 - k); if (skala !== null) b.scale.setScalar(s0 + (skala - s0) * e); if (putar) b.rotation.y = r0 + putar * e; } }; b.userData.gerak = g; gerakan.add(g); W.minta(); }); },
    /** Muncul dengan sedikit memantul. */
    muncul: (b, tunda = 0, s = 1) => { b.scale.setScalar(0.001); return A.main(0.4, (k) => b.scale.setScalar(Math.max(0.001, s * (1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2))), tunda); },
    hilang: (b) => { const s = b.scale.x; return A.main(0.25, (k) => b.scale.setScalar(Math.max(0.001, s * (1 - k)))).then(() => b.removeFromParent()); },
    jeda: (d) => A.main(d, () => {}), batal: () => gerakan.clear(),
    kancil: (u, x, y, z, rupa) => { const k = kancil3(u, rupa); k.position.set(x, y, z); W.S.add(k); karakter.push(k); return k; }, hidupkan: (c) => karakter.push(c),
    /** Kancil melompat ke titik. */
    lompat: (k, ke, { lama = 0.5, tinggi = 0.8 } = {}) => { k.sikap = 'lompat'; bunyi.lompat(); return A.terbang(k, ke, { lama, tinggi }).then(() => { k.sikap = 'diam'; }); },
    /** Kancil berjalan lurus sambil menghadap arahnya. */
    jalan: (k, ke, laju = 2) => { const d = ke.clone().sub(k.position); k.sikap = 'jalan'; k.rotation.y = Math.atan2(d.x, d.z); return A.terbang(k, ke, { lama: Math.max(0.15, d.length() / laju), tinggi: 0 }).then(() => { k.sikap = 'diam'; }); },
    sorak: (k, d = 1.6) => { k.sikap = 'sorak'; return A.jeda(d).then(() => { k.sikap = 'diam'; }); },
    kamera: (x) => { Object.assign(W.K, x); W.minta(); }, acak: (a) => a[Math.floor(Math.random() * a.length)],
    /** Dipanggil setelah satu aksi selesai dianimasikan. */
    hitung: () => G?.hitung(),
    /** Mengganti label di adegan. D: [[titik atau fungsi, teks], ...]. */
    tandai: (D) => { bersihLabel(); L = D.map(([v, t]) => [v, tanda(p, t)]); W.minta(); }, segar: () => G?.segar(), latar: null, saatIni: () => kini };
  A.latar = pasangLatar(W.S, o.latar || 'meja'); B = o.buat(A);
  W.label(o.label); const ketuk = (e) => { if (!B.ketuk || !kini || !G) return; const h = W.sinar(e, B.ketuk.map((x) => x)); if (!h) return; let q = h.object; while (q && q.userData.kunci === undefined) q = q.parent; if (!q) return; const k = typeof q.userData.kunci === 'function' ? q.userData.kunci(h.point) : q.userData.kunci; if (k !== null) (B.diketuk || A.tekan)(k, kini); };
  let bawah = null; W.tangkap = { gerak: (e, dx, dy) => B.geser?.(dx, dy), turun(e) { bawah = [e.clientX, e.clientY]; }, lewat(e) { if (B.ketuk) W.el.style.cursor = W.sinar(e, B.ketuk) ? 'pointer' : ''; }, naik(e) { if (bawah && Math.hypot(e.clientX - bawah[0], e.clientY - bawah[1]) < 8) ketuk(e); bawah = null; } };
  const bersihLabel = () => { L.forEach(([, q]) => q.buang()); L = []; };
  return { bersih() { hidup = false; gerakan.clear(); bersihLabel(); W.bersih(); }, zum: W.dekat, dunia: W, tamat: M.tamat, adegan: B, siap: () => B.awal?.(),
    tugas: M.topik.map((q) => ({ nama: q.nama, teks: q.nama, guru(el, selesai) {
      // Ketukan cepat diantrekan, jadi tidak ada ketukan anak yang hilang. Antrean lama dibuang saat langkahnya berganti.
      let antre = Promise.resolve(), jml = 0, putaran = 0; const giliran = (f) => { const r = putaran, q = antre.then(() => (hidup && r === putaran ? f() : null)); antre = q.catch((e) => { console.error(e); }); return q.then(() => hidup && r === putaran); }; const K = {
        langkah(s, aktif) { if (!hidup) return; const baru = aktif || kini !== s; kini = s; if (baru || s.tunjuk) { bersihLabel(); L = (s.tunjuk || []).map(([n, t]) => [n, tanda(p, t)]); } if (baru) { putaran++; antre = Promise.resolve(); jml = 0; gerakan.clear(); karakter.forEach((c) => { c.sikap = 'diam'; }); B.saat?.(s); } else B.tuntas?.(s); W.minta(); },
        async jalan(s) { if (jml >= s.perlu) return; jml++; bunyi.petik(); if (await giliran(() => B.jalan(s))) G.hitung(); },
        ulang() {}, tombol: (s) => B.tombol(s), baca: (s) => B.baca?.(s) ?? '', cek: (s) => B.cek(s),
        tekan: (k, s) => giliran(() => B.tekan(k, s)), selesai() { bunyi.selesai(); selesai(); } };
      const g = G = guru(el, q.nama, q.langkah, K); A.tekan = (k) => g.tekan(k); return () => { g.tutup(); if (G === g) G = null; kini = null; bersihLabel(); };
    } })) };
}
