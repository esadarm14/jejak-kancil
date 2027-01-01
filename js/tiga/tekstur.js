// Tekstur permukaan: serat otot, lipatan jaringan, dan bintik pori, dipasang dari tiga arah sehingga tidak butuh peta UV.
import { T, jepit, titikan, kertas } from './panggung.js';
import { aset } from '../alat3.js';

const U = 256, tetap = (n) => { const s = Math.sin(n) * 43758.5453; return s - Math.floor(s); };
/** Derau yang tepinya bersambung; px, py: banyak petak per lembar. */
const lembar = (benih) => { const h = (x, y, px, py) => tetap((((x % px) + px) % px) * 127.1 + (((y % py) + py) % py) * 311.7 + benih * 74.7), satu = (u, v, px, py) => { const x = u * px, y = v * py, i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b); return (h(i, j, px, py) * (1 - p) + h(i + 1, j, px, py) * p) * (1 - q) + (h(i, j + 1, px, py) * (1 - p) + h(i + 1, j + 1, px, py) * p) * q; };
  return { fbm: (u, v, px, py = px, o = 4) => { let s = 0, k = 0.5, t = 0; for (let i = 0; i < o; i++) { s += satu(u, v, px, py) * k; t += k; px *= 2; py *= 2; k *= 0.5; } return s / t; }, sel: (u, v, p) => { const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9; for (let m = -1; m < 2; m++) for (let l = -1; l < 2; l++) { const d = Math.hypot(i + l + 0.15 + 0.7 * h(i + l, j + m, p, p) - x, j + m + 0.15 + 0.7 * h(i + l + 31, j + m + 17, p, p) - y); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return [a, b]; } }; };
const POLA = {
  // Lipatan jaringan basah dengan pori halus
  daging: () => { const D = lembar(2); return (u, v) => { const g = D.fbm(u, v, 5) * 0.16, l = D.fbm(v, u, 5) * 0.16, [a] = D.sel(u + g, v + l, 26), r = 1 - Math.abs(D.fbm(u + g, v + l, 5, 9, 3) - 0.5) * 3.4; return 0.5 * jepit(r) + 0.32 * D.fbm(u, v, 9) + 0.18 * jepit(1 - a); }; },
  // Serat memanjang seperti otot dan batang jonjot
  serat: () => { const D = lembar(5); return (u, v) => { const k = u + D.fbm(u, v, 3) * 0.05; return 0.62 * (1 - Math.abs(D.fbm(k, v, 26, 3, 3) - 0.5) * 2.6) + 0.38 * D.fbm(k, v, 40, 8, 2); }; },
  // Tonjolan bulat rapat: papila lidah, pori, remah makanan
  bintik: () => { const D = lembar(9); return (u, v) => { const [a] = D.sel(u, v, 18), [c] = D.sel(u + 0.37, v + 0.61, 34); return 0.6 * jepit(1.15 - a * 1.7) + 0.2 * jepit(1.1 - c * 1.6) + 0.2 * D.fbm(u, v, 10); }; },
};
/** Pola yang dilukis sekali oleh alat/lukis-jaringan.py: derau lembut dan pembuluh bercabang. Lebih ringan daripada dihitung tiap titik. */
const muat = (f) => { const t = new T.TextureLoader().load(aset(`gambar/lab/${f}.webp`)); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; };
let lukisan = null; export const pola = () => (lukisan ||= { uDr: { value: muat('pola-derau') }, uUr: { value: muat('pola-urat') } });
const jadi = {};
/** R: tinggi, G dan B: kemiringan ke dua arah. */
function peta(jenis) {
  if (jadi[jenis]) return jadi[jenis]; const f = POLA[jenis](), H = new Float32Array(U * U); let lo = 9, hi = -9; for (let y = 0; y < U; y++) for (let x = 0; x < U; x++) { const q = f(x / U, y / U); H[y * U + x] = q; lo = Math.min(lo, q); hi = Math.max(hi, q); } for (let i = 0; i < H.length; i++) H[i] = (H[i] - lo) / (hi - lo);
  const h = (x, y) => H[((y + U) % U) * U + ((x + U) % U)], t = kertas(U, U, titikan(U, U, (u, v, x, y) => [h(x, y) * 255, 127.5 + jepit((h(x + 1, y) - h(x - 1, y)) * 3, -1, 1) * 127, 127.5 + jepit((h(x, y + 1) - h(x, y - 1)) * 3, -1, 1) * 127]), { ulang: [1, 1], warna: false }); t.flipY = false; t.anisotropy = 12; return (jadi[jenis] = t);
}
/** Menambah tekstur pada bahan berpencahayaan. skala: lembar per satuan, timbul: kedalaman, belang: beda gelap terang. */
export function tekstur(m, jenis = 'daging', { skala = 1, timbul = 0.6, belang = 0.3 } = {}) {
  const u = { uTx: { value: peta(jenis) }, uTs: { value: new T.Vector3(skala, timbul, belang) } }, dulu = m.onBeforeCompile, sidik = `${dulu}|tekstur`; m.customProgramCacheKey = () => sidik;
  m.onBeforeCompile = (s, r) => { dulu?.call(m, s, r); Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uTs;varying vec3 vTp,vTn;').replace('#include <project_vertex>', '#include <project_vertex>\nvTp=position*uTs.x;vTn=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uTx;uniform vec3 uTs;varying vec3 vTp,vTn;uniform highp mat3 normalMatrix;')
      .replace('#include <roughnessmap_fragment>', 'vec3 tw=pow(abs(normalize(vTn))+.0001,vec3(4.));tw/=tw.x+tw.y+tw.z;vec3 ta=texture2D(uTx,vTp.yz).rgb,tb=texture2D(uTx,vTp.xz).rgb,tc=texture2D(uTx,vTp.xy).rgb;float th=ta.r*tw.x+tb.r*tw.y+tc.r*tw.z,tl=1.+uTs.z*(th*2.-1.1);ta.gb=ta.gb*2.-1.;tb.gb=tb.gb*2.-1.;tc.gb=tc.gb*2.-1.;vec3 tg=vec3(0.,ta.g,ta.b)*tw.x+vec3(tb.g,0.,tb.b)*tw.y+vec3(tc.g,tc.b,0.)*tw.z;diffuseColor.rgb*=tl;\n#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*(1.3-.55*th),.04,1.);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nvec3 tv=normalMatrix*tg;normal=normalize(normal-uTs.y*(tv-dot(tv,normal)*normal));')
      .replace('#include <clearcoat_normal_fragment_maps>', '#include <clearcoat_normal_fragment_maps>\n#ifdef USE_CLEARCOAT\nclearcoatNormal=normalize(mix(clearcoatNormal,normal,.3));\n#endif')
      .replace('#include <lights_physical_fragment>', 'totalEmissiveRadiance*=tl*tl;\n#include <lights_physical_fragment>'); };
  return m;
}
