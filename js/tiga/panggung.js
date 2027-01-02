// Panggung 3D satu layar: penggambar, kamera yang bisa diputar, titik yang bisa diketuk, dan bahan bersama.
import * as T from '../../pustaka/tiga.js';
import { diamSaja } from '../gerak.js';

export { T };
export { aset, bisaTiga } from '../alat3.js';
export const jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const halus = (a, b, x) => { const t = jepit((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Derau halus dua dimensi, hasilnya 0 sampai 1. */
export function derau(benih = 1) {
  const h = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7 + benih * 74.7) * 43758.5453; return s - Math.floor(s); };
  const satu = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };
  return (x, y, o = 4) => { let s = 0, k = 0.5, t = 0; for (let i = 0; i < o; i++) { s += satu(x, y) * k; t += k; x = x * 2.03 + 11.3; y = y * 2.03 + 5.7; k *= 0.5; } return s / t; };
}
/** Derau untuk dipakai di dalam shader. */
export const GLSL = `float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float d2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,k=.5;for(int i=0;i<4;i++){s+=d2(p)*k;p=p*2.03+vec2(11.3,5.7);k*=.5;}return s/.9375;}`;
export function kertas(w, h, f, { ulang, warna = true } = {}) { const k = document.createElement('canvas'); k.width = w; k.height = h; f(k.getContext('2d'), w, h); const t = new T.CanvasTexture(k); if (warna) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (ulang) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...ulang); } return t; }
export const titikan = (w, h, f) => (c) => { const I = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = f(x / w, y / h, x, y), i = (y * w + x) * 4; I.data[i] = q[0]; I.data[i + 1] = q[1]; I.data[i + 2] = q[2]; I.data[i + 3] = q[3] ?? 255; } c.putImageData(I, 0, 0); };
const LEMBAR = {};
/** Warna dan tinggi permukaan dilukis sekaligus, lalu disimpan. f(u, v) mengembalikan [merah, hijau, biru, tinggi 0..1], v dari atas ke bawah. */
export function berkontur(kunci, n, f, ulang = [1, 1], kuat = 1) {
  const K = (LEMBAR[kunci] ||= (() => { const k = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = c.height = n; return c; }), c = k.map((x) => x.getContext('2d')), I = c.map((x) => x.createImageData(n, n)); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const q = f(x / n, y / n), i = (y * n + x) * 4, t = jepit(q[3]) * 255; for (let j = 0; j < 3; j++) { I[0].data[i + j] = q[j]; I[1].data[i + j] = t; } I[0].data[i + 3] = I[1].data[i + 3] = 255; } c.forEach((x, i) => x.putImageData(I[i], 0, 0)); return k; })());
  const [map, bumpMap] = K.map((c) => { const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...ulang); t.anisotropy = 8; return t; }); map.colorSpace = T.SRGBColorSpace; return { map, bumpMap, bumpScale: kuat };
}
/** Gumpalan lembut untuk asap, awan, dan uap. */
export const gumpal = () => { const D = derau(3); return kertas(128, 128, titikan(128, 128, (u, v) => { const x = u * 2 - 1, y = v * 2 - 1, r = Math.hypot(x, y) + (D(u * 5, v * 5) - 0.5) * 0.55, l = 150 + 105 * jepit(0.55 - x * 0.35 - y * 0.6 + (D(u * 9, v * 9) - 0.5) * 0.7); return [l, l, l, 255 * halus(0.95, 0.35, r)]; })); };


/**
 * wadah: elemen berukuran tetap. langkah(dt, t) dipanggil tiap bingkai.
 * kamera: { th, ph, r, pusat, minR, maksR, minPh, maksPh }, sudut dalam radian.
 */
