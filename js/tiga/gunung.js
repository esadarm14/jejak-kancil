// Gunung api di sebuah pulau. Bagian depannya bisa dibelah untuk melihat dapur magma dan pipa kawahnya.
import { $ } from '../alat.js';
import { bunyi } from '../suara.js';
import { diamSaja } from '../gerak.js';
import { T, GLSL, derau, dunia, gumpal, halus, jepit, kertas, titikan } from './panggung.js';

const D = derau(7), L = 12, DASAR = -7, PUNCAK = 6.3;
/** Tinggi pulau di titik x, z. Permukaan laut = 0. */
export function tinggi(x, z) {
  const r = Math.hypot(x, z), a = Math.atan2(z, x), tepi = 9.2 + (D(Math.cos(a) * 1.7 + 5, Math.sin(a) * 1.7 + 5) - 0.5) * 4.2, k = D(x * 0.55 + 20, z * 0.55 + 20), alur = Math.abs(Math.sin(a * 5.5 + D(x * 0.3, z * 0.3 + 9) * 5));
  let h = 7.6 * Math.exp(-Math.pow(r / 3.1, 1.08)) + 0.85 * halus(tepi, tepi - 3.4, r) + (k - 0.5) * 1.15 * halus(0.8, 3.6, r) * halus(tepi + 1, tepi - 2, r); h -= (1 - alur) * 0.42 * halus(0.8, 2.2, r) * halus(6.6, 3, r);
  h -= 2.3 * halus(tepi - 1.4, tepi + 1.8, r); const kawah = 0.68 + (D(a + 4, 2) - 0.5) * 0.12; if (r < kawah + 0.3) h = Math.min(h, 5.05 + 0.95 * halus(0.2, kawah, r)); return h;
}
const SALURAN = [[0.32, 5.6], [2.75, 4.7], [1.45, 6.4], [-1.9, 3.6], [-0.75, 4.4]];
const penampang = (z, x) => tinggi(x, z);

function tanah(U) {
  const n = 230, g = new T.PlaneGeometry(L * 2, L * 2, n, n).rotateX(-Math.PI / 2), p = g.attributes.position, w = new Float32Array(p.count * 3), c = new T.Color(), a = new T.Color();
  for (let i = 0; i < p.count; i++) p.setY(i, tinggi(p.getX(i), p.getZ(i))); g.computeVertexNormals(); const N = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = D(x * 2.2 + 40, z * 2.2), d3 = D(x * 7, z * 7 + 30, 2), curam = 1 - N.getY(i);
    c.set('#D9C08A'); c.lerp(a.set('#EAD9A8'), d); c.lerp(a.set('#3E7F31').lerp(new T.Color('#1E5A2A'), d3), halus(0.16, 0.42, y + (d - 0.5) * 0.25)); c.lerp(a.set('#6B5A43'), halus(0.3, 0.55, curam) * halus(0.6, 1.6, y) * 0.75); c.lerp(a.set('#57493F').lerp(new T.Color('#7C6A5B'), d3), halus(2.5, 3.7, y + (d - 0.5) * 1.6)); c.lerp(a.set('#3A3130'), halus(4.6, 5.6, y + (d - 0.5) * 0.7)); if (y < 0) c.lerp(a.set('#2F8C93'), halus(0, -1.4, y) * 0.75);
    c.multiplyScalar(0.82 + d3 * 0.36); w.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new T.BufferAttribute(w, 3)); const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, envMapIntensity: 0.35 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uLava = U.lava; s.uniforms.uT = U.t; s.uniforms.uPanas = U.panas;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vP;uniform float uLava,uT,uPanas;${GLSL}
