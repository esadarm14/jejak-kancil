// Tubuh tembus pandang dengan sepuluh organ pencernaan, dan jalur yang dilewati makanan.
import { T, GLSL, halus, jepit } from './panggung.js';
import { tekstur } from './tekstur.js';
import { jaring, lebur, ruas, tabung, telur } from './jaring.js';

const v3 = (a) => new T.Vector3(...a);
const kurva = (a) => new T.CatmullRomCurve3(a.map(v3), false, 'centripetal');
// Jalur makanan, satu daftar titik untuk tiap bagian.
const J_KERONG = [[0, 2.3, 0.12], [0, 2.02, -0.05], [0, 1.5, -0.12], [0.02, 1.08, -0.1], [0.12, 0.86, -0.04]];
const J_LAMBUNG = [[0.12, 0.86, -0.04], [0.42, 0.78, 0.04], [0.6, 0.48, 0.1], [0.5, 0.14, 0.16], [0.2, 0, 0.18], [-0.1, 0.06, 0.14]];
const HALUS = [[-0.1, 0.06, 0.14], [-0.34, 0.02, 0.05], [-0.42, -0.2, -0.06], [-0.24, -0.36, -0.08]];
for (let r = 0; r < 7; r++) { const y = -0.5 - r * 0.118, d = r % 2 ? 1 : -1; for (let i = 0; i <= 4; i++) { const x = d * (-0.4 + i * 0.2), g = Math.sin(i * 2.1 + r * 1.7); HALUS.push([x * (1 - r * 0.02), y - i * 0.018 + g * 0.045, 0.1 + 0.1 * Math.cos(r * 2.4) + 0.07 * Math.sin(i * 1.9 + r)]); } }
HALUS.push([-0.5, -1.33, 0.06]);
const J_BESAR = [[-0.62, -1.3, 0.04], [-0.68, -1.0, 0.02], [-0.69, -0.6, 0], [-0.64, -0.26, 0.02], [-0.44, -0.2, 0.14], [0, -0.32, 0.26], [0.44, -0.2, 0.14], [0.66, -0.22, 0.02], [0.71, -0.6, 0], [0.68, -1.0, 0.02], [0.58, -1.32, 0.04], [0.34, -1.46, 0.08], [0.12, -1.4, 0.04], [0, -1.52, -0.04]];
const J_REKTUM = [[0, -1.52, -0.04], [0, -1.7, -0.06], [0, -1.92, -0.02], [0, -2.04, 0.02]];

export const ORGAN = {
  mulut: { nama: 'Mulut', sisi: -1, tugas: 'Gigi mengunyah makanan sampai kecil, lidah mengaduknya, dan air liur mulai mencernanya.', lama: 'sekitar 1 menit', letak: [0, 2.36, 0.7] },
  kerongkongan: { nama: 'Kerongkongan', sisi: 1, tugas: 'Ototnya meremas bergantian dari atas ke bawah. Gerak meremas ini namanya gerak peristaltik.', lama: 'sekitar 10 detik', letak: [0, 1.5, 0] },
  hati: { nama: 'Hati', sisi: -1, tugas: 'Membuat empedu untuk memecah lemak dan mengolah sari makanan. Makanan tidak lewat di sini.', letak: [-0.42, 0.86, 0.3] },
  empedu: { nama: 'Kantong empedu', sisi: -1, tugas: 'Menyimpan empedu dari hati, lalu mengalirkannya ke usus halus. Makanan tidak lewat di sini.', letak: [-0.34, 0.44, 0.36] },
  lambung: { nama: 'Lambung', sisi: 1, tugas: 'Mengaduk makanan bersama asam dan enzim sampai menjadi bubur.', lama: '2 sampai 4 jam', letak: [0.56, 0.4, 0.38] },
  pankreas: { nama: 'Pankreas', sisi: -1, tugas: 'Membuat enzim pencernaan dan mengirimnya ke usus halus. Makanan tidak lewat di sini.', letak: [-0.16, 0.1, -0.16] },
  halus: { nama: 'Usus halus', sisi: 1, tugas: 'Dindingnya penuh jonjot. Di sini sari makanan diserap masuk ke darah.', lama: '3 sampai 5 jam', letak: [0.12, -0.86, 0.3] },
  besar: { nama: 'Usus besar', sisi: -1, tugas: 'Menyerap air dari sisa makanan. Bakteri baik juga bekerja di sini.', lama: 'setengah hari atau lebih', letak: [-0.7, -0.7, 0.14] },
  rektum: { nama: 'Rektum', sisi: 1, tugas: 'Menyimpan sisa makanan sebelum dikeluarkan.', letak: [0, -1.72, 0.08] },
  anus: { nama: 'Anus', sisi: -1, tugas: 'Lubang tempat sisa makanan keluar saat buang air besar.', letak: [0, -2.05, 0.06] },
};

