// Dua tempat berdiri di lab gerhana: pantai di Bumi dan permukaan Bulan.
import { T, GLSL, derau, halus, jepit, kertas } from './panggung.js';
import { V, acak, gumpalan } from './dalam.js';

const RAD = Math.PI / 180, TINGGI = 27 * RAD, ARAH = V(0, Math.sin(TINGGI), -Math.cos(TINGGI)), KANAN = V(1, 0, 0), ATAS = V(0, Math.cos(TINGGI), Math.sin(TINGGI));
/** Berapa bagian Matahari yang masih terlihat kalau tertutup cakram berjari-jari r sejauh s (jari-jari Matahari = 1). */
export function sisaSurya(s, r) { if (s >= 1 + r) return 1; if (s <= r - 1) return 0; if (s <= 1 - r) return 1 - r * r; const a = Math.acos(jepit((s * s + 1 - r * r) / (2 * s), -1, 1)), b = Math.acos(jepit((s * s + r * r - 1) / (2 * s * r), -1, 1)); return 1 - (a + r * r * b - s * Math.sin(a)) / Math.PI; }
/** Kepala bisa menoleh, badan tetap di tempat. */
function mata(C, y0, dasar, bebas = 0.9) { const k = { y: 0, p: dasar }, n = { y: 0, p: dasar }; let bebasPutar = false; return { /** Menaruh benda langitnya di ketinggian layar tertentu (0 atas, 1 bawah), selama anak belum menoleh sendiri. */ taruh(q) { if (bebasPutar) return; dasar = k.p = TINGGI - Math.atan((1 - 2 * q) * Math.tan(C.fov * RAD / 2)); }, putar(dx, dy) { bebasPutar = true; k.y = jepit(k.y + dx * 0.003, -bebas, bebas); k.p = jepit(k.p + dy * 0.003, dasar - 0.35, dasar + 0.35); }, lihat(q) { dasar = q; n.y = k.y = 0; n.p = k.p = q; }, langkah(dt) { const q = 1 - Math.exp(-dt * 6); n.y += (k.y - n.y) * q; n.p += (k.p - n.p) * q; C.position.set(0, y0, 0); C.lookAt(-Math.sin(n.y) * Math.cos(n.p), y0 + Math.sin(n.p), -Math.cos(n.y) * Math.cos(n.p)); } }; }
const buang = (S) => S.traverse((o) => { o.geometry?.dispose?.(); for (const m of [].concat(o.material || [])) m.dispose?.(); });
const lensa = (C, M, lebar) => { let dulu = null; return (w, h) => { C.aspect = w / h; const tegak = C.aspect < 0.8; C.fov = tegak ? 62 : 48; C.updateProjectionMatrix(); if (tegak !== dulu) { dulu = tegak; M.lihat(tegak ? 0.43 : lebar); } }; };

