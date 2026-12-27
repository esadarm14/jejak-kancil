// Alat bersama untuk "masuk ke dalam": tirai saat berpindah, pandangan yang bisa menoleh, label, dan butiran.
import { $ } from '../alat.js';
import { diamSaja } from '../gerak.js';
import { T, jepit } from './panggung.js';

/** Mengatur perpindahan antara meja (panggung utama) dan ruang di dalam benda. */
export function ruangan(W, p, segar) {
  const tirai = $('.tirai3', p); let sibuk = false, hidup = true, kini = null, nama = null, antre = null;
  const lepas = () => { W.adegan = null; W.ukuran = null; kini?.bersih(); kini = null; nama = null; delete p.dataset.ruang; };
  const tukar = (f) => { if (sibuk) { antre = f; return; } sibuk = true; tirai.classList.add('tutup'); setTimeout(() => { if (!hidup) return; f(); sibuk = false; segar(); W.minta(); if (antre) { const g = antre; antre = null; return tukar(g); } requestAnimationFrame(() => tirai.classList.remove('tutup')); }, diamSaja() ? 0 : 420); };
  return {
    get kini() { return kini; }, get nama() { return nama; }, get sibuk() { return sibuk; },
    masuk(n, buat) { tukar(() => { lepas(); kini = buat(); nama = n; p.dataset.ruang = n; W.adegan = kini; W.ukuran = kini.ukuran; const b = p.getBoundingClientRect(); kini.ukuran(b.width, b.height); }); },
    keluar(f) { if (!kini && !sibuk) return f?.(); tukar(() => { lepas(); f?.(); }); },
    bersih() { hidup = false; kini?.bersih(); },
  };
}
export const buang = (S) => S.traverse((o) => { o.geometry?.dispose?.(); for (const m of [].concat(o.material || [])) { for (const x of Object.values(m)) if (x?.isTexture) x.dispose(); m.dispose?.(); } });
/** Kamera di dalam ruang: seret untuk menoleh. */
export function mata(C, { th = 0, ph = 0, batas = 0.75, batasPh = 0.5 } = {}) {
  const k = { th, ph }, n = { th, ph }, d = new T.Vector3();
  return { putar(dx, dy) { k.th = jepit(k.th + dx * 0.004, -batas, batas); k.ph = jepit(k.ph + dy * 0.004, -batasPh, batasPh); },
    langkah(dt) { const u = diamSaja() ? 1 : 1 - Math.exp(-dt * 7); n.th += (k.th - n.th) * u; n.ph += (k.ph - n.ph) * u; d.set(Math.sin(n.th) * Math.cos(n.ph), Math.sin(n.ph), -Math.cos(n.th) * Math.cos(n.ph)).add(C.position); C.lookAt(d); C.updateMatrixWorld(); } };
}
export const lensa = (C, datar = 55, tegak = 68) => (w, h) => { C.aspect = w / h; C.fov = C.aspect < 0.8 ? tegak : datar; C.setViewOffset(w, h, 0, h * (C.aspect < 0.8 ? 0.02 : 0.05), w, h); C.updateProjectionMatrix(); };
/** Label yang menempel pada satu titik di ruang dalam. */
export function tanda(p, teks) {
  const el = document.createElement('div'), v = new T.Vector3(); el.className = 'arah3 titik3'; el.textContent = teks; el.hidden = true; p.append(el);
  return { el, pada(q, C, tampak = true, lain = null) { v.copy(q).project(C); const ada = tampak && v.z < 1 && Math.abs(v.x) < 1.3 && Math.abs(v.y) < 0.98; el.hidden = !ada; if (ada) { const s = el.offsetWidth / 2 + 16, x = jepit((v.x + 1) / 2 * p.clientWidth, s, p.clientWidth - s), dasar = Math.max(p.clientWidth < 961 && p.clientHeight > 600 ? 152 : 112, (1 - v.y) / 2 * p.clientHeight); let y = dasar; for (const [a, b, l] of lain || []) if (Math.abs(a - x) < l + s - 20 && Math.abs(b - y) < 34) y = b + 34; lain?.push([x, y, s]); el.style.transform = `translate(-50%, -100%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; } }, buang: () => el.remove() };
}
/** Butiran kecil: gelembung (bercincin) atau kabut lembut. Tiap butir { x, y, z, r, a }. */
export function butiran(maks, { cincin = false, warna = '#fff', peta = null, tambah = false } = {}) {
  const g = new T.BufferGeometry(), P = new Float32Array(maks * 3), U = new Float32Array(maks * 2); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('u', new T.BufferAttribute(U, 2)); g.setDrawRange(0, 0);
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: tambah ? T.AdditiveBlending : T.NormalBlending, uniforms: { uPx: { value: 900 }, w: { value: new T.Color(warna) }, peta: { value: peta } }, vertexShader: 'attribute vec2 u;uniform float uPx;varying float k;void main(){k=u.y;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(400.,u.x*uPx/-q.z);}',
    fragmentShader: `varying float k;uniform vec3 w;uniform sampler2D peta;void main(){vec2 q=gl_PointCoord*2.-1.;float d=length(q);if(d>1.)discard;${peta ? 'vec4 t=texture2D(peta,gl_PointCoord);gl_FragColor=vec4(w*t.rgb,t.a*k);' : cincin ? 'float a=smoothstep(1.,.88,d)*(.12+.7*smoothstep(.55,.95,d))+smoothstep(.3,.05,length(q-vec2(-.35,-.4)));gl_FragColor=vec4(w,min(1.,a)*k);' : 'gl_FragColor=vec4(w,pow(1.-d,1.6)*k);'}\n#include <colorspace_fragment>\n}` });
  const o = new T.Points(g, m); o.frustumCulled = false; o.renderOrder = 7; const B = [];
  return { o, B, tambah: (b) => { if (B.length < maks) B.push(b); }, tulis(px) { m.uniforms.uPx.value = px; for (let i = B.length - 1; i >= 0; i--) if (B[i].mati) { B[i] = B[B.length - 1]; B.pop(); } B.forEach((b, i) => { P.set([b.x, b.y, b.z], i * 3); U.set([b.r * 2, b.a], i * 2); }); g.setDrawRange(0, B.length); g.attributes.position.needsUpdate = g.attributes.u.needsUpdate = true; } };
}
/** Pendar lembut di sekitar benda yang menyala. */
export function pendar(warna, u = 1) { const k = document.createElement('canvas'); k.width = k.height = 128; const c = k.getContext('2d'), r = c.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,255,255,.5)'); r.addColorStop(0.5, 'rgba(255,255,255,.12)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 128, 128); const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(k), color: warna, blending: T.AdditiveBlending, transparent: true, depthWrite: false })); s.scale.setScalar(u); s.renderOrder = 9; return s; }