export function dunia(wadah, { label, fov = 38, kamera, langkah, seret = true, paparan = 1.05, lebarAcuan = 1.25, bening = false }) {
  const R = new T.WebGLRenderer({ antialias: true, alpha: bening, powerPreference: 'high-performance' }), S = new T.Scene(), C = new T.PerspectiveCamera(fov, 1, 0.1, 400), el = R.domElement;
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = paparan; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.localClippingEnabled = true;
  el.className = 'kanvas3'; el.tabIndex = 0; el.setAttribute('role', 'img'); el.setAttribute('aria-label', label); wadah.prepend(el);
  const pm = new T.PMREMGenerator(R), ruang = new T.RoomEnvironment(), env = pm.fromScene(ruang, 0.04); S.environment = env.texture; pm.dispose();
  const K = { ...kamera, pusat: kamera.pusat.clone() }, kini = { th: K.th, ph: K.ph, r: K.r, pusat: K.pusat.clone() }, titik = [], w = { w: 1, h: 1 }; let guncang = 0;
  const pasangKamera = (dt) => {
    const k = diamSaja() ? 1 : 1 - Math.exp(-dt * 5); for (const n of ['th', 'ph', 'r']) kini[n] += (K[n] - kini[n]) * k; kini.pusat.lerp(K.pusat, k);
    const jauh = kini.r * Math.max(1, lebarAcuan / C.aspect * 0.86); C.position.set(kini.pusat.x + jauh * Math.sin(kini.ph) * Math.sin(kini.th), kini.pusat.y + jauh * Math.cos(kini.ph), kini.pusat.z + jauh * Math.sin(kini.ph) * Math.cos(kini.th));
    if (guncang > 0.001) { C.position.x += (Math.random() - 0.5) * guncang; C.position.y += (Math.random() - 0.5) * guncang; } C.lookAt(kini.pusat); C.updateMatrixWorld();
  };
  const v = new T.Vector3(), taruh = () => { for (const q of titik) { q.pada(v); const d = v.distanceTo(C.position); v.project(C); const tampak = !api.adegan && q.tampak() && v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05; q.el.hidden = !tampak; if (tampak) q.el.style.transform = `translate(-50%, -50%) translate(${((v.x + 1) / 2 * w.w).toFixed(1)}px, ${((1 - v.y) / 2 * w.h).toFixed(1)}px)`; q.jauh = d; } };
  const ukur = () => { const b = wadah.getBoundingClientRect(); if (!b.width || !b.height) return; w.w = b.width; w.h = b.height; R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75) * mutu); R.setSize(b.width, b.height, false); C.aspect = b.width / b.height; const s = C.aspect < 0.8 ? (b.height < 640 ? 0.02 : -0.035) : 0.06; C.setViewOffset(b.width, b.height, 0, b.height * s, b.width, b.height); C.updateProjectionMatrix(); if (diamSaja()) minta(); api.ukuran?.(b.width, b.height); };
  let id = 0, lalu = 0, t = 0, hidup = true, terlihat = true;
  // Perangkat yang berat otomatis mendapat gambar yang sedikit lebih kasar supaya tetap lancar.
  let mutu = 1, lambat = 0; const awasi = (d) => { if (d > 200) return; lambat = lambat * 0.96 + d * 0.04; if (lambat > 30 && mutu > 0.5) { mutu = Math.max(0.5, mutu - 0.17); lambat = 16; ukur(); } };
  // Selama satu bingkai dihitung, id = -1 supaya minta() dari dalam langkah tidak menjadwalkan putaran kedua.
  const bingkai = (n) => { id = -1; if (!hidup) return; if (lalu) awasi(n - lalu); const dt = Math.min(0.05, lalu ? (n - lalu) / 1000 : 0.016); lalu = n; t += dt; langkah?.(dt, t); if (api.adegan) R.render(api.adegan.S, api.adegan.C); else { pasangKamera(dt); R.render(S, C); } taruh(); id = terlihat && !document.hidden && (!diamSaja() || sisa-- > 0) ? requestAnimationFrame(bingkai) : 0; };
  // Pada mode tanpa gerak, gambar hanya diperbarui sebentar setelah ada perubahan.
  let sisa = 40; const minta = () => { sisa = 40; if (!id && hidup) { lalu = 0; id = requestAnimationFrame(bingkai); } };
  const amat = new ResizeObserver(() => { ukur(); minta(); }), lihat = new IntersectionObserver(([e]) => { terlihat = e.isIntersecting; if (terlihat) minta(); }); amat.observe(wadah); lihat.observe(wadah); document.addEventListener('visibilitychange', minta);
  // Seret untuk memutar, dua jari untuk mendekat.
  const jari = new Map(); let cubit = 0;
  const putar = (dx, dy) => { K.th -= dx * 0.006; K.ph = jepit(K.ph - dy * 0.005, K.minPh, K.maksPh); if (K.batasTh) K.th = jepit(K.th, -K.batasTh, K.batasTh); minta(); }, dekat = (k) => { K.r = jepit(K.r * k, K.minR, K.maksR); minta(); };
  const api = { T, R, S, C, K, el, minta, putar, dekat, tangkap: null, adegan: null, ukuran: null, kini, terus: () => { sisa = Math.max(sisa, 12); }, guncang: (x) => { guncang = diamSaja() ? 0 : x; }, sinar(e, benda) { const b = el.getBoundingClientRect(), r = new T.Raycaster(); r.setFromCamera(new T.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), C); return benda ? r.intersectObjects(benda, true)[0] : r.ray; },
    label: (x) => el.setAttribute('aria-label', x),
    titik(elemen, pada, tampak = () => true) { elemen.classList.add('titik3'); wadah.append(elemen); titik.push({ el: elemen, pada: typeof pada === 'function' ? pada : (o) => o.copy(pada), tampak }); return elemen; } };
  el.addEventListener('pointerdown', (e) => { jari.set(e.pointerId, [e.clientX, e.clientY]); try { el.setPointerCapture(e.pointerId); } catch { /* penunjuk sudah lepas */ } if (jari.size === 1) api.tangkap?.turun?.(e); });
  el.addEventListener('pointermove', (e) => { const j = jari.get(e.pointerId); if (!j) { if (e.pointerType === 'mouse') api.tangkap?.lewat?.(e); return; } const dx = e.clientX - j[0], dy = e.clientY - j[1]; j[0] = e.clientX; j[1] = e.clientY; if (jari.size === 2) { const [a, b] = [...jari.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (cubit) dekat(cubit / d); cubit = d; return; } if (api.tangkap?.gerak?.(e, dx, dy)) return minta(); if (seret) putar(dx, dy); });
  const lepas = (e) => { if (!jari.delete(e.pointerId)) return; cubit = 0; api.tangkap?.naik?.(e); minta(); }; el.addEventListener('pointerup', lepas); el.addEventListener('pointercancel', lepas);
  el.addEventListener('keydown', (e) => { const a = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key]; if (a) { e.preventDefault(); if (!api.tangkap?.gerak?.(e, ...a)) putar(...a); } else if (e.key === '+' || e.key === '=') dekat(0.85); else if (e.key === '-') dekat(1.18); });
  el.dunia = api; ukur(); minta();
  api.bersih = () => { hidup = false; cancelAnimationFrame(id); amat.disconnect(); lihat.disconnect(); document.removeEventListener('visibilitychange', minta); S.traverse((o) => { o.geometry?.dispose?.(); for (const m of [].concat(o.material || [])) { for (const x of Object.values(m)) if (x?.isTexture) x.dispose(); m.dispose?.(); } }); env.dispose(); ruang.dispose?.(); R.dispose(); R.forceContextLoss(); el.remove(); };
  return api;
}
