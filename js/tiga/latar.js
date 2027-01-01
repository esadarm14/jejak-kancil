// Latar bersama semua lab: ruang belajar hangat yang sedikit buram, malam yang tenang, atau padang dengan pohon dan bunga.
import { T, GLSL, derau, kertas, titikan } from './panggung.js';

const D = derau(61), acak = (b) => () => { b = (b * 16807) % 2147483647; return b / 2147483647; }, balik = (q) => 1 - Math.abs(2 * q - 1);
const bahan = (w, o = {}) => new T.MeshStandardMaterial({ color: w, roughness: 0.9, ...o });

/** Dinding ruang belajar: jendela, rak buku, tanaman, dan lampu gantung. Dikecilkan lalu dibesarkan lagi supaya buram seperti foto. */
function dinding(malam) {
  const L = 2048, H = 512, k = document.createElement('canvas'); k.width = L; k.height = H; const c = k.getContext('2d'), r = acak(malam ? 77 : 41);
  const g = c.createLinearGradient(0, 0, 0, H), W = malam ? ['#0B1E30', '#12293C', '#0C1B28'] : ['#5E9C9B', '#7DB3AC', '#4B7F80']; g.addColorStop(0, W[0]); g.addColorStop(0.55, W[1]); g.addColorStop(1, W[2]); c.fillStyle = g; c.fillRect(0, 0, L, H);
  const kt = (x, y, w, h, f, s = 6) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, s); c.fill(); };
  const jendela = (x) => { kt(x - 14, 92, 268, 250, malam ? '#2B3B4A' : '#F4E6CC', 14); const q = c.createLinearGradient(0, 100, 0, 330); q.addColorStop(0, malam ? '#1A3A66' : '#DDF4FA'); q.addColorStop(1, malam ? '#2C5378' : '#FFF3CF'); c.fillStyle = q; c.fillRect(x, 106, 240, 222); if (!malam) { c.fillStyle = '#A9D08A'; c.beginPath(); c.arc(x + 60, 350, 86, Math.PI, 0); c.arc(x + 190, 356, 74, Math.PI, 0); c.fill(); } else { c.fillStyle = '#F6EFCF'; c.beginPath(); c.arc(x + 176, 158, 24, 0, 7); c.fill(); } kt(x + 114, 100, 12, 234, malam ? '#2B3B4A' : '#F4E6CC', 2); kt(x, 208, 240, 11, malam ? '#2B3B4A' : '#F4E6CC', 2); for (const s of [-46, 246]) kt(x + s, 74, 42, 292, malam ? '#3A2F4E' : '#F2B45A', 12); };
  const rak = (x) => { const W2 = ['#D9604A', '#F2B441', '#3E7FB5', '#F3E3C4', '#6BA368', '#B46AA0', '#E98B4B']; for (const y of [150, 236, 322]) { kt(x, y, 300, 14, malam ? '#3B2A20' : '#A9703F', 4); let a = x + 12; while (a < x + 270) { const w = 13 + r() * 15, h = 40 + r() * 26; if (r() < 0.14) { a += 22; continue; } c.globalAlpha = malam ? 0.4 : 1; kt(a, y - h, w, h, W2[Math.floor(r() * 7)], 3); c.globalAlpha = 1; a += w + 3; } } };
  const daun = (x, y, s) => { kt(x - 26 * s, y, 52 * s, 48 * s, malam ? '#5A3A2C' : '#D9744A', 8); for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.33; c.save(); c.translate(x, y + 4); c.rotate(a); c.fillStyle = malam ? '#1E4A3C' : ['#3F8F55', '#57A963', '#2F7A4B'][i % 3]; c.beginPath(); c.ellipse(52 * s, 0, 52 * s, 13 * s, 0, 0, 7); c.fill(); c.restore(); } };
  for (const o of [0, 1024]) { jendela(o + 120); rak(o + 510); daun(o + 452, 320, 1); daun(o + 905, 330, 1.25); }
  // Cahaya jendela menyebar di dinding
  for (const x of [240, 1264]) { const q = c.createRadialGradient(x, 210, 30, x, 210, 430); q.addColorStop(0, malam ? 'rgba(90,140,200,.25)' : 'rgba(255,240,200,.55)'); q.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = q; c.fillRect(x - 440, 0, 880, H); }
  const kecil = document.createElement('canvas'); kecil.width = 192; kecil.height = 48; const d = kecil.getContext('2d'); d.imageSmoothingQuality = 'high';
  const t1 = document.createElement('canvas'); t1.width = 640; t1.height = 160; const e = t1.getContext('2d'); e.imageSmoothingQuality = 'high'; e.drawImage(k, 0, 0, 640, 160); d.drawImage(t1, 0, 0, 192, 48);
  // Beberapa salinan bergeser tipis menghapus bekas kotak saat dibesarkan
  const a = document.createElement('canvas'); a.width = 1024; a.height = 256; const f = a.getContext('2d'); f.imageSmoothingQuality = 'high'; f.drawImage(t1, 0, 0, 1024, 256); let n = 1; for (const [x, y] of [[-7, 0], [7, 0], [0, -7], [0, 7], [-5, -5], [5, 5], [5, -5], [-5, 5], [-12, 0], [12, 0], [0, 12], [0, -12]]) { f.globalAlpha = 1 / ++n; f.drawImage(n % 2 ? t1 : kecil, x, y, 1024, 256); f.drawImage(t1, x + (x < 0 ? 1024 : -1024), y, 1024, 256); } f.globalAlpha = 1;
  const p = new T.CanvasTexture(a); p.colorSpace = T.SRGBColorSpace; p.wrapS = T.RepeatWrapping; return p;
}
/** Papan meja: bilah kayu madu dengan serat halus dan nat tipis. */
const MEJA = {};
const papanMeja = (malam) => {
  const k = (MEJA[malam] ||= (() => { const A = malam ? [58, 42, 34] : [134, 84, 50], B = malam ? [84, 62, 48] : [194, 134, 84], W = 384, H = 896, k = document.createElement('canvas'); k.width = W; k.height = H; const c = k.getContext('2d'), G = c.createImageData(W, H), d = G.data; for (let y = 0; y < H; y++) { const v = y / H, b = v * 7, i = Math.floor(b), q = b - i, g = D(i * 5.3, 2.1, 1), h = Math.min(q, 1 - q), nat = h < 0.018 ? 0.66 + h * 18 : 1; for (let x = 0; x < W; x++) { const u = x / W, r = Math.min(1, 0.22 + g * 0.3 + D(u * 3 + i * 11, v * 22, 2) * 0.3 + D(u * 9 + i * 7, v * 210, 1) * 0.22), o = (y * W + x) * 4; for (let j = 0; j < 3; j++) d[o + j] = (A[j] + (B[j] - A[j]) * r) * nat; d[o + 3] = 255; } } c.putImageData(G, 0, 0); return k; })()), p = new T.CanvasTexture(k); p.colorSpace = T.SRGBColorSpace; p.anisotropy = 8; return p;
};