/** Jarak ke permukaan tubuh anak; tungkai menghilang ke bawah. */
export function tubuhJarak(x, y, z) {
  const m = Math.abs(x); let d = telur(m, y, z, [0, 2.74, 0], [0.82, 0.84, 0.77]);
  d = lebur(d, telur(m, y, z, [0.36, 2.42, 0.28], [0.36, 0.32, 0.36]), 0.3); d = lebur(d, telur(m, y, z, [0.86, 2.6, -0.06], [0.1, 0.19, 0.13]), 0.07); d = lebur(d, telur(m, y, z, [0, 2.6, 0.78], [0.07, 0.06, 0.07]), 0.08);
  d = lebur(d, ruas(m, y, z, [0, 2.05, -0.05], [0, 1.6, -0.05], 0.27), 0.16);
  let b = telur(m, y, z, [0, 0.95, 0], [0.92, 0.86, 0.54]); b = lebur(b, telur(m, y, z, [0, -0.15, 0.05], [0.88, 1.05, 0.58]), 0.35); b = lebur(b, telur(m, y, z, [0, -1.2, 0], [0.95, 0.72, 0.58]), 0.35); b = lebur(b, ruas(m, y, z, [0, 1.42, -0.02], [0.78, 1.36, -0.02], 0.27), 0.25);
  b = lebur(b, ruas(m, y, z, [0.47, -1.6, 0], [0.5, -3.2, 0.02], 0.44, 0.3), 0.22);
  d = lebur(d, b, 0.22);
  let t = ruas(m, y, z, [0.92, 1.34, -0.02], [1.36, 0.3, 0.04], 0.24, 0.19); t = lebur(t, ruas(m, y, z, [1.36, 0.3, 0.04], [1.56, -0.62, 0.28], 0.185, 0.14), 0.1); t = lebur(t, telur(m, y, z, [1.59, -0.86, 0.34], [0.14, 0.22, 0.17]), 0.12); t = lebur(t, ruas(m, y, z, [1.5, -0.76, 0.42], [1.42, -0.92, 0.5], 0.06), 0.08);
  return lebur(d, t, 0.12);
}
/** Rambut pendek berponi; telinganya terlihat. */
const rambutJarak = (x, y, z) => { const m = Math.abs(x); let d = telur(m, y, z, [0, 2.86, -0.07], [0.89, 0.86, 0.86]); d = lebur(d, telur(m, y, z, [0.1, 3.62, 0.02], [0.3, 0.16, 0.28]), 0.22); const tepi = 2.96 + (z > 0 ? 0.24 * z : 0.95 * z) + 0.06 * Math.sin(x * 10 + 1) * Math.max(0, z) - 0.1 * Math.max(0, m - 0.6); return Math.max(-lebur(-d, y - tepi, 0.1), -telur(m, y, z, [0, 2.74, 0], [0.78, 0.8, 0.73])); };