float lajur(vec2 p,out float arah){float r=length(p),a=atan(p.y,p.x),k=0.;arah=r;if(uLava<.02||r>7.5)return 0.;float nl=(fbm(p*2.6)-.5)*.34;${SALURAN.map(([s, j]) => `{float b=a-(${s.toFixed(2)}+.16*sin(r*1.5+${(s * 3).toFixed(1)})+.09*sin(r*3.7));b=abs(atan(sin(b),cos(b)))*r;float l=.16+.05*r+nl;k=max(k,smoothstep(l,l*.55,b)*smoothstep(uLava*${j.toFixed(1)}+.75,uLava*${j.toFixed(1)}+.35,r));}`).join('')}return k*step(.02,uLava);}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=.8+.4*fbm(vP.xz*9.);float arah;float lv=lajur(vP.xz,arah);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.03,.03),lv);')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\nfloat al=fbm(vec2(atan(vP.z,vP.x)*9.,arah*2.6-uT*.55));float re=smoothstep(.34,.72,al+(.2-arah*.03));totalEmissiveRadiance+=lv*mix(vec3(.55,.03,0.),mix(vec3(1.9,.38,.03),vec3(3.2,1.5,.3),smoothstep(.62,.9,al)),re)*1.5;float kw=smoothstep(.95,.1,length(vP.xz))*smoothstep(4.6,5.0,vP.y);float ky=fbm(vP.xz*4.+vec2(uT*.12,-uT*.1));totalEmissiveRadiance+=kw*uPanas*mix(vec3(.5,.03,0.),vec3(3.,1.1,.12),smoothstep(.38,.7,ky));`);
  };
  return { m, o: new T.Mesh(g, m) };
}
/** Dinding tegak yang tepi atasnya mengikuti permukaan tanah. */
function dinding(f, bahan, air) {
  const n = 260, P = [], UV = [], I = []; for (let i = 0; i <= n; i++) { const x = -L + (i / n) * 2 * L, h = f(x), a = air ? 0 : h, b = air ? Math.min(h, 0) : DASAR; P.push(x, a, 0, x, b, 0); UV.push(i / n, (a - DASAR) / (PUNCAK - DASAR), i / n, (b - DASAR) / (PUNCAK - DASAR)); if (i < n && (!air || a > b)) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(UV), 2)); g.setIndex(I); g.computeVertexNormals(); return new T.Mesh(g, bahan);
}
/** Lapisan batuan di dalam bumi, dilukis per titik mengikuti lereng. */
function lapisan(utama) {
  const w = utama ? 1400 : 700, h = Math.round(w * (PUNCAK - DASAR) / (2 * L)), WARNA = [[92, 74, 62], [128, 98, 74], [70, 58, 54], [148, 112, 80], [104, 70, 54], [160, 130, 98]].map((c) => c), A = [[116, 88, 66], [92, 70, 58], [138, 104, 74], [78, 62, 56], [106, 80, 64]]; const f = new Float32Array(w); for (let x = 0; x < w; x++) f[x] = utama ? tinggi(-L + (x / w) * 2 * L, 0) : 0;
  return kertas(w, h, titikan(w, h, (u, v, px) => {
    const x = -L + u * 2 * L, y = PUNCAK - v * (PUNCAK - DASAR), n = D(x * 1.2, y * 1.2 + 60), n2 = D(x * 9, y * 9, 2), dal = f[px] - y; let c;
    if (utama && y > -0.9 + (n - 0.5) * 0.7 && Math.abs(x) < 8) { const q = dal * 2.7 + n * 1.5; c = WARNA[Math.max(0, Math.floor(q)) % 6]; if (q % 1 < 0.1) c = [44, 34, 32]; } else { const q = (y + 9 + Math.sin(x * 0.5) * 0.35 + (n - 0.5) * 1.1) * 0.95, i = Math.floor(q); c = A[(i + 20) % 5]; if (q % 1 < 0.05) c = [52, 40, 36]; const p = halus(-3, -7, y); c = [c[0] + p * 34, c[1] - p * 14, c[2] - p * 22]; }
    const k = (0.72 + n2 * 0.55) * (dal < 0.12 && y > 0.1 ? 0.75 : 1); return [c[0] * k, c[1] * k, c[2] * k];
  }));
}
function magma(U) {
  const s = new T.Shape(); s.moveTo(-0.3, 5.1); s.bezierCurveTo(-0.18, 3.4, -0.34, 1.2, -0.27, -1.2); s.bezierCurveTo(-0.3, -2.6, -0.7, -3.3, -1.7, -3.55); s.bezierCurveTo(-3.4, -3.75, -4.3, -4.5, -3.8, -5.3); s.bezierCurveTo(-3.2, -6.2, -1.2, -6.35, 0.3, -6.25); s.bezierCurveTo(2.3, -6.3, 4.1, -5.9, 4.1, -4.9); s.bezierCurveTo(4.05, -3.9, 2.4, -3.7, 1.4, -3.45); s.bezierCurveTo(0.7, -3.2, 0.32, -2.4, 0.27, -1.2); s.bezierCurveTo(0.34, 0.1, 0.8, 0.9, 1.75, 1.75); s.lineTo(1.6, 1.9); s.bezierCurveTo(0.9, 1.35, 0.5, 1, 0.26, 0.6); s.bezierCurveTo(0.2, 2.6, 0.2, 3.6, 0.3, 5.1);
  const m = new T.ShaderMaterial({ uniforms: { uT: U.t, uNaik: U.naik, uG: U.gas }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 p;uniform float uT,uNaik,uG;${GLSL}
void main(){float atas=uNaik+.08*sin(p.x*9.+uT*2.);if(p.y>atas){gl_FragColor=vec4(.055,.03,.028,1.);return;}
float naik=smoothstep(-4.,-2.,p.y);vec2 q=p*vec2(1.,mix(1.,.6,naik));q.y-=uT*mix(.06,.5+uG*1.2,naik);float a=fbm(q*1.5+fbm(q*2.3+uT*.12)*1.6),b=fbm(q*4.+4.);
vec3 c=mix(vec3(.42,.025,.01),vec3(1.,.24,.02),smoothstep(.25,.55,a));c=mix(c,vec3(1.,.72,.22),smoothstep(.55,.82,a*.75+b*.3));c+=vec3(.6,.4,.1)*smoothstep(.12,0.,atas-p.y);
for(int i=0;i<9;i++){float f=float(i),u=fract(uT*(.1+.05*h2(vec2(f,2.)))*(.6+uG)+h2(vec2(f,7.)));vec2 o=vec2((h2(vec2(f,1.))-.5)*mix(6.,.3,smoothstep(0.,.5,u)),mix(-6.,min(uNaik,5.),u));float d=length(p-o),r=.07+.09*h2(vec2(f,4.));c+=vec3(1.,.75,.35)*smoothstep(r,r*.7,d)*smoothstep(r*.45,r*.8,d)*(.25+uG*.7);}
gl_FragColor=vec4(c*(.95+.25*sin(uT*1.6)),1.);#include <colorspace_fragment>
}`.replace(';#include', ';\n#include') });
  const o = new T.Mesh(new T.ShapeGeometry(s, 40), m); o.position.z = 0.03; return o;
}
/** Asap dan lontaran batu pijar, seluruhnya dihitung kartu grafis. */
function asap(U, tex) {
  const n = 620, g = new T.BufferGeometry(), b = new Float32Array(n * 4); for (let i = 0; i < b.length; i++) b[i] = Math.random(); for (let i = 0; i < n; i++) b[i * 4] = 1 - i / n; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('b', new T.BufferAttribute(b, 4));
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: U.t, uA: U.asap, uTex: { value: tex }, uPx: U.px }, vertexShader: `attribute vec4 b;uniform float uT,uA,uPx;varying float vU,vK;varying vec2 vR;varying float vL;void main(){float u=fract(b.x+uT*mix(.045,.075,uA));vU=u;vL=b.w;float st=step(b.y,mix(.16,1.,uA));float tg=mix(3.2,9.5,uA);float y=5.2+tg*pow(u,.72);float ub=smoothstep(.55,1.,u);float s=mix(.18,.55,uA)+u*mix(.7,1.5,uA)+ub*ub*mix(.5,3.6,uA);float a=b.z*6.283+u*(2.+b.w*2.);vec3 p=vec3(cos(a)*s*sqrt(b.w)+u*u*mix(1.8,2.6,uA),y+(b.w-.5)*s*.7,sin(a)*s*sqrt(b.w));float uk=mix(.9,1.15,uA)*(.35+u*mix(1.5,2.6,uA)+ub*uA*1.2)*(.7+b.w*.6);vK=st*smoothstep(0.,.05,u)*smoothstep(1.,.7,u)*mix(.32,.92,uA);vR=vec2(cos(a),sin(a));vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=uk*uPx/-q.z;}`,
    fragmentShader: `uniform sampler2D uTex;uniform float uA;varying float vU,vK,vL;varying vec2 vR;void main(){vec2 c=gl_PointCoord-.5;c=mat2(1.,0.,0.,1.)*c;vec4 t=texture2D(uTex,c+.5);vec3 w=mix(vec3(.96),mix(vec3(.2,.17,.165),vec3(.52,.47,.45),vL*.6+vU*.5),uA);w*=.45+t.r*.85;w=mix(w,vec3(1.6,.5,.08)*t.r,uA*smoothstep(.13,0.,vU));gl_FragColor=vec4(w,t.a*vK);if(gl_FragColor.a<.01)discard;}` });
  const o = new T.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; return o;
}
function pijar(U) {
  const n = 420, g = new T.BufferGeometry(), b = new Float32Array(n * 4); for (let i = 0; i < b.length; i++) b[i] = Math.random(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('b', new T.BufferAttribute(b, 4));
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uT: U.t, uE: U.letus, uPx: U.px }, vertexShader: 'attribute vec4 b;uniform float uT,uE,uPx;varying float vU,vK;void main(){float d=1.3+b.w*1.1,u=fract(uT/d+b.x);float s=u*d;vU=u;float a=b.y*6.283,v=.5+b.z*1.9;vec3 p=vec3(cos(a)*v*s,5.2+(4.6+b.w*4.2)*s-4.6*s*s,sin(a)*v*s);vK=uE*step(b.x*.9,uE);vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=(.08+.14*b.z*b.z)*uPx/-q.z*(1.2-u*.6);}', fragmentShader: 'varying float vU,vK;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.05,d)*vK*smoothstep(1.,.75,vU);gl_FragColor=vec4(mix(vec3(1.,.8,.35),vec3(1.,.2,.03),vU)*1.6,a);}' });
  const o = new T.Points(g, m); o.frustumCulled = false; o.renderOrder = 6; return o;
}
/** Tajuk pohon: bergerumbul, gelap di bawah dan terang di pucuk. */
function rimbun() {
  const g = new T.IcosahedronGeometry(1, 2), p = g.attributes.position, w = new Float32Array(p.count * 3), G = Array.from({ length: 15 }, (_, i) => { const y = 1 - (i + 0.5) / 7.5, r = Math.sqrt(1 - y * y), a = i * 2.4; return new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); }), v = new T.Vector3(), d = new T.Vector3(), n = new T.Vector3();
  const jari = (q) => { let k = 0; for (const c of G) k = Math.max(k, q.dot(c)); return 0.66 + 0.4 * Math.sqrt(Math.max(0, 1 - ((1 - k) / 0.21) ** 1.3)); };
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const r = jari(v), e = 0.06; n.copy(v).multiplyScalar(r * 1.4); for (const s of ['x', 'y', 'z']) { d.copy(v); d[s] += e; n[s] -= (jari(d.normalize()) - r) / e * 0.8; } n.normalize(); g.attributes.normal.setXYZ(i, n.x, n.y, n.z); const t = jepit(0.34 + 0.42 * (v.y * 0.5 + 0.5) + (r - 0.66) * 0.95); w.set([t * 1.1, t * 1.08, t * 0.8], i * 3); p.setXYZ(i, v.x * r, v.y * r, v.z * r); }
  g.setAttribute('color', new T.BufferAttribute(w, 3)); return g;
}
function hutan(S, klip) {
  const A = [], acak = derau(31), M = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), c = new T.Color(); let i = 0;
  while (A.length < 1000 && i < 14000) { const x = (acak(i * 1.37, 3, 1) * 2 - 1) * 10, z = (acak(9, i * 1.91, 1) * 2 - 1) * 10; i++; const h = tinggi(x, z), r = Math.hypot(x, z), a = Math.atan2(z, x); if (h < 0.42 || h > 3.1 || Math.hypot(tinggi(x + 0.15, z) - h, tinggi(x, z + 0.15) - h) > 0.2) continue; if (RUMAH.some(([p, s]) => Math.hypot(p - x, s - z) < 1.05)) continue; if (Math.abs(z) < 0.16) continue; if (SALURAN.some(([s, j]) => { const d = a - s; return r < j + 1 && Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) * r < 0.55; })) continue; A.push([x, h, z, 0.13 + D(x * 5, z * 5, 1) * 0.2]); }
  const tajuk = new T.InstancedMesh(rimbun(), new T.MeshStandardMaterial({ roughness: 0.95, envMapIntensity: 0.25, vertexColors: true, clippingPlanes: klip }), A.length); tajuk.castShadow = tajuk.receiveShadow = true;
  A.forEach(([x, y, z, s], k) => { e.set(k, k * 2.1, 0); M.compose(new T.Vector3(x, y + s * 0.75, z), q.setFromEuler(e), new T.Vector3(s, s * (1 + (k % 5) * 0.12), s)); tajuk.setMatrixAt(k, M); tajuk.setColorAt(k, c.set(['#4C9A3E', '#63AE48', '#37803A', '#86BC4A', '#3F8F4C'][k % 5])); }); S.add(tajuk);
  // Pohon kelapa di pantai
  const daun = new T.PlaneGeometry(0.11, 0.56, 1, 5); { const p = daun.attributes.position; for (let k = 0; k < p.count; k++) { const u = (p.getY(k) + 0.28) / 0.56; p.setXYZ(k, p.getX(k) * (1 - u * 0.75) * (u < 0.1 ? 0.4 : 1), 0.07 * Math.sin(u * 2.2) - u * u * 0.24, u * 0.52); } daun.computeVertexNormals(); }
  const mb = new T.MeshStandardMaterial({ color: '#8A6A48', roughness: 0.9, clippingPlanes: klip }), md = new T.MeshStandardMaterial({ color: '#4DA345', roughness: 0.8, side: T.DoubleSide, clippingPlanes: klip }), P = []; for (let k = 0; k < 900 && P.length < 46; k++) { const a = k * 2.399, r = 6.4 + (k % 37) / 9, x = Math.cos(a) * r, z = Math.sin(a) * r, h = tinggi(x, z); if (h > 0.1 && h < 0.34 && Math.abs(z) > 0.3) P.push([x, h, z, a]); }
  const bt = new T.InstancedMesh(new T.CylinderGeometry(0.018, 0.034, 0.8, 6).translate(0, 0.4, 0), mb, P.length), dn = new T.InstancedMesh(daun, md, P.length * 8); bt.castShadow = dn.castShadow = true; const satu = new T.Vector3(1, 1, 1);
  P.forEach(([x, y, z, a], k) => { const cx = Math.cos(a) * 0.2, cz = Math.sin(a) * 0.2; q.setFromEuler(e.set(Math.sin(a) * 0.24, 0, -Math.cos(a) * 0.24)); M.compose(new T.Vector3(x, y - 0.03, z), q, satu); bt.setMatrixAt(k, M); for (let d = 0; d < 8; d++) { q.setFromEuler(e.set(0, d * 0.785 + k, 0)); M.compose(new T.Vector3(x + cx * 0.93, y + 0.74, z + cz * 0.93), q, satu); dn.setMatrixAt(k * 8 + d, M); } }); S.add(bt, dn);
}
const RUMAH = [[6.2, -2.4], [6.9, -1.7], [6.6, -3.2], [5.7, -3.1], [7.2, -2.6], [-5.9, 4.1], [-6.5, 3.4], [-5.4, 4.9], [-6.6, 4.4]];
function desa(S, klip) {
  const dd = new T.MeshStandardMaterial({ color: '#F6EAD2', roughness: 0.8, clippingPlanes: klip }), at = new T.MeshStandardMaterial({ color: '#C8502E', roughness: 0.75, clippingPlanes: klip }), jd = new T.MeshStandardMaterial({ color: '#5A3A22', clippingPlanes: klip }); const atap = new T.CylinderGeometry(0.02, 0.34, 0.24, 4).rotateY(Math.PI / 4);
  RUMAH.forEach(([x, z], i) => { const g = new T.Group(), h = Math.min(tinggi(x, z), tinggi(x + 0.2, z), tinggi(x, z + 0.2), tinggi(x - 0.2, z), tinggi(x, z - 0.2)); const b = new T.Mesh(new T.BoxGeometry(0.38, 0.3, 0.32), dd), a = new T.Mesh(atap, at), p = new T.Mesh(new T.BoxGeometry(0.09, 0.16, 0.01), jd); b.position.y = 0.15; a.position.y = 0.42; a.scale.set(1.05, 1, 0.95); p.position.set(0, 0.09, 0.165); b.castShadow = a.castShadow = b.receiveShadow = true; g.add(b, a, p); g.position.set(x, h + 0.02, z); g.rotation.y = i * 0.7; S.add(g); });
}
const STATUS = [['Normal', '#2E9A57', 'Gunungnya tenang.'], ['Waspada', '#E0A800', 'Gas mulai terkumpul.'], ['Siaga', '#E8721C', 'Magma naik, tanah sering bergetar.'], ['Awas', '#D8321D', 'Gunungnya meletus. Semua harus menjauh.']];

export function pasang(p) {
  const N = { belah: false, gas: 0, ketuk: null, letus: false }, U = { t: { value: 0 }, lava: { value: 0 }, panas: { value: 0.12 }, naik: { value: -2.6 }, gas: { value: 0 }, asap: { value: 0 }, letus: { value: 0 }, px: { value: 800 } }, potong = new T.Plane(new T.Vector3(0, 0, -1), L + 0.1), klip = [potong]; let getar = 0;
  p.innerHTML = `<div class="kartu3" role="status" hidden></div><div class="alat3"><button type="button" class="tb kedua kecil" data-a="belah" aria-pressed="false">Belah gunung</button><label class="geser3">Tekanan gas<input type="range" min="0" max="100" value="0" data-gas></label><span class="status3" data-status></span></div>`;
  const W = dunia(p, { label: 'Pulau dengan gunung api', paparan: 0.86, kamera: { th: 0.5, ph: 1.2, r: 26, pusat: new T.Vector3(0, 2.2, 0), minR: 11, maksR: 34, minPh: 0.35, maksPh: 1.5 }, langkah: (dt, t) => gerak(dt, t) }), { S } = W;
  const langit = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { uG: { value: 0 } }, vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 v;uniform float uG;void main(){float k=smoothstep(-.55,.6,v.y);vec3 c=mix(vec3(.72,.91,.95),vec3(.16,.52,.82),smoothstep(-.02,.5,v.y));vec3 g=mix(vec3(.62,.3,.2),vec3(.09,.08,.13),smoothstep(-.4,.45,v.y));gl_FragColor=vec4(mix(c,g,uG),1.);\n#include <colorspace_fragment>\n}` }); S.add(new T.Mesh(new T.SphereGeometry(150, 24, 16), langit));
  const surya = new T.DirectionalLight('#FFF1D6', 2.5); surya.position.set(-9, 15, 10); surya.castShadow = true; surya.shadow.mapSize.set(2048, 2048); Object.assign(surya.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 45 }); surya.shadow.bias = -0.0006; surya.shadow.normalBias = 0.04; const hemi = new T.HemisphereLight('#CFEFFF', '#5A4A38', 0.45); S.add(surya, hemi); const bara = new T.PointLight('#FF6A1E', 0, 16, 1.6); bara.position.set(0, 6.6, 0.4); S.add(bara);
  const tn = tanah(U); tn.m.clippingPlanes = klip; tn.o.castShadow = tn.o.receiveShadow = true; S.add(tn.o);
  const Dn = derau(12), nr = kertas(256, 256, titikan(256, 256, (u, v) => { const f = (a, b) => { const x = a * Math.PI * 2, y = b * Math.PI * 2; let s = 0; for (let i = 0; i < 16; i++) { const q = [[3, 1], [2, 4], [-3, 4], [5, 2], [1, -6], [6, -3], [-5, 5], [4, 7], [8, 1], [-7, 4], [3, 9], [9, -5], [-2, 10], [11, 3], [-8, 8], [6, 11]][i]; s += Math.sin(x * q[0] + y * q[1] + i * 1.7 + Math.sin(x * ((i % 3) + 1) - y * ((i % 2) + 1) + i) * 0.9) / (1.4 + i * 0.32); } return s; }, k = 1 / 256; return [128 + (f(u + k, v) - f(u - k, v)) * 130, 128 + (f(u, v + k) - f(u, v - k)) * 130, 255]; }), { ulang: [3, 3], warna: false }); void Dn;
  const mAir = new T.MeshStandardMaterial({ color: '#04647C', roughness: 0.32, metalness: 0, transparent: true, opacity: 0.8, normalMap: nr, normalScale: new T.Vector2(0.3, 0.3), envMapIntensity: 0.3, clippingPlanes: klip }), laut = new T.Mesh(new T.PlaneGeometry(L * 2, L * 2).rotateX(-Math.PI / 2), mAir); laut.receiveShadow = true; S.add(laut);
  // Laut lepas sampai ke cakrawala. Memudar saat pulaunya dibelah, supaya bagian dalam tanah terlihat.
  const lepas = new T.Mesh(new T.PlaneGeometry(290, 290).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: U.t, uB: { value: 1 }, uG: langit.uniforms.uG, uN: { value: nr } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 p;uniform float uT,uB,uG;uniform sampler2D uN;void main(){float r=length(p.xz),j=distance(p,cameraPosition);vec2 a=texture2D(uN,p.xz*.11+uT*.006).xy+texture2D(uN,p.zx*.037-uT*.004).xy-1.;float h=dot(a,vec2(.6,.8)),d=smoothstep(140.,24.,j);
vec3 c=mix(vec3(.24,.74,.75),mix(vec3(.10,.56,.66),vec3(.05,.36,.56),smoothstep(11.,34.,r)),smoothstep(8.,13.,r));c+=(h*.16+pow(max(0.,h),3.)*.5)*d;c=mix(c,c*vec3(.5,.36,.36)+vec3(.05,.01,0.),uG);c=mix(c,mix(vec3(.87,.96,.98),vec3(.80,.60,.52),uG),smoothstep(34.,116.,j));float s=max(abs(p.x),abs(p.z));gl_FragColor=vec4(c,mix(.62,1.,smoothstep(9.,11.8,s))*uB*smoothstep(136.,116.,j));}` })); lepas.position.y = 0.012; lepas.renderOrder = 1; S.add(lepas);
  // Dinding balok pulau, dan penampang tengah yang terlihat saat dibelah
  const mUtama = new T.MeshStandardMaterial({ map: lapisan(true), roughness: 1, envMapIntensity: 0.4, side: T.DoubleSide }), mSisi = new T.MeshStandardMaterial({ map: lapisan(false), roughness: 1, envMapIntensity: 0.4, side: T.DoubleSide, clippingPlanes: klip }), mAirSisi = new T.MeshStandardMaterial({ color: '#1C9DB3', transparent: true, opacity: 0.62, roughness: 0.1, side: T.DoubleSide, clippingPlanes: klip });
  const penuh = dinding((x) => penampang(0, x), mUtama), isi = magma(U), airDepan = dinding((x) => penampang(0, x), new T.MeshStandardMaterial({ color: '#1C9DB3', transparent: true, opacity: 0.62, roughness: 0.1, side: T.DoubleSide }), true), dalam = new T.Group(); dalam.add(penuh, isi, airDepan); S.add(dalam);
  [[0, L, 0, (x) => penampang(L, x)], [Math.PI, -L, 0, (x) => penampang(-L, -x)], [Math.PI / 2, 0, L, (x) => penampang(-x, L)], [-Math.PI / 2, 0, -L, (x) => penampang(x, -L)]].forEach(([ry, z, x, f]) => { const a = dinding(f, mSisi), b = dinding(f, mAirSisi, true); for (const o of [a, b]) { o.rotation.y = ry; o.position.set(x, 0, z); S.add(o); } });
  hutan(S, klip); desa(S, klip);
  const tex = gumpal(), kabut = asap(U, tex), api = pijar(U); S.add(kabut, api);
  const awan = Array.from({ length: 9 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false, color: new T.Color(1.5, 1.52, 1.55) })); const a = i * 0.7 + (i % 3) * 0.3; s.position.set(Math.cos(a) * (9 + (i % 3)), 5.6 + (i % 4) * 0.5, -5 - Math.abs(Math.sin(a)) * 6); s.scale.set(5 + (i % 3) * 1.4, 2 + (i % 2) * 0.7, 1); S.add(s); return s; });
  // Titik yang bisa diketuk di penampang
  const BAGIAN = [['dapur', 'Dapur magma', 'Tempat batuan cair yang sangat panas berkumpul.', new T.Vector3(0, -5, 0.2), 'Bagian paling bawah'], ['pipa', 'Pipa kepundan', 'Saluran tempat magma naik ke puncak.', new T.Vector3(0, -0.6, 0.2), 'Saluran di tengah'], ['kawah', 'Kawah', 'Lubang di puncak, tempat gas dan lava keluar.', new T.Vector3(0, 5.5, 0.2), 'Lubang di puncak']];
  const kartu = $('.kartu3', p); for (const [id, nama, ket, v, aria] of BAGIAN) { const b = document.createElement('button'); b.type = 'button'; b.dataset.titik = id; b.setAttribute('aria-label', aria); b.addEventListener('click', () => { N.ketuk = id; b.textContent = nama; b.classList.add('buka'); kartu.hidden = false; kartu.innerHTML = `<b>${nama}</b>${ket}`; ubah(); }); W.titik(b, v, () => N.belah && potong.constant < 0.6); }
  const ubah = () => { p.dispatchEvent(new CustomEvent('lab-ubah')); W.minta(); };
  const tingkat = () => (N.letus ? 3 : N.gas >= 65 ? 2 : N.gas >= 30 ? 1 : 0);
  let lamaPotong = 0, bayangan = 3; W.R.shadowMap.autoUpdate = false; let tkt = -1; const tulis = () => { const k = tingkat(), [a, w] = STATUS[k], s = $('[data-status]', p); if (k !== tkt) { tkt = k; s.innerHTML = `<i style="background:${w}"></i>Status: ${a}`; } const b = $('[data-a=belah]', p); b.textContent = N.belah ? 'Tutup gunung' : 'Belah gunung'; b.setAttribute('aria-pressed', N.belah); $('[data-gas]', p).value = N.gas; W.label(`Pulau dengan gunung api${N.belah ? ', bagian depannya dibelah' : ''}. Status ${a}. ${STATUS[k][2]}`); };
  const belah = (x) => { N.belah = x; W.K.th = x ? 0.12 : 0.5; W.K.ph = x ? 1.36 : 1.2; W.K.pusat.set(0, x ? (W.C.aspect < 0.8 ? -0.6 : -1.1) : 2.2, 0); W.K.r = x ? 29 : 26; if (!x) kartu.hidden = true; tulis(); ubah(); };
  p.addEventListener('click', (e) => { if (e.target.closest('[data-a=belah]')) belah(!N.belah); });
  p.addEventListener('input', (e) => { if (!e.target.matches('[data-gas]')) return; N.gas = Number(e.target.value); if (N.gas >= 95 && !N.letus) { N.letus = true; bunyi.letus(); getar = 1; W.K.pusat.y = N.belah ? 0.6 : 2.8; } else if (N.gas < 70 && N.letus) { N.letus = false; W.K.pusat.y = N.belah ? -1.1 : 2.2; } tulis(); ubah(); });
  function gerak(dt, t) {
    const k = (x) => 1 - Math.exp(-dt * x), g = N.gas / 100, l = N.letus ? 1 : 0; U.t.value = t; U.px.value = W.R.domElement.height * 1.45; potong.constant += ((N.belah ? 0 : L + 0.1) - potong.constant) * k(diamSaja() ? 60 : 2.6); dalam.visible = potong.constant < L - 0.2; lepas.material.uniforms.uB.value = halus(L * 0.72, L, potong.constant); lepas.visible = lepas.material.uniforms.uB.value > 0.01;
    U.gas.value += (g - U.gas.value) * k(3); U.naik.value += ((l ? 5.3 : -2.6 + 7.2 * g) - U.naik.value) * k(l ? 5 : 1.8); U.panas.value += ((0.12 + 0.6 * g * g + l * 0.7) - U.panas.value) * k(2); U.asap.value += ((l ? 1 : g * g * 0.35) - U.asap.value) * k(l ? 1.6 : 0.8); U.letus.value += (l - U.letus.value) * k(l ? 6 : 1.4); W.R.shadowMap.needsUpdate = Math.abs(potong.constant - lamaPotong) > 0.01 || bayangan-- > 0; lamaPotong = potong.constant; U.lava.value += ((l ? 1 : 0) - U.lava.value) * (l ? k(0.32) : k(0.5));
    langit.uniforms.uG.value += (l * 0.8 - langit.uniforms.uG.value) * k(0.9); const gl = langit.uniforms.uG.value; surya.intensity = 2.5 - gl * 1.5; hemi.intensity = 0.45 - gl * 0.2; bara.intensity = (g * g * 14 + l * 150) * (0.85 + 0.15 * Math.sin(t * 17) * Math.sin(t * 7)); getar *= 1 - 0.55 * dt; W.guncang(l * (0.05 + getar * 0.3) + (g > 0.65 && !l ? 0.03 : 0));
    nr.offset.set(t * 0.012, t * 0.008); awan.forEach((s, i) => { s.position.x += dt * 0.09 * (1 + (i % 3) * 0.3); if (s.position.x > 14) s.position.x = -14; s.material.opacity = 0.72 - gl * 0.5; });
  }
  tulis();
  const atur = (gas, b) => { N.gas = gas; N.letus = false; belah(b); };
  return { bersih: () => W.bersih(), dunia: W, zum: W.dekat, siap: () => { N.ketuk = null; atur(0, false); }, tugas: [
    { teks: 'Pulau ini punya gunung api. Kamu tahu isinya? Tekan <b>Belah gunung</b>, yuk.', oto: true, cek: () => (N.belah ? { kata: 'Di dalamnya ada batuan cair yang sangat panas. Namanya magma.' } : 'Tekan tombol Belah gunung dulu.') },
    { teks: 'Magma berkumpul di dapur magma. Ketuk titik yang menunjukkan dapur magma.', oto: true, siap: () => { N.ketuk = null; if (!N.belah) belah(true); }, cek: () => (N.ketuk === 'dapur' ? { kata: 'Letaknya jauh di bawah gunung.' } : 'Cari tempat magma paling banyak berkumpul, di bagian bawah.') },
    { teks: 'Gas di dalam magma mendorong ke atas. Naikkan tekanan gasnya sampai gunungnya meletus!', oto: true, tunda: 3200, cek: () => (N.letus ? { kata: 'Tekanan gas mendorong magma keluar lewat kawah.' } : 'Tekanannya belum cukup. Geser sampai penuh.') },
    { teks: 'Batuan cair yang sudah keluar ke permukaan namanya …', opsi: ['lava', 'magma', 'gempa'], benar: 0, jelas: 'Di dalam bumi namanya magma. Setelah keluar, namanya lava.' },
    { teks: 'Statusnya sekarang Awas. Warga desa sebaiknya …', opsi: ['menjauh dan mengikuti arahan petugas', 'mendekat untuk memotret', 'berteduh di dekat sungai dari puncak'], benar: 0, jelas: 'Di Indonesia, status gunung api ditetapkan oleh PVMBG. Lembah dan sungai dari puncak berbahaya karena bisa dilewati awan panas dan lahar.' }] };
}