export const geoRimbun = (benih) => { const g = new T.SphereGeometry(1, 18, 12), q = g.attributes.position, v = new T.Vector3(); for (let i = 0; i < q.count; i++) { v.fromBufferAttribute(q, i).normalize(); const n = 0.74 + D(v.x * 2.4 + benih, v.y * 2.4 + v.z * 1.9 + benih, 3) * 0.5; q.setXYZ(i, v.x * n, v.y * n * 0.92, v.z * n); } g.computeVertexNormals(); const W = new Float32Array(q.count * 3); for (let i = 0; i < q.count; i++) { const t = 0.62 + 0.42 * Math.max(0, Math.min(1, (q.getY(i) + 0.9) / 1.7)); W.fill(t, i * 3, i * 3 + 3); } g.setAttribute('color', new T.BufferAttribute(W, 3)); return g; };
/** Banyak benda sejenis dalam satu kali gambar. P: [x, y, z, sx, sy, sz, putar, warna]. */
export const kawanan = (g, m, P) => { const o = new T.InstancedMesh(g, m, P.length), M = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), a = new T.Vector3(), s = new T.Vector3(), w = new T.Color(); P.forEach((p, i) => { M.compose(a.set(p[0], p[1], p[2]), q.setFromEuler(e.set(0, p[6] || 0, 0)), s.set(p[3], p[4], p[5])); o.setMatrixAt(i, M); if (p[7]) o.setColorAt(i, w.set(p[7])); }); o.frustumCulled = false; return o; };
/** Rumpun rumput: beberapa helai lancip melengkung. */
export const geoRumput = () => { const P = [], N = [], r = acak(9); for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = r() * 0.1, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 0.16 + r() * 0.16, l = 0.016, c = Math.cos(a + 1.57) * l, s = Math.sin(a + 1.57) * l, u = 0.05 + r() * 0.07; P.push(x - c, 0, z - s, x + c, 0, z + s, x + Math.cos(a) * u, h, z + Math.sin(a) * u); for (let k = 0; k < 3; k++) N.push(0, 1, 0); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(N), 3)); return g; };