export const U_TUBUH = { uT: { value: 0 } };
/** Bahan organ: basah mengilap, tepinya hangat, dan bisa menyala. */
function daging(warna, { denyut = 0.012, licin = 0.34, gelombang = 5, pola = 'daging', ukur = 1.3 } = {}) {
  const u = { uN: { value: 0 }, uB: { value: -9 }, uD: { value: denyut } }, m = new T.MeshPhysicalMaterial({ color: warna, roughness: licin, clearcoat: 0.75, clearcoatRoughness: 0.24, envMapIntensity: 0.42 });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u, U_TUBUH);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aS;uniform float uT,uB,uD;varying vec3 vO;').replace('#include <begin_vertex>', `vec3 transformed=position+normal*(uD*sin(aS*${gelombang.toFixed(1)}-uT*2.6)+.045*exp(-pow((aS-uB)*5.,2.)));vO=position;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO;uniform float uN;${GLSL}`).replace('#include <color_fragment>', 'float bn=fbm(vO.xy*7.+vO.z*5.);diffuseColor.rgb*=.72+.42*bn;').replace('#include <emissivemap_fragment>', 'float tp=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.2);totalEmissiveRadiance+=diffuseColor.rgb*(.05+tp*.42)+vec3(1.,.62,.16)*uN*(.3+tp*1.3);'); };
  return { m: tekstur(m, pola, { skala: ukur, timbul: 0.6, belang: 0.32 }), u };
}
const kaca = (warna, dasar, tepi, y0 = -9, padat = 0.8) => new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { w: { value: new T.Color(warna) } }, vertexShader: 'varying vec3 n,v,p;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}', fragmentShader: `varying vec3 n,v,p;uniform vec3 w;void main(){vec3 m=normalize(n);float k=1.-abs(dot(m,normalize(v))),kp=smoothstep(1.85,2.3,p.y),l=.5+.5*dot(m,normalize(vec3(-.4,.7,.6)));float a=${dasar.toFixed(3)}+${tepi.toFixed(3)}*pow(k,2.1);float c=pow(max(0.,dot(m,normalize(vec3(-.45,.7,.55)))),26.)*.35;vec3 b=mix(w,vec3(1.),k*k*.55)+c;vec3 s=mix(vec3(.72,.36,.22),vec3(.98,.68,.48),l)+c*.35+vec3(1.,.75,.6)*k*k*.3;gl_FragColor=vec4(mix(b,s,kp),clamp(mix(a+c,${padat.toFixed(2)}+k*.18,kp),0.,1.)*smoothstep(${(y0).toFixed(2)},${(y0 + 1).toFixed(2)},p.y));\n#include <colorspace_fragment>\n}` });