/** Pantai. keadaan: 'surya' (siang, Matahari dan Bulan) atau 'bulan' (malam, Bulan dan bayangan Bumi atau fasenya). */
export function pantai({ bulan }) {
  const S = new T.Scene(), C = new T.PerspectiveCamera(50, 1, 0.1, 200), R = 0.088, U = { uM: { value: ARAH }, uB: { value: V(0, 1, 0) }, uR: { value: R }, uG: { value: 1 }, uK: { value: 0 }, uT: { value: 0 }, uMal: { value: 0 }, uPeta: { value: bulan }, uF: { value: V(0, 0, 1) }, uBay: { value: new T.Vector2(9, 9) }, uL: { value: 1 }, uTotal: { value: 0 }, uGaris: { value: 0 } }, r = 1.075;
  S.add(new T.Mesh(new T.SphereGeometry(100, 48, 32), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: U, vertexShader: 'varying vec3 vD;void main(){vD=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 vD;uniform vec3 uM,uB,uF;uniform vec2 uBay;uniform float uR,uG,uK,uT,uMal,uL,uTotal,uGaris;uniform sampler2D uPeta;${GLSL}
vec2 lok(vec3 d,vec3 D,float R){vec3 r=normalize(cross(D,vec3(0.,1.,0.)));return dot(d,D)>0.?vec2(dot(d,r),dot(d,cross(r,D)))/R:vec2(99.);}
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float bintang(vec3 d){vec3 p=d*70.,i=floor(p),f=fract(p)-.5;float k=h3(i);vec3 o=(vec3(h3(i+7.),h3(i+13.),h3(i+29.))-.5)*.5;return step(.965,k)*smoothstep(.16,.0,length(f-o))*(.4+.6*h3(i+3.))*(.75+.25*sin(uT*2.+k*900.));}
vec3 langit(vec3 d){float h=max(0.,d.y);vec3 m=mix(vec3(.045,.062,.15),vec3(.008,.013,.045),pow(h,.5));if(uMal>.5)return m*.8+uL*vec3(.035,.055,.11)*(1.1-h);
vec3 s=mix(vec3(.42,.70,.95),vec3(.03,.19,.66),pow(h,.55));s=mix(m*1.15,s,pow(uG,.55));float g=1.-smoothstep(0.,.3,uG);return s+vec3(1.,.40,.13)*exp(-h*8.5)*.62*g+vec3(.45,.20,.38)*exp(-h*4.2)*.07*g;}
void main(){vec3 d=normalize(vD);float az=atan(d.x,-d.z),terang=uMal>.5?.05+.10*uL:.045+.955*pow(uG,.6);vec3 c;
if(d.y<0.){float t=1.6/max(.012,-d.y);vec2 p=d.xz*t;float n=fbm(p*vec2(.7,1.5)+vec2(uT*.12,uT*.35))-.5,n2=fbm(p*vec2(2.6,6.)+vec2(-uT*.3,uT*.8));vec3 e=normalize(vec3(d.x+n*.12,-d.y+.02+abs(n)*.22,d.z));c=langit(e)*vec3(.42,.62,.70)+vec3(.0,.05,.06)*terang;
float az0=atan(uM.x,-uM.z),l=exp(-pow((az-az0)*(5.5-2.5*smoothstep(0.,.35,-d.y)),2.));float cah=uMal>.5?uL*.9:uG*1.5+uTotal*.28;c+=(uMal>.5?mix(vec3(.9,.35,.18),vec3(.8,.88,1.),smoothstep(.05,.5,uL)):vec3(1.,.93,.78))*l*smoothstep(.55,.78,n2)*cah*(1.-smoothstep(.2,.55,-d.y)*.6);}
else{c=langit(d);float gel=uMal>.5?1.-uL*.75:1.-smoothstep(0.,.05,uG);c+=vec3(.9,.95,1.)*bintang(d)*gel*smoothstep(.02,.2,d.y);
vec2 cp=d.xz/(d.y+.16);float aw=smoothstep(.52,.8,fbm(cp*1.1+vec2(uT*.008,3.)))*smoothstep(.03,.12,d.y)*smoothstep(.75,.25,d.y);
if(uMal<.5){vec2 q=lok(d,uM,uR),q2=lok(d,uB,uR*${r.toFixed(3)});float a=length(q),b=length(q2),tutup=smoothstep(1.012,.99,b);vec3 dasar=c;vec2 u=normalize(q+1e-5);
float n=fbm(u*2.4+4.),n1=fbm(u*7.+9.),pj=mix(1.5,3.1,pow(abs(u.x),1.5))*(.65+.7*n);float ko=(pow(max(1.,a),-5.)*1.15+.42*exp(-(a-1.)*4.2/pj)*(.25+1.5*n1*n1))*uTotal;c+=vec3(.86,.92,1.)*ko*smoothstep(.96,1.02,a);
float pr=smoothstep(.70,.86,fbm(u*3.6+21.))*smoothstep(1.13+.05*n1,1.05,a);c+=vec3(1.,.22,.32)*pr*1.6*uTotal;
if(a<1.02)c=mix(c,vec3(1.,.95,.82)*3.2,smoothstep(1.01,.99,a));c=mix(c,dasar*.45,tutup*(a<1.02||uTotal>.0?1.:0.));c=mix(c,vec3(1.)*max(c,c*1.2),uGaris*smoothstep(.05,.0,abs(b-1.))*.6);
float sil=pow(uG,.45);c=mix(c,vec3(1.,.97,.9)*3.4,min(1.,sil*1.5)*smoothstep(2.1,.9,a));c+=vec3(1.,.95,.84)*sil*.9/(1.+a*a*.35);
vec2 pm=lok(uB,uM,uR),e=-normalize(pm+vec2(1e-4,0.));float cin=smoothstep(0.,.0015,uG)*(1.-smoothstep(.012,.10,uG)),j=length(q-e);vec2 s=abs(q-e);c+=vec3(1.,.97,.9)*cin*(2.6*exp(-j*5.)+.35/(1.+j*j*5.)+.9*exp(-s.y*26.)*exp(-s.x*1.7)+.5*exp(-s.x*26.)*exp(-s.y*2.4));
c=mix(c,vec3(1.)*(terang*.95+.02)+vec3(1.,.4,.15)*.10*(1.-smoothstep(0.,.3,uG)),aw*.62*smoothstep(1.2,3.,a));}
else{float RB=uR*1.45;vec2 q=lok(d,uM,RB);float a=length(q);vec3 warna=mix(vec3(.95,.36,.16),vec3(.8,.88,1.),smoothstep(.05,.5,uL));c+=warna*(.18+uL*.55)*.55/(1.+a*a*1.3);
if(a<1.01){vec3 n=vec3(q,sqrt(max(0.,1.-a*a)));vec2 uv=vec2(.5+atan(n.x,n.z)/6.28318,.5+asin(clamp(n.y,-1.,1.))/3.14159);vec3 t=pow(texture2D(uPeta,uv).rgb,vec3(1.25))*2.1;float cahaya=pow(max(0.,dot(n,uF)),.55);float ds=length(q-uBay),pen=mix(.38,1.,smoothstep(2.62,4.6,ds)),um=smoothstep(2.72,2.50,ds);vec3 merah=mix(vec3(.62,.13,.035),vec3(1.05,.42,.18),pow(clamp(ds/2.6,0.,1.),2.))*(.42+.62*uTotal);merah+=vec3(.12,.22,.30)*smoothstep(2.05,2.6,ds)*(1.-uTotal*.6);
vec3 m=t*cahaya*mix(vec3(1.02,.98,.90)*pen*1.05,merah,um);c=mix(c,m+vec3(.01,.014,.03),smoothstep(1.005,.985,a));}
c=mix(c,vec3(.10,.13,.22)*(.3+uL),aw*.35*smoothstep(1.1,2.6,a));}
float bk=.012+.085*pow(fbm(vec2(az*2.6+3.,1.7)),1.6)*smoothstep(.12,.55,abs(az+.04));if(d.y<bk){float k=smoothstep(0.,.07,d.y);c=mix(vec3(.20,.42,.48),vec3(.16,.40,.30),k)*(.75+.5*fbm(vec2(az*40.,d.y*160.)))*terang+langit(vec3(d.x,.03,d.z))*.16;}}
if(uK>.001){vec2 q=lok(d,uM,uR),q2=lok(d,uB,uR*${r.toFixed(3)});float a=length(q),z=sqrt(max(0.,1.-a*a));vec3 k=vec3(1.,.50,.10)*(.55+.75*z)*smoothstep(1.01,.985,a)*smoothstep(.988,1.012,length(q2));k+=vec3(1.,.42,.08)*.10*uG*exp(-max(0.,a-1.)*3.);c=mix(c,k,uK);}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })));
  // Pasir, batu, dan pohon kelapa
  const D = derau(8), pasir = kertas(256, 256, (c) => { const I = c.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const k = 0.86 + (D((i % 256) / 20, (i >> 8) / 20) - 0.5) * 0.3 + (Math.random() - 0.5) * 0.1; I.data.set([232 * k, 206 * k, 158 * k, 255], i * 4); } c.putImageData(I, 0, 0); }, { ulang: [7, 3] });
  const g = new T.PlaneGeometry(60, 9, 120, 30).rotateX(-Math.PI / 2), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i); q.setY(i, -0.32 + 0.5 * halus(-4.5, 4, z + Math.sin(x * 0.35) * 0.7) + (D(x * 0.6 + 40, z * 0.8 + 9) - 0.5) * 0.18); } g.computeVertexNormals(); const pantaiM = new T.Mesh(g, new T.MeshStandardMaterial({ map: pasir, roughness: 0.95 })); pantaiM.position.set(0, 0, -5.4); S.add(pantaiM);
  const kayu = new T.MeshStandardMaterial({ color: '#8A6238', roughness: 0.9 }), daun = new T.MeshStandardMaterial({ color: '#3F9A46', roughness: 0.6, side: T.DoubleSide }), pelepah = [];
  const helai = (() => { const n = 26, a = [], x = []; const L = 2.1; for (let i = 0; i <= n; i++) { const u = i / n, px = u * L, py = 0.42 * Math.sin(u * 2.2) - 1.15 * u * u; a.push(px, py, 0); } for (let i = 1; i < n; i++) for (const s of [-1, 1]) { const u = i / n, l = 0.62 * Math.sin(Math.PI * Math.pow(u, 0.65)) + 0.06, b = a.length / 3, px = a[i * 3], py = a[i * 3 + 1]; a.push(px - 0.035, py, 0, px + 0.045, py + 0.01, 0, px + 0.26, py - 0.24 * l - 0.12, s * l); x.push(b, b + 1, b + 2); } const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(new Float32Array(a), 3)); o.setIndex(x); o.computeVertexNormals(); return o; })();
  for (const [x, z, h, m] of [[-4.5, -6.6, 3.5, 0.5], [-6.4, -8, 4.4, 0.6], [5.4, -7.6, 3.3, -0.7]]) { const k = new T.CatmullRomCurve3([V(x, -0.1, z), V(x + m * 0.12, h * 0.35, z), V(x + m * 0.45, h * 0.72, z), V(x + m, h, z)]), b = new T.Mesh(new T.TubeGeometry(k, 40, 0.1, 9), kayu); S.add(b); for (let i = 0; i < 11; i++) { const o = new T.Mesh(helai, daun), y = (i / 11) * Math.PI * 2 + x; o.position.set(x + m, h, z); o.rotation.set(0, y, 0.15 + (i % 3) * 0.24); S.add(o); pelepah.push({ o, z: o.rotation.z, f: i }); } for (let i = 0; i < 4; i++) { const o = new T.Mesh(new T.SphereGeometry(0.15, 14, 10), kayu); o.position.set(x + m + Math.cos(i * 1.7) * 0.17, h - 0.17, z + Math.sin(i * 1.7) * 0.17); S.add(o); } }
  const batuM = new T.MeshStandardMaterial({ color: '#6F6B66', roughness: 0.95 }); for (const [x, z, s] of [[2.5, -5.2, 0.42], [3.2, -5.7, 0.62], [-1.75, -4.8, 0.22]]) { const o = new T.Mesh(gumpalan(s, x * 3, 0.2), batuM); o.position.set(x, -0.02, z); o.scale.y = 0.7; S.add(o); }
  const burung = Array.from({ length: 6 }, (_, i) => { const o = new T.Group(), m = new T.MeshBasicMaterial({ color: '#1B2430', side: T.DoubleSide }), s = [-1, 1].map((k) => { const x = new T.Shape(); x.moveTo(0, 0); x.quadraticCurveTo(k * 0.25, 0.1, k * 0.55, 0); x.quadraticCurveTo(k * 0.25, -0.02, 0, -0.09); const e = new T.Mesh(new T.ShapeGeometry(x), m); o.add(e); return e; }); S.add(o); return { o, s, f: i * 1.3, x: -14 + i * 1.5, y: 5.2 + (i % 3) * 0.55 }; });
  const H = new T.HemisphereLight('#BFDFFF', '#C9A878', 1), L = new T.DirectionalLight('#FFF3DC', 2); L.position.copy(ARAH).multiplyScalar(20); S.add(H, L); const M = mata(C, 1.6, 0.39);
  const N = { jenis: 'surya', x: 9, y: 0, kaca: 1, a: 180 }; let kini = 1, kaca = 0;
  return { S, C, ukuran: lensa(C, M, 0.35), putar: M.putar, taruh: M.taruh, N,
    /** Bagian cahaya yang tersisa: Matahari (0 sampai 1), atau cahaya Bulan. */
    sisa: () => (N.jenis === 'surya' ? sisaSurya(Math.hypot(N.x, N.y), r) : 1 - halus(1.6, 3.6, 5.2 - Math.hypot(N.x, N.y))),
    langkah(dt, t) {
      M.langkah(dt); U.uT.value = t; const siang = N.jenis === 'surya', s = siang ? sisaSurya(Math.hypot(N.x, N.y), r) : 1; kini += (s - kini) * (1 - Math.exp(-dt * 9)); if (Math.abs(kini - s) < 0.0004) kini = s; U.uG.value = kini; U.uMal.value = siang ? 0 : 1;
      if (siang) { U.uB.value.copy(ARAH).addScaledVector(KANAN, N.x * R).addScaledVector(ATAS, N.y * R).normalize(); U.uTotal.value = 1 - halus(0, 0.028, kini); U.uGaris.value = Math.abs(N.y) > 1.8 ? 1 : 0; kaca += ((N.kaca && kini > 0.0008 ? 1 : 0) - kaca) * (1 - Math.exp(-dt * 7)); U.uK.value = kaca; }
      else { kaca = U.uK.value = 0; const f = N.a * RAD, j = Math.hypot(N.x, N.y); U.uF.value.set(Math.sin(f), 0, -Math.cos(f)); U.uBay.value.set(N.x, N.y); U.uTotal.value = 1 - halus(1.55, 2.4, j); U.uL.value = (0.5 - 0.5 * Math.cos(f)) * (0.06 + 0.94 * halus(1.2, 3.8, j)); }
      const k = siang ? 0.03 + 0.97 * Math.pow(kini, 0.6) : 0.05 + 0.13 * U.uL.value, jingga = siang ? 1 - halus(0, 0.3, kini) : 0; H.intensity = (1.5 * k + 0.08) * (1 - kaca); H.color.set(siang ? '#BFDFFF' : '#8FB0FF').lerp(new T.Color('#FF8A4A'), jingga * 0.6); L.intensity = 2.3 * k * (1 - kaca); L.color.set(siang ? '#FFF3DC' : '#B9CCFF');
      for (const p of pelepah) p.o.rotation.z = p.z + Math.sin(t * 1.3 + p.f) * 0.035; for (const b of burung) { b.o.visible = siang && kaca < 0.5; const pulang = 1 - kini; b.x += dt * (0.9 + pulang * 2.6); if (b.x > 15) b.x = -15; b.o.position.set(b.x, b.y - pulang * 1.2 + Math.sin(t * 0.7 + b.f) * 0.3, -17); const f = Math.sin(t * (6 + pulang * 5) + b.f) * 0.7; b.s[0].rotation.y = f; b.s[1].rotation.y = -f; }
    },
    bersih: () => buang(S) };
}