function alam(S, U) {
  const G = new T.Group(), bukit = [], r = acak(23); S.add(G);
  const rumput = kertas(512, 512, titikan(512, 512, (u, v) => { const a = balik(u), b = balik(v), n = D(a * 5, b * 5, 3), h = D(a * 46, b * 46, 2), k = 0.86 + h * 0.24; return [(104 + n * 42) * k, (160 + n * 30) * k, (70 + n * 14) * k]; }), { ulang: [26, 26] });
  const mr = bahan('#fff', { map: rumput, roughness: 1 }); mr.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPd;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPd=(modelMatrix*vec4(position,1.)).xz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vPd;\n${GLSL}`).replace('#include <map_fragment>', '#include <map_fragment>\nfloat nb=fbm(vPd*.16+7.),nk=fbm(vPd*.55+3.);diffuseColor.rgb*=mix(vec3(.78,.9,.74),vec3(1.14,1.08,.92),smoothstep(.25,.75,nb));diffuseColor.rgb*=.93+.14*nk;'); };
  const alas = new T.Mesh(new T.PlaneGeometry(150, 150).rotateX(-Math.PI / 2), mr); alas.receiveShadow = true; S.add(alas);
  // Dua lapis bukit, makin jauh makin pudar
  for (const [n, jari, r0, y, W] of [[11, 31, 6.5, -3.4, ['#6FB062', '#5DA258', '#82BC6B']], [12, 52, 13, -5.5, ['#7FBF8F', '#8AC79A', '#74B488']]]) for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + r() * 0.2, u = r0 * (0.8 + r() * 0.5), b = new T.Mesh(new T.SphereGeometry(1, 24, 10), bahan(W[i % 3], { roughness: 1 })); b.scale.set(u * 1.35, u * 0.72, u); b.position.set(Math.sin(a) * jari, y, -Math.cos(a) * jari); G.add(b); bukit.push(b.material); }
  // Pohon dan semak melingkari tempat belajar, jauh dari benda yang sedang diamati
  const batang = [], tajuk = [], HJ = ['#5FAE58', '#4E9E52', '#79BC5E', '#8CC566'];
  for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283 + r() * 0.12, j = 15 + r() * 12, x = Math.sin(a) * j, z = -Math.cos(a) * j, u = 0.9 + r() * 0.8, h = 1.1 + r() * 0.9, w = HJ[i % 4]; if (i % 3 === 0) { tajuk.push([x, u * 0.3, z, u * 1.1, u * 0.7, u, r() * 6, w]); continue; } batang.push([x, h / 2, z, u * 0.16, h, u * 0.16, 0]); tajuk.push([x, h + u * 0.55, z, u * 1.15, u * 1.1, u * 1.15, r() * 6, w], [x + u * 0.7, h + u * 0.2, z + 0.1, u * 0.7, u * 0.66, u * 0.7, r() * 6, w], [x - u * 0.7, h + u * 0.28, z, u * 0.66, u * 0.62, u * 0.66, r() * 6, w]); }
  G.add(kawanan(new T.CylinderGeometry(0.8, 1.1, 1, 8), bahan('#8A5A34'), batang), kawanan(geoRimbun(4), bahan('#fff', { vertexColors: true }), tajuk));
  const rm = [], bg = [], kl = ['#FFF6E2', '#FFD34F', '#FF9C7A', '#F4A6CF', '#B9A2F2']; for (let i = 0; i < 620; i++) { const a = r() * 6.283, j = 6.6 + r() ** 1.5 * 13, x = Math.sin(a) * j * 1.15, z = -Math.cos(a) * j, u = 0.7 + r() * 0.9; rm.push([x, 0, z, u, u, u, r() * 6, ['#7DB84F', '#69A847', '#93C75A'][i % 3]]); if (i % 7 === 0) for (let k = 0; k < 3; k++) { const p = x + (r() - 0.5) * 0.7, q = z + (r() - 0.5) * 0.6; bg.push([p, 0.13 + r() * 0.1, q, 1, 0.55, 1, r() * 6, kl[(i / 7 | 0) % 5]]); } }
  const gr = kawanan(geoRumput(), bahan('#fff', { side: T.DoubleSide }), rm), gb = kawanan(new T.IcosahedronGeometry(0.06, 1), bahan('#fff', { roughness: 0.7 }), bg); G.add(gr, gb);
  S.fog = new T.Fog(0xffffff, 20, 82); S.fog.color = U.a.value; return { alas, bukit, hiasan: [gr, gb], jauh: G };
}
/** Tanah kebun yang gembur. */
export const tanah = (gelap = false) => bahan('#fff', { roughness: 1, map: kertas(256, 256, titikan(256, 256, (u, v) => { const a = balik(u), b = balik(v), n = D(a * 9, b * 9, 4), h = D(a * 44, b * 44, 2), k = 0.66 + n * 0.28 + h * 0.2; return gelap ? [132 * k, 84 * k, 48 * k] : [186 * k, 134 * k, 86 * k]; }), { ulang: gelap ? [1, 1] : [3, 2.4] }) });
/** Pagar kayu putih sepanjang p, menghadap ke depan. */
export function pagar(p) {
  const g = new T.Group(), n = Math.round(p / 0.42), b = new T.Shape(); b.moveTo(-0.1, 0); b.lineTo(-0.1, 0.62); b.lineTo(0, 0.76); b.lineTo(0.1, 0.62); b.lineTo(0.1, 0); const o = kawanan(new T.ExtrudeGeometry(b, { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }), bahan('#FFF8EA', { roughness: 0.7 }), Array.from({ length: n + 1 }, (_, i) => [-p / 2 + i * p / n, 0, 0, 1, 1 + (i % 3) * 0.03, 1, 0])); o.castShadow = o.receiveShadow = true; g.add(o);
  for (const y of [0.24, 0.5]) { const q = new T.Mesh(new T.RoundedBoxGeometry(p + 0.2, 0.075, 0.04, 2, 0.015), bahan('#F0E2C8', { roughness: 0.75 })); q.position.set(0, y, -0.035); q.castShadow = true; g.add(q); } return g;
}
/** Ruang belajar: dinding buram dan meja bundar. */
export function ruangBelajar(S, malam = false) {
  const t = dinding(malam); t.repeat.set(2, 1); const kubah = new T.Mesh(new T.CylinderGeometry(24, 24, 24, 64, 1, true), new T.MeshBasicMaterial({ map: t, side: T.BackSide, toneMapped: false, color: malam ? '#8FA0B0' : '#D9DEDC' })); kubah.position.y = 4.2;
  const lantai = new T.Mesh(new T.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: malam ? '#08131C' : '#406E6E', toneMapped: false })); lantai.position.y = -7.7; S.add(lantai);
  const atas = bahan('#fff', { map: papanMeja(malam), roughness: 0.48 }), sisi = bahan(malam ? '#3A2A20' : '#9A5F33', { roughness: 0.6 }), alas = new T.Mesh(new T.CylinderGeometry(11.5, 11.2, 0.5, 96), [sisi, atas, sisi]); alas.scale.z = 0.86; alas.position.y = -0.25; alas.receiveShadow = true; S.add(alas); kubah.renderOrder = -5; S.add(kubah); return { kubah, alas };
}

const LANGIT = `varying vec3 v;uniform vec3 uA,uB;uniform float uC;${GLSL}void main(){vec3 c=mix(uA,uB,smoothstep(-.02,.7,v.y));vec2 p=v.xz/(max(v.y,.0)+.22)*1.15;float n=fbm(p+2.),m=fbm(p*2.6+9.),a=smoothstep(.5,.72,n*.75+m*.25)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(.86,.93,.98),vec3(1.),smoothstep(.45,.75,m)),a*uC*.85);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}`;

export function pasangLatar(S, jenis) {
  const luar = jenis === 'luar', malam = jenis === 'gelap', lampu = new T.DirectionalLight(luar ? '#FFF0CC' : '#FFE6BE', malam ? 0.7 : 2.5); lampu.position.set(-5, 10, 6.5); lampu.castShadow = true; lampu.shadow.mapSize.set(2048, 2048); Object.assign(lampu.shadow.camera, { left: -9, right: 9, top: 9, bottom: -7, near: 1, far: 30 }); lampu.shadow.normalBias = 0.025; lampu.shadow.radius = 6;
  const langit = new T.HemisphereLight(luar ? '#DDF3FF' : '#FFF7E6', luar ? '#7FA85A' : '#A8683A', malam ? 0.15 : 0.5); S.environmentIntensity = malam ? 0.15 : 0.45;
  // Cahaya tepi dari belakang memisahkan benda dari latarnya
  const tepi = new T.DirectionalLight(luar ? '#FFF7E0' : '#BFE8EC', malam ? 0.35 : 1.15); tepi.position.set(6, 5, -8); S.add(lampu, langit, tepi);
  const U = { a: { value: new T.Color(luar ? '#CDEBEE' : '#0A3442') }, b: { value: new T.Color(luar ? '#4FAEDD' : '#06222E') }, c: { value: luar ? 1 : 0 } }; let kubah, A = { bukit: [], hiasan: [] };
  if (luar) { kubah = new T.Mesh(new T.SphereGeometry(95, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { uA: U.a, uB: U.b, uC: U.c }, vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: LANGIT })); A = alam(S, U); }
  else { const q = ruangBelajar(S, malam); kubah = q.kubah; A.alas = q.alas; }
  kubah.renderOrder = -5; S.add(kubah);
  return { lampu, langit, tepi, kubah, alas: A.alas, bukit: A.bukit, hiasan: A.hiasan, jauh: A.jauh, U };
}