/** Helai tebal yang jatuh dari ubun-ubun ke dahi dan samping, supaya rambutnya tidak seperti helm. */
function ikal(G, m) {
  const pada = (a, b, l) => { const r = Math.cos(b); return [Math.sin(a) * r * 0.9 * l, 2.86 + Math.sin(b) * 0.87 * l, -0.07 + Math.cos(a) * r * 0.87 * l]; };
  const H = []; for (let i = 0; i < 9; i++) H.push([-0.95 + i * 0.24, 0.2 + 0.1 * Math.abs(Math.sin(i * 1.9)), 0.17, 0.34]); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) H.push([s * (1.28 + i * 0.3), 0.02 - i * 0.09, 0.18, 0.24]);
  for (const [a, bawah, r, puntir] of H) { const T0 = []; for (let i = 0; i <= 6; i++) { const u = i / 6; T0.push(pada(a - puntir * (1 - u) * 1.3 + 0.1 * Math.sin(u * 3), 1.42 + (bawah - 1.42) * u, 0.93 + 0.1 * Math.sin(Math.PI * Math.min(1, u * 1.05)))); } G.add(new T.Mesh(tabung(kurva(T0), 30, 12, (l, w, u) => r * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(0.75, u + 0.12))) * Math.sqrt(Math.max(0, 1 - Math.pow(u, 5)))), m)); }
}
/** Seluruh tubuh dari kaca, termasuk kepala, supaya otak dan pembuluhnya terlihat. Wajahnya hanya garis senyum. */
function badanKaca(G) {
  const k = kaca('#A6EFEA', 0.06, 0.9, -2.9, 0), r = kaca('#7FD0DE', 0.1, 0.55, -2.9, 0); for (const m of [k, r]) m.fragmentShader = m.fragmentShader.replace('kp=smoothstep(1.85,2.3,p.y)', 'kp=0.');
  const kulit = new T.Mesh(jaring(tubuhJarak, [-1.95, -3.3, -0.95], [1.95, 3.8, 1.05], 0.06), k), rambut = new T.Mesh(jaring(rambutJarak, [-1.1, 1.8, -1.15], [1.1, 4, 1.05], 0.05), r); kulit.renderOrder = 3; rambut.renderOrder = 4; G.add(kulit, rambut);
  const garis = new T.MeshBasicMaterial({ color: '#E9FFFC', transparent: true, opacity: 0.9 }), mata = []; for (const s of [-1, 1]) { const o = new T.Group(); o.position.set(s * 0.3, 2.7, 0.79); o.rotation.y = s * 0.38; o.add(new T.Mesh(tabung(kurva([[-0.1, -0.02, 0], [-0.055, 0.045, 0.01], [0, 0.065, 0.015], [0.055, 0.045, 0.01], [0.1, -0.02, 0]]), 20, 8, () => 0.016), garis)); o.renderOrder = 5; G.add(o); } G.add(new T.Mesh(tabung(kurva([[-0.14, 2.4, 0.8], [-0.07, 2.355, 0.835], [0, 2.34, 0.845], [0.07, 2.355, 0.835], [0.14, 2.4, 0.8]]), 20, 8, () => 0.014), garis));
  return { mata };
}
/** Tubuh anak tembus pandang: kulit, wajah, dan rambut. */
export function badan(G, padat = 0.97, kacaSemua = false) {
  if (kacaSemua) return badanKaca(G);
  // Wajah
  const gelap = new T.MeshPhysicalMaterial({ color: '#20130F', roughness: 0.3, clearcoat: 1 }), kilau = new T.MeshBasicMaterial({ color: '#fff' }), iris = new T.MeshPhysicalMaterial({ color: '#5A2E16', roughness: 0.25, clearcoat: 1, emissive: '#5A2E16', emissiveIntensity: 0.35 }), pupil = new T.MeshBasicMaterial({ color: '#150A07' }), putihMata = new T.MeshPhysicalMaterial({ color: '#FFFDF8', roughness: 0.25, clearcoat: 1, emissive: '#FFFDF8', emissiveIntensity: 0.25 }), mata = [], bola = (r, x, y, z) => new T.SphereGeometry(r, 28, 20).scale(x, y, z);
  for (const s of [-1, 1]) {
    const o = new T.Group(), b = new T.Mesh(bola(0.135, 0.92, 1.1, 0.42), putihMata), r = new T.Mesh(bola(0.118, 0.92, 1.05, 0.3), iris), q = new T.Mesh(bola(0.084, 0.92, 1.05, 0.3), pupil), k = new T.Mesh(bola(0.03, 1, 1, 0.5), kilau), k2 = new T.Mesh(bola(0.014, 1, 1, 0.5), kilau); o.position.set(s * 0.3, 2.72, 0.715); o.rotation.y = s * 0.38; r.position.set(0, -0.006, 0.032); q.position.set(0, -0.006, 0.05); k.position.set(-0.03, 0.045, 0.072); k2.position.set(0.03, -0.045, 0.072);
    const bulu = new T.Mesh(tabung(kurva([[-0.128, 0.03, 0.03], [-0.085, 0.115, 0.045], [0, 0.146, 0.05], [0.085, 0.115, 0.045], [0.14, 0.05, 0.025]]), 24, 8, (l, a, u) => 0.006 + 0.01 * Math.sin(Math.PI * (s > 0 ? u : 1 - u) ** 0.8)), gelap); o.add(b, r, q, k, k2, bulu); G.add(o); mata.push(o);
    const alis = new T.Mesh(tabung(kurva([[s * 0.2, 2.965, 0.79], [s * 0.31, 2.985, 0.745], [s * 0.42, 2.945, 0.67]]), 20, 10, (l, a, u) => 0.006 + 0.012 * Math.sin(Math.PI * (0.1 + u * 0.85))), new T.MeshPhysicalMaterial({ color: '#3A2018', roughness: 0.7 })); G.add(alis);
    const pipi = new T.Mesh(new T.PlaneGeometry(0.34, 0.26), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;void main(){gl_FragColor=vec4(.95,.36,.33,.34*pow(max(0.,1.-dot(q,q)),1.4));\n#include <colorspace_fragment>\n}' })); pipi.position.set(s * 0.52, 2.45, 0.7); pipi.rotation.y = s * 0.68; pipi.renderOrder = 4; G.add(pipi);
  }
  const kulit = new T.Mesh(jaring(tubuhJarak, [-1.95, -3.3, -0.95], [1.95, 3.8, 1.05], 0.06), kaca('#A6EFEA', 0.07, 0.9, -2.9, padat)); kulit.renderOrder = 3; const bahanRambut = tekstur(new T.MeshPhysicalMaterial({ color: '#3A2018', roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.4, envMapIntensity: 0.3 }), 'serat', { skala: 0.6, timbul: 0.7, belang: 0.35 }); bahanRambut.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', 'vec3 transformed=position;vO=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO;${GLSL}`).replace('#include <color_fragment>', 'diffuseColor.rgb*=.7+.75*fbm(vec2(atan(vO.x,vO.z+.1)*16.,vO.y*1.6));'); };
  const rambut = new T.Mesh(jaring(rambutJarak, [-1.1, 1.8, -1.15], [1.1, 4, 1.05], 0.05), bahanRambut); G.add(kulit, rambut); ikal(G, bahanRambut);
  return { mata, bahanRambut };
}
export { baurkan, kurva, jaring, tabung, telur, ruas, lebur, daging };
/** Menambah organ ke dalam grup dan mencatatnya menurut id. */
const baurkan = (G, organ) => (geo, warna, id, opsi) => { if (!geo.attributes.aS) { const n = geo.attributes.position.count, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = -geo.attributes.position.getY(i); geo.setAttribute('aS', new T.BufferAttribute(a, 1)); } const { m, u } = daging(warna, opsi), o = new T.Mesh(geo, m); o.userData.id = id; G.add(o); (organ[id] ||= []).push({ o, m, u }); return o; };

export function buatTubuh() {
  const G = new T.Group(), organ = {}, baur = baurkan(G, organ);
  // Kerongkongan bercincin
  const kr = kurva(J_KERONG), lb = kurva(J_LAMBUNG), ha = kurva(HALUS), be = kurva(J_BESAR), re = kurva(J_REKTUM);
  baur(tabung(kr, 150, 20, (s) => 0.105 + 0.014 * Math.sin(s * 34)), '#E4615E', 'kerongkongan', { gelombang: 9, denyut: 0.01 });
  // Lambung: bola-bola yang melebur di sepanjang jalurnya
  const bl = Array.from({ length: 15 }, (_, i) => { const s = i / 14, p = lb.getPointAt(s); return [p.x, p.y, p.z, 0.1 + 0.27 * Math.sin(Math.PI * Math.pow(s, 0.72)) ** 0.9 * (1 - s * 0.22)]; }); bl.push([0.5, 0.92, 0, 0.27]);
  baur(jaring((x, y, z) => { let d = 9; for (const b of bl) d = lebur(d, Math.hypot(x - b[0], y - b[1], z - b[2]) - b[3], 0.14); return d; }, [-0.4, -0.5, -0.5], [1.12, 1.35, 0.7], 0.045), '#EA6F4E', 'lambung', { gelombang: 5, denyut: 0.02 });
  // Hati: dua belahan, meruncing ke sisi kiri tubuh
  baur(jaring((x, y, z) => { let d = telur(x, y, z, [-0.44, 0.88, 0.05], [0.42, 0.36, 0.36]); d = lebur(d, telur(x, y, z, [0.06, 0.98, 0.18], [0.44, 0.2, 0.22]), 0.2); d = lebur(d, telur(x, y, z, [-0.56, 0.62, 0.04], [0.26, 0.3, 0.28]), 0.15); return Math.max(d, -(telur(x, y, z, [-0.1, 0.36, 0.1], [0.4, 0.42, 0.6]))); }, [-1.05, 0.1, -0.5], [0.65, 1.4, 0.6], 0.045), '#8E1B1B', 'hati', { denyut: 0.004, licin: 0.26 });
  baur(jaring((x, y, z) => lebur(telur(x, y, z, [-0.36, 0.42, 0.3], [0.1, 0.17, 0.1]), ruas(x, y, z, [-0.34, 0.54, 0.24], [-0.24, 0.62, 0.12], 0.04), 0.08), [-0.6, 0.15, 0.05], [-0.1, 0.75, 0.5], 0.026), '#5F9E1E', 'empedu', { denyut: 0.004 });
  const pk = [[0.52, 0.34, -0.22], [0.3, 0.24, -0.24], [0.06, 0.12, -0.2], [-0.2, 0.06, -0.12], [-0.28, -0.08, -0.06]];
  baur(jaring((x, y, z) => { let d = 9; for (let i = 0; i < 4; i++) d = lebur(d, ruas(x, y, z, pk[i], pk[i + 1], 0.07 + i * 0.016), 0.06); return d + 0.014 * Math.sin(x * 38) * Math.sin(y * 38) * Math.sin(z * 38); }, [-0.55, -0.35, -0.5], [0.75, 0.55, 0.15], 0.034), '#EBA93A', 'pankreas', { denyut: 0.004 });
  baur(tabung(ha, 620, 16, (s) => 0.078 + 0.006 * Math.sin(s * 26) + 0.004 * Math.sin(s * 11)), '#EE7F7C', 'halus', { gelombang: 7, denyut: 0.008 });
  const lekuk = (s) => Math.pow(Math.abs(Math.sin(s * 11.5)), 0.42);
  baur(tabung(be, 420, 24, (s, a, u) => (0.095 + 0.058 * lekuk(s)) * (1 - 0.22 * halus(0.7, 1, u)) * (0.96 + 0.05 * Math.abs(Math.cos(a * 1.5))) * halus(-0.03, 0.03, u)), '#E5A03C', 'besar', { gelombang: 4, denyut: 0.007 });
  baur(new T.SphereGeometry(0.135, 24, 16).translate(-0.62, -1.33, 0.04), '#E5A03C', 'besar', {}); baur(tabung(kurva([[-0.6, -1.4, 0.04], [-0.54, -1.52, 0.08], [-0.44, -1.56, 0.12]]), 24, 10, (s, a, u) => 0.036 * (1 - 0.3 * u)), '#E5A03C', 'besar', {});
  baur(tabung(re, 60, 22, (s, a, u) => 0.105 + 0.045 * Math.sin(u * Math.PI)), '#D26A3C', 'rektum', {});
  baur(new T.TorusGeometry(0.075, 0.042, 14, 28).rotateX(Math.PI / 2).translate(0, -2.05, 0.02), '#C9654F', 'anus', {});
  // Pembuluh yang membawa sari makanan ke hati
  const nadi = kurva([[0.06, -0.95, -0.14], [0, -0.5, -0.22], [-0.08, 0, -0.32], [-0.24, 0.42, -0.24], [-0.4, 0.74, -0.08]]); { const { m } = daging('#C4303A', { denyut: 0.004 }); G.add(new T.Mesh(tabung(nadi, 70, 10, () => 0.03), m)); for (const [x, y] of [[-0.3, -0.75], [0.3, -0.7], [-0.25, -1.1], [0.28, -1.05]]) G.add(new T.Mesh(tabung(kurva([[0.04, -0.9, -0.15], [x * 0.5, y * 0.96, -0.17], [x, y, -0.08]]), 20, 8, (s, a, u) => 0.022 * (1 - u * 0.5)), m)); }
  // Mulut: rongga, lidah, gigi
  const M = new T.Group(); M.position.set(0, 2.36, 0.64); G.add(M); const rongga = baur(new T.SphereGeometry(0.24, 32, 20).scale(0.95, 0.5, 0.8), '#7A1722', 'mulut', { denyut: 0 }); M.add(rongga); const lidah = baur(new T.SphereGeometry(0.13, 24, 16).scale(1, 0.42, 0.9).translate(0, -0.06, 0.09), '#F2788A', 'mulut', { denyut: 0 }); M.add(lidah);
  const putih = new T.MeshPhysicalMaterial({ color: '#FFFDF4', roughness: 0.2, clearcoat: 1, emissive: '#FFFDF4', emissiveIntensity: 0.15 }), bibir = new T.MeshPhysicalMaterial({ color: '#C9695A', roughness: 0.45, clearcoat: 0.6 }), busur = (y, z) => kurva([[-0.15, y * 0.45, z - 0.075], [-0.09, y, z - 0.02], [0, y * 1.12, z], [0.09, y, z - 0.02], [0.15, y * 0.45, z - 0.075]]), gigi = [1, -1].map((a) => { const g = new T.Group(); g.add(new T.Mesh(tabung(busur(a * 0.062, 0.165), 30, 10, (l, w, u) => 0.027 * (0.55 + 0.45 * Math.sin(Math.PI * u))), putih)); g.visible = a > 0; M.add(g); return g; });
  M.add(new T.Mesh(tabung(new T.CatmullRomCurve3(Array.from({ length: 20 }, (_, i) => { const a = i / 20 * Math.PI * 2; return new T.Vector3(Math.cos(a) * 0.205, Math.sin(a) * 0.112, 0.155 - 0.11 * Math.cos(a) ** 2); }), true), 60, 12, () => 0.017), bibir));
  const { mata } = badan(G);
  // Jalur lengkap untuk butiran makanan
  const semua = [...J_KERONG.slice(0, -1), ...J_LAMBUNG.slice(0, -1), ...HALUS, ...J_BESAR, ...J_REKTUM.slice(1)], jalur = kurva([[0, 2.37, 0.62], [0, 2.36, 0.4], ...semua]), CUP = 1400, titik = jalur.getSpacedPoints(CUP);
  const cari = (p) => { let b = 0, d = 9; titik.forEach((q, i) => { const e = q.distanceTo(v3(p)); if (e < d) { d = e; b = i; } }); return b / CUP; }, batas = { lambung: cari(J_LAMBUNG[0]), halus: cari(HALUS[1]), besar: cari(J_BESAR[1]), rektum: cari(J_REKTUM[0]) };
  const pada = (s, o) => { const k = jepit(s) * CUP, i = Math.min(CUP - 1, Math.floor(k)); return o.lerpVectors(titik[i], titik[i + 1], k - i); };
  return { G, organ, pada, batas, mata, gigi, M, nadi, sentuh: Object.values(organ).flat().map((x) => x.o) };
}