/** Permukaan Bulan. bola(): bola Bumi yang sama seperti di luar angkasa, dengan pusat dan ukuran yang bisa diatur. */
export function permukaan({ bola, bintang, cahaya }) {
  const S = new T.Scene(), C = new T.PerspectiveCamera(50, 1, 0.1, 400), JAUH = 40, RB = 0.15, RM = 0.043; S.background = new T.Color('#010103'); S.add(bintang());
  const D = derau(31), kw = Array.from({ length: 70 }, () => { const r = 0.4 + Math.random() ** 3 * 4.2; return [acak(-34, 34), acak(-60, 1), r]; }).filter(([x, z, r]) => Math.hypot(x, z) > r + 2.2), tinggi = (x, z) => { let y = (D(x * 0.09 + 50, z * 0.09 + 50, 5) - 0.5) * 3.4 * halus(3, 26, Math.hypot(x, z)) + (D(x * 0.8 + 9, z * 0.8 + 9, 4) - 0.5) * 0.26 + 3.4 * halus(34, 58, -z) * D(x * 0.07 + 3, 7); for (const [a, b, r] of kw) { const d = Math.hypot(x - a, z - b) / r; if (d < 1.6) y += r * (d < 1 ? 0.24 * (d * d - 1) + 0.09 : 0.09 * (1 - (d - 1) / 0.6) ** 2); } return y; };
  const g = new T.PlaneGeometry(76, 70, 230, 230).rotateX(-Math.PI / 2).translate(0, 0, -30), q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, tinggi(q.getX(i), q.getZ(i))); g.computeVertexNormals(); const pasir = kertas(256, 256, (c) => { const I = c.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const k = 205 + (Math.random() - 0.5) * 46 + (D((i % 256) / 9, (i >> 8) / 9) - 0.5) * 60; I.data.set([k, k * 0.985, k * 0.955, 255], i * 4); } c.putImageData(I, 0, 0); }, { ulang: [26, 24] }), tanah = new T.MeshStandardMaterial({ map: pasir, bumpMap: pasir, bumpScale: 1.5, color: '#A9A6A2', roughness: 1 }); S.add(new T.Mesh(g, tanah));
  for (let i = 0; i < 46; i++) { const x = acak(-15, 15), z = acak(-26, -3), s = 0.05 + Math.random() ** 4 * 0.6; if (Math.abs(x) < 1 && z > -4) continue; const o = new T.Mesh(gumpalan(s, i * 1.7, 0.3, 1), tanah); o.position.set(x, tinggi(x, z) + s * 0.4, z); S.add(o); }
  const y0 = tinggi(0, 0) + 1.7, bumi = bola(); bumi.G.scale.setScalar(JAUH * RB); bumi.G.position.copy(ARAH).multiplyScalar(JAUH).add(V(0, y0, 0)); S.add(bumi.G); bumi.U.uSk.value = JAUH * RB; bumi.U.uPos.value.copy(bumi.G.position);
  const surya = new T.Mesh(new T.SphereGeometry(140 * RM, 40, 28), new T.MeshBasicMaterial({ color: new T.Color(6, 5.6, 4.9) })), sinar = cahaya([[0, 'rgba(255,250,235,1)'], [0.1, 'rgba(255,238,205,.6)'], [0.3, 'rgba(255,215,160,.16)'], [1, 'rgba(255,190,120,0)']], 90), korona = cahaya([[0, 'rgba(255,255,255,1)'], [0.2, 'rgba(230,236,255,.5)'], [0.5, 'rgba(190,205,255,.1)'], [1, 'rgba(160,190,255,0)']], 70); S.add(surya, sinar, korona);
  const L = new T.DirectionalLight('#fff', 3), H = new T.HemisphereLight('#90A8FF', '#101010', 0.05), P = new T.PointLight('#FFE9D0', 5, 14); P.position.set(0, y0 + 0.6, 0.4); S.add(L, H, P); const M = mata(C, y0, 0.37), d = V(), putih = new T.Color('#FFF6E8'), merah = new T.Color('#FF5A24');
  const N = { x: 0, y: 0, a: 180 }; let kini = 1;
  return { S, C, ukuran: lensa(C, M, 0.29), putar: M.putar, taruh: M.taruh, N, sisa: () => (Math.cos(N.a * RAD) < -0.9 ? sisaSurya(Math.hypot(N.x, N.y), RB / RM) : 1),
    langkah(dt, t, maju) {
      M.langkah(dt); const purnama = Math.cos(N.a * RAD) < -0.9, s = purnama ? sisaSurya(Math.hypot(N.x, N.y), RB / RM) : 1; kini += (s - kini) * (1 - Math.exp(-dt * 6)); const f = (N.a - 180) * RAD;
      d.copy(ARAH); if (purnama) d.addScaledVector(KANAN, N.x * RM).addScaledVector(ATAS, N.y * RM); else d.set(0, 0, 0).addScaledVector(ARAH, Math.cos(f)).addScaledVector(KANAN, -Math.sin(f)).addScaledVector(ATAS, 0.12); d.normalize();
      surya.position.copy(d).multiplyScalar(140).add(C.position); sinar.position.copy(d).multiplyScalar(136).add(C.position); korona.position.copy(surya.position); sinar.material.opacity = Math.pow(kini, 0.4); korona.material.opacity = 0.5 * (1 - kini); bumi.U.uS.value.copy(d); bumi.U.uCin.value = purnama ? 1 - halus(0.0, 0.5, kini) : 0; maju(bumi, t);
      L.position.copy(d).multiplyScalar(50); L.color.copy(merah).lerp(putih, halus(0, 0.4, kini)); L.intensity = 1.1 + 3.7 * kini; H.intensity = 0.05 + (1 - kini) * 0.1; H.color.set(kini < 0.2 ? '#FF7A4A' : '#90A8FF'); P.intensity = 2.4 + kini * 5; P.color.copy(L.color);
    },
    bersih: () => buang(S) };
}
