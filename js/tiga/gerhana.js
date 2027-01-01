// Gerhana: geser Bulan, lihat bayangannya, lalu berdiri di Bumi atau di Bulan.
import { $, $$ } from '../alat.js';
import { bunyi } from '../suara.js';
import { diamSaja } from '../gerak.js';
import { MODEL, NAMA, fase, keadaan, posisi } from '../lab/gerhana.js';
import { angkasa } from './angkasa.js';
import { T, GLSL, aset, derau, dunia, halus, jepit, kertas, titikan } from './panggung.js';
import { pantai, permukaan } from './gerhana-tempat.js';

const RAD = Math.PI / 180, JKT = [-4, 113], V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), putar360 = (a) => ((a % 360) + 360) % 360, beda = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
const KET = {
  surya: ['Matahari', 'Satu-satunya yang bersinar sendiri di sini. Aslinya, garis tengahnya sekitar 109 kali Bumi.'],
  bumi: ['Bumi', 'Sisi yang menghadap Matahari siang, sisi lainnya malam. Bumi juga punya bayangan panjang di belakangnya.'],
  bulan: ['Bulan', 'Tidak punya cahaya sendiri, hanya memantulkan cahaya Matahari. Seret Bulan untuk menggesernya.'],
};
/** Bagian cahaya Matahari yang sampai ke titik q, kalau ada bola b berjari-jari r di depannya. */
const TEDUH = `float teduh(vec3 q,vec3 S,float R,vec3 b,float r){vec3 l=S-q,o=b-q;float dl=length(l),d=length(o);if(dot(l,o)<0.||d>dl)return 1.;float a=R/dl,c=r/d,s=length(cross(l/dl,o/d)),k=min(1.,c/a);return 1.-k*k*(1.-smoothstep(abs(c-a),a+c,s));}`;
const VS = 'varying vec2 vU;varying vec3 vN,vP,vT;void main(){vU=uv;vN=normalize(mat3(modelMatrix)*normal);vT=normalize(mat3(modelMatrix)*vec3(-position.z,0.,position.x)+vec3(1e-5));vec4 q=modelMatrix*vec4(position,1.);vP=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}', AKHIR = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';

export function pasang(p) {
  const N = { a: 62, miring: false, bln: 0, bayang: true, ruang: null, t: -1, kaca: true, jalan: false, kartu: null, pegang: false }, X = { a: 62, m: 0, w: 90 }; let tempat = null, hidup = true, sibuk = false, lalu = '';
  p.innerHTML = `${['surya', 'bumi', 'bulan'].map((k) => `<button type="button" class="nama3" data-benda="${k}">${KET[k][0]}</button>`).join('')}
<div class="kacamata3" hidden aria-hidden="true"></div>
<div class="kartu3 kartu-organ" data-kartu hidden></div>
<div class="alat3 alat-gerhana" data-luar3><p class="status3" data-status></p><label class="geser3">Geser Bulan<input type="range" min="0" max="360" step="1" value="62" data-g="a"></label><label class="geser3" data-setahun hidden>Waktu setahun<input type="range" min="0" max="12" step="0.25" value="0" data-g="bln"></label>
<div class="deret3"><button type="button" class="suap" data-ke="bumi">Berdiri di Bumi</button><button type="button" class="suap" data-ke="bulan">Berdiri di Bulan</button><button type="button" data-a="miring" aria-pressed="false">Orbit miring</button><button type="button" data-a="bayang" aria-pressed="true">Bayangan</button></div></div>
<div class="alat3 alat-gerhana" data-dalam3 hidden><p class="status3" data-kabar></p><label class="geser3" data-waktu><span>Waktu</span><input type="range" min="-1" max="1" step="0.01" value="-1" data-g="t"></label><label class="geser3" data-fase hidden>Geser Bulan<input type="range" min="0" max="100" step="1" value="0" data-g="f"></label>
<div class="deret3"><button type="button" class="suap" data-a="jalan" aria-pressed="false">Jalankan</button><button type="button" data-a="kaca" aria-pressed="true">Kacamata</button><button type="button" class="suap" data-a="keluar">Ke luar angkasa</button></div></div><div class="tirai3" style="background:#02040C"></div>`;
  const W = dunia(p, { label: 'Matahari, Bumi, dan Bulan dari luar angkasa', paparan: 1, fov: 36, lebarAcuan: 1.2, kamera: { th: 0.86, ph: 1.12, r: 11.5, pusat: V(-1.5, 0, 0), minR: 4, maksR: 20, minPh: 0.25, maksPh: 1.75 }, langkah: gerak }), { S } = W; S.environment = null; S.background = new T.Color('#02040C');
  const muat = (f, warna) => { const t = new T.TextureLoader().load(aset(`gambar/bumi/${f}.webp`), () => W.minta()); if (warna) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.wrapS = T.RepeatWrapping; return t; }, siang = muat('siang', true), malam = muat('malam'), relief = muat('relief'), kulit = muat('bulan', true);
  const A = derau(5), awan = kertas(512, 256, titikan(512, 256, (u, v) => { const l = (0.5 - v) * 180, s = u * Math.PI * 2, x = Math.cos(s) * Math.cos(l * RAD) * 2.6 + 9, y = Math.sin(s) * Math.cos(l * RAD) * 2.6 + 9, z = Math.sin(l * RAD) * 3.4, w1 = A(x + z, y - z, 3), w2 = A(y + z * 1.3, x + 4, 3), n = A(x * 1.5 + w1 * 2.6 + z * 1.7, y * 1.5 + w2 * 2.6 - z, 6), k = halus(0.52, 0.8, n + 0.08 * Math.exp(-((Math.abs(l) - 50) ** 2) / 260)) * 220; return [k, k, k]; }), { warna: false }); awan.wrapS = T.RepeatWrapping;
  const { surya: RS, jauh: D, bulan: RB, orbit: DO } = MODEL, SURYA = V(-D, 0, 0);

  /** Bola Bumi lengkap dengan awan dan udara. uPos dan uSk: letak pusat dan ukurannya; uS: arah Matahari; uB: letak Bulan dilihat dari Bumi. */
  function bola() {
    const G = new T.Group(), U = { siang: { value: siang }, malam: { value: malam }, relief: { value: relief }, awan: { value: awan }, uS: { value: V(-1, 0, 0) }, uB: { value: V(0, 0, 9) }, uPos: { value: V() }, uSk: { value: 1 }, uA: { value: 0 }, uCin: { value: 0 } };
    const kepala = `varying vec2 vU;varying vec3 vN,vP,vT;uniform sampler2D siang,malam,relief,awan;uniform vec3 uS,uB,uPos;uniform float uA,uSk,uCin;${TEDUH}float ted(){return teduh((vP-uPos)/uSk,uS*${D.toFixed(1)},${RS.toFixed(2)},uB,${RB.toFixed(2)});}`;
    const isi = new T.Group(); G.add(isi); isi.add(new T.Mesh(new T.SphereGeometry(1, 128, 80), new T.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: `${kepala}
void main(){vec3 n=normalize(vN),t=normalize(vT),b=normalize(cross(t,n)),v=normalize(cameraPosition-vP);vec2 e=vec2(1./1024.,1./512.);float h=texture2D(relief,vU).r;vec3 m=normalize(n+(t*(h-texture2D(relief,vU+vec2(e.x,0.)).r)-b*(h-texture2D(relief,vU+vec2(0.,e.y)).r))*2.6);
float d=dot(n,uS),s=smoothstep(-.12,.2,d),g=pow(ted(),2.1);vec3 c=texture2D(siang,vU).rgb;float laut=smoothstep(.02,.1,c.b-c.r*.9)*(1.-smoothstep(.35,.6,c.r));c=mix(c,c*vec3(.7,1.2,1.12)+vec3(0.,.016,.026),laut);c=pow(c,vec3(.88))*1.25;
vec3 o=c*(max(0.,dot(m,uS))*1.35*g+.05)*s*(1.-texture2D(awan,vU+vec2(uA-.004,.002)).r*.42);o+=laut*vec3(1.,.93,.78)*pow(max(0.,dot(n,normalize(uS+v))),70.)*.6*s*g;
float k=texture2D(malam,vU).r;o+=(1.-smoothstep(-.12,.1,d))*(pow(k,1.25)*vec3(1.6,.95,.42)*1.5+c*vec3(.05,.065,.1));float f=pow(1.-max(0.,dot(n,v)),3.);o+=vec3(.22,.55,1.)*f*(.10+smoothstep(-.25,.5,d)*1.05*g);
float r=pow(1.-max(0.,dot(n,v)),7.);o+=mix(vec3(1.,.16,.03),vec3(1.,.55,.22),r)*r*uCin*2.6;gl_FragColor=vec4(o,1.);${AKHIR}` })));
    isi.add(new T.Mesh(new T.SphereGeometry(1.012, 96, 64), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U, vertexShader: VS, fragmentShader: `${kepala}void main(){float a=texture2D(awan,vU+vec2(uA,0.)).r,d=dot(normalize(vN),uS),s=smoothstep(-.15,.25,d),g=pow(ted(),2.1);vec3 c=mix(vec3(1.,.66,.46),vec3(1.),smoothstep(0.,.3,d))*(s*1.1*g+.015);gl_FragColor=vec4(c,a*(.2+.7*s));${AKHIR}` })));
    G.add(new T.Mesh(new T.SphereGeometry(1.1, 96, 64), new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: U, vertexShader: VS, fragmentShader: 'varying vec3 vN,vP;uniform vec3 uS;uniform float uCin;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);float e=max(0.,dot(-n,v)),k=pow(e,2.6)*4.2,s=smoothstep(-.35,.6,dot(n,uS));gl_FragColor=vec4(vec3(.25,.58,1.)*k*(.05+s)*(1.-uCin)+vec3(1.,.27,.07)*pow(e,1.7)*uCin*3.4,1.);}' })));
    return { G, isi, U };
  }
  const bintang = () => { const n = 2600, a = new Float32Array(n * 3), w = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const pita = i % 3 === 0, z = pita ? (Math.random() + Math.random() - 1) * 0.22 : Math.random() * 2 - 1, s = Math.random() * 6.283, r = Math.sqrt(1 - z * z), k = (pita ? 0.14 : 0.25) + Math.random() ** 5 * 1.2, h = Math.random(), y = z * 0.82 + Math.sin(s) * r * 0.57, q = Math.sin(s) * r * 0.82 - z * 0.57; a.set([Math.cos(s) * r * 180, y * 180, q * 180], i * 3); w.set([k * (0.8 + h * 0.3), k * 0.92, k * (1.15 - h * 0.3)], i * 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('color', new T.BufferAttribute(w, 3)); return new T.Points(g, new T.PointsMaterial({ size: 1.8, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false })); };
  const cahaya = (stop, s) => { const o = new T.Sprite(new T.SpriteMaterial({ map: kertas(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 128); stop.forEach(([x, w]) => g.addColorStop(x, w)); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); o.scale.setScalar(s); return o; };

  // Luar angkasa
  S.add(angkasa(), bintang()); const bumi = bola(); S.add(bumi.G);
  const inti = new T.Mesh(new T.SphereGeometry(RS, 64, 40), new T.ShaderMaterial({ uniforms: { uT: { value: 0 } }, vertexShader: 'varying vec3 p,n;void main(){p=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 p,n;uniform float uT;${GLSL}void main(){float a=fbm(p.xy*3.+uT*.1+fbm(p.yz*4.-uT*.08)*2.);vec3 c=mix(vec3(1.,.42,.06),vec3(1.,.93,.6),smoothstep(.25,.7,a+n.z*.28));gl_FragColor=vec4(c*1.15,1.);}` })), korona = cahaya([[0, 'rgba(255,240,200,1)'], [0.14, 'rgba(255,205,110,.75)'], [0.34, 'rgba(255,140,40,.2)'], [1, 'rgba(255,90,10,0)']], 15); inti.position.copy(SURYA); korona.position.copy(SURYA); S.add(inti, korona);
  const UM = { kulit: { value: kulit }, uP: { value: SURYA }, uT2: { value: 0 } }, bulan = new T.Mesh(new T.SphereGeometry(RB, 72, 48), new T.ShaderMaterial({ uniforms: UM, vertexShader: VS, fragmentShader: `varying vec2 vU;varying vec3 vN,vP,vT;uniform sampler2D kulit;uniform vec3 uP;${TEDUH}
void main(){vec3 n=normalize(vN),t=normalize(vT),b=normalize(cross(t,n)),c=texture2D(kulit,vU).rgb;vec2 e=vec2(1./900.,1./450.);n=normalize(n-(t*(texture2D(kulit,vU+vec2(e.x,0.)).r-c.r)-b*(texture2D(kulit,vU+vec2(0.,e.y)).r-c.r))*1.2);float g=teduh(vP,uP,${RS.toFixed(2)},vec3(0.),1.),l=pow(max(0.,dot(n,normalize(uP-vP))),.7);c=pow(c,vec3(1.2))*2.;gl_FragColor=vec4(c*(l*(g*1.15+(1.-g)*vec3(.62,.15,.05)*.75)+vec3(.018,.022,.035)),1.);${AKHIR}` })); S.add(bulan);
  const tangkap = new T.Mesh(new T.SphereGeometry(0.62, 12, 8), new T.MeshBasicMaterial({ visible: false })); S.add(tangkap); const lingkar = cahaya([[0, 'rgba(255,255,255,0)'], [0.55, 'rgba(255,255,255,0)'], [0.62, 'rgba(255,214,90,.9)'], [0.7, 'rgba(255,214,90,0)'], [1, 'rgba(0,0,0,0)']], 1.35); S.add(lingkar);
  // Orbit Bulan, dan bidang orbit Bumi sebagai pembanding saat orbitnya dimiringkan
  const OR = new T.MeshBasicMaterial({ color: '#8FB6FF', transparent: true, opacity: 0.55 }), orbit = new T.Mesh(new T.BufferGeometry(), OR); S.add(orbit); let kunciOrbit = '';
  const bidang = new T.Mesh(new T.PlaneGeometry(10, 10).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { uO: { value: 0 } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform float uO;void main(){float r=length(p.xz);vec2 g=abs(fract(p.xz*1.25)-.5);float k=smoothstep(.47,.495,max(g.x,g.y));gl_FragColor=vec4(vec3(.35,.62,1.),(.10+k*.22)*smoothstep(4.6,3.,r)*uO);}' })); S.add(bidang);
  // Kerucut bayangan: samar (biru muda) dan inti (ungu)
  const kerucut = (warna, kuat) => { const o = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 64, 1, true).rotateX(-Math.PI / 2).translate(0, 0, 0.5), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { r0: { value: 1 }, r1: { value: 1 }, L: { value: 1 }, w: { value: new T.Color(warna) }, o: { value: kuat } }, vertexShader: 'uniform float r0,r1,L;varying float k;varying vec3 vN,vP;void main(){k=position.z;float r=mix(r0,r1,k);vec3 q=vec3(position.xy*r,k*L);vN=normalize(mat3(modelMatrix)*vec3(position.xy,(r0-r1)/L));vec4 m=modelMatrix*vec4(q,1.);vP=m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}', fragmentShader: 'uniform vec3 w;uniform float o;varying float k;varying vec3 vN,vP;void main(){float f=1.-abs(dot(normalize(vN),normalize(cameraPosition-vP)));gl_FragColor=vec4(w,o*(.45+.75*f*f)*smoothstep(1.,.72,k)*smoothstep(0.,.16,k));}' })); o.renderOrder = 3; o.frustumCulled = false; S.add(o); return o; };
  const kb = [kerucut('#8FC3FF', 0.13), kerucut('#8A7CFF', 0.46)], kB = [kerucut('#8FC3FF', 0.08), kerucut('#8A7CFF', 0.26)], sini = V(), arah = V();
  const aturKerucut = ([samar, tua], pusat, r, panjang) => { arah.copy(pusat).sub(SURYA); const d = arah.length(); arah.normalize(); sini.copy(pusat).add(arah); for (const o of [samar, tua]) { o.position.copy(pusat); o.lookAt(sini); o.visible = N.bayang; } const pj = Math.min(panjang, r * d / Math.max(0.01, RS - r)); samar.material.uniforms.r0.value = r; samar.material.uniforms.r1.value = r + ((RS + r) / d) * panjang; samar.material.uniforms.L.value = panjang; tua.material.uniforms.r0.value = r; tua.material.uniforms.r1.value = Math.max(0, r - ((RS - r) / d) * pj); tua.material.uniforms.L.value = pj; };
  // Nama benda dan penanda Indonesia
  const v = V(), kam = V(), taruh = (k, o, dy) => W.titik($(`[data-benda=${k}]`, p), (q) => q.copy(o.position).add(v.set(0, dy, 0))); taruh('surya', inti, RS + 0.75); taruh('bumi', bumi.G, 1.42); taruh('bulan', bulan, 0.62);
  // Penunjuk arah kalau Mataharinya di luar layar
  const arahSurya = document.createElement('div'); arahSurya.className = 'arah3'; let kiri = true; const cekSurya = () => { v.copy(SURYA).applyMatrix4(kam4.copy(W.C.matrixWorld).invert()); kiri = v.x < 0; const depan = v.z < 0; v.copy(SURYA).project(W.C); return !(depan && Math.abs(v.x) < 0.95 && Math.abs(v.y) < 1); }, kam4 = new T.Matrix4();
  W.titik(arahSurya, (o) => { cekSurya(); const teks = kiri ? '← Matahari' : 'Matahari →'; if (arahSurya.textContent !== teks) arahSurya.textContent = teks; return o.set((kiri ? -1 : 1) * (W.C.aspect < 0.8 ? 0.65 : 0.7), W.C.aspect < 0.8 ? 0.13 : 0.3, 0.5).unproject(W.C); }, () => cekSurya());
  const lokal = V(Math.cos(JKT[0] * RAD) * Math.cos(JKT[1] * RAD), Math.sin(JKT[0] * RAD), -Math.cos(JKT[0] * RAD) * Math.sin(JKT[1] * RAD)).multiplyScalar(1.02), pin = document.createElement('div'); pin.className = 'pin3 pin-tempat kecil3'; pin.innerHTML = '<i></i>'; W.titik(pin, (o) => bumi.isi.localToWorld(o.copy(lokal)), () => { bumi.isi.localToWorld(arah.copy(lokal)).normalize(); return arah.dot(kam.copy(W.C.position).normalize()) > 0.2; });

  // Keadaan dan tulisan
  const miring = () => (N.miring ? MODEL.miring : 0), simpul = () => 90 + N.bln * 30, kini = () => keadaan(posisi(N.a, miring(), simpul())), ubah = () => p.dispatchEvent(new CustomEvent('lab-ubah'));
  const jenis = () => { const k = kini(); if (k.startsWith('surya')) return 'surya'; if (k.startsWith('bulan')) return 'bulan'; return beda(N.a, 0) < 26 ? 'lolos' : 'fase'; };
  const kabar = () => {
    const j = jenis(), s = tempat?.sisa() ?? 1, bln = N.ruang === 'bulan';
    if (j === 'surya') return bln ? 'Bulan sedang di antara Matahari dan Bumi. Bagian Bumi yang gelap itu kena bayangan Bulan.' : s < 0.0008 ? 'Tertutup penuh! Yang bercahaya di tepinya bernama korona.' : !N.kaca ? 'Silau! Jangan pernah menatap Matahari tanpa kacamata gerhana.' : s > 0.995 ? 'Matahari masih utuh.' : `Matahari tertutup ${Math.round((1 - s) * 100)}%.`;
    if (j === 'bulan') return bln ? (s < 0.0008 ? 'Bumi menutupi Matahari. Cahaya merah di tepinya lewat udara Bumi.' : s < 0.995 ? 'Bumi mulai menutupi Matahari.' : 'Matahari bersinar di samping Bumi.') : penuhB() ? 'Bulan masuk seluruhnya ke bayangan Bumi dan tampak merah.' : Math.hypot(tempat.N.x, tempat.N.y) < 3.55 ? 'Bayangan Bumi menutupi sebagian Bulan.' : 'Bulan purnama masih terang.';
    if (j === 'lolos') return bln ? 'Bumi tampak terang penuh. Tidak ada gerhana.' : `Bulan lewat di ${posisi(N.a, miring(), simpul())[1] > 0 ? 'atas' : 'bawah'} Matahari. Tidak ada gerhana.`;
    return bln ? 'Dari Bulan, Bumi juga punya fase seperti Bulan.' : `${fase(N.a)}. Geser Bulan untuk melihat bentuknya berubah.`;
  };
  const penuhB = () => Boolean(tempat) && Math.hypot(tempat.N.x, tempat.N.y) < 1.6;
  const tulis = () => {
    const k = kini(), st = $('[data-status]', p), teks = NAMA[k] || (N.miring && beda(N.a, 0) < 20 ? 'Bayangannya meleset. Tidak ada gerhana.' : N.miring && beda(N.a, 180) < 20 ? 'Purnama, tapi meleset dari bayangan Bumi.' : fase(N.a)); if (st.textContent !== teks) st.textContent = teks; st.classList.toggle('kena', Boolean(k));
    $('[data-g=a]', p).value = N.a; $('[data-g=bln]', p).value = N.bln; $('[data-g=t]', p).value = N.t; $('[data-setahun]', p).hidden = !N.miring; for (const x of ['bayang', 'miring', 'kaca', 'jalan']) $(`[data-a=${x}]`, p).setAttribute('aria-pressed', N[x]); $('[data-a=jalan]', p).textContent = N.jalan ? 'Berhenti' : 'Jalankan';
    $('[data-luar3]', p).hidden = Boolean(N.ruang); $('[data-dalam3]', p).hidden = !N.ruang; $$('.nama3', p).forEach((b) => b.setAttribute('aria-pressed', b.dataset.benda === N.kartu));
    const kt = $('[data-kartu]', p); kt.hidden = !N.kartu || Boolean(N.ruang); if (N.kartu) kt.innerHTML = `<button type="button" class="tutup3" data-a="tutup" aria-label="Tutup">×</button><b>${KET[N.kartu][0]}</b><p>${KET[N.kartu][1]}</p><span class="kecil">Ukuran dan jaraknya tidak sesuai aslinya.</span>`;
    if (!N.ruang) { W.label(`Dari luar angkasa. ${teks}.`); return; }
    const j = jenis(), kb2 = kabar(), el = $('[data-kabar]', p); if (el.textContent !== kb2) el.textContent = kb2; W.label(kb2); const geser = $('[data-waktu]', p); geser.hidden = j === 'lolos' || j === 'fase'; $('[data-fase]', p).hidden = j !== 'fase'; $('[data-g=f]', p).value = N.a < 180 ? (N.a - 27) / 2.6 : 50 + (N.a - 203) / 2.6; $('[data-a=jalan]', p).hidden = geser.hidden; $('[data-a=kaca]', p).hidden = !(N.ruang === 'bumi' && (j === 'surya' || j === 'lolos'));
  };
  /** Mengubah waktu (-1 sampai 1) menjadi jarak antar cakram. Di sekitar tengahnya dibuat lebih pelan. */
  const aturTempat = () => { if (!tempat) return; const j = jenis(), q = tempat.N, s = Math.sign(N.t), t = Math.abs(N.t); q.a = j === 'bulan' ? 180 : N.a; q.kaca = N.kaca;
    if (N.ruang === 'bumi') { q.jenis = j === 'surya' || j === 'lolos' ? 'surya' : 'bulan'; if (j === 'surya') { q.x = s * Math.pow(t, 1.7) * 2.3; q.y = kini() === 'surya' ? 0 : 0.7; } else if (j === 'lolos') { q.x = 0.4; q.y = posisi(N.a, miring(), simpul())[1] > 0 ? 2.7 : -2.7; } else if (j === 'bulan') { q.x = s * Math.pow(t, 1.25) * 5.4; q.y = kini() === 'bulan' ? 0.5 : 2.4; } else { q.x = 30; q.y = 0; } }
    else if (j === 'bulan') { q.x = s * Math.pow(t, 1.25) * 7.5; q.y = kini() === 'bulan' ? 0.7 : 3.4; } else { q.x = 30; q.y = 0; } };
  const segar = () => { aturTempat(); tulis(); ubah(); W.minta(); };
  const tirai = $('.tirai3', p), kacamata = $('.kacamata3', p);
  const tukar = (f) => { if (sibuk) return; sibuk = true; tirai.classList.add('tutup'); setTimeout(() => { if (!hidup) return; f(); sibuk = false; segar(); requestAnimationFrame(() => tirai.classList.remove('tutup')); }, diamSaja() ? 0 : 420); };
  const lepasTempat = () => { W.adegan = null; W.ukuran = null; tempat?.bersih(); tempat = null; N.ruang = null; N.jalan = false; delete p.dataset.ruang; kacamata.hidden = true; };
  /** Di layar tegak, benda langitnya ditaruh di tengah ruang kosong antara panel dan gelembung Kancil. */
  const pasKan = () => { const b = p.getBoundingClientRect(); if (b.width / b.height >= 0.8) { kacamata.style.removeProperty('--y'); return; } const a = $('[data-dalam3]', p).getBoundingClientRect().bottom, g = p.closest('.dunia3')?.querySelector('.pandu3')?.getBoundingClientRect().top ?? b.bottom, q = jepit(((a + g) / 2 - b.top) / b.height, 0.25, 0.75); tempat.taruh(q); kacamata.style.setProperty('--y', `${(q * 100).toFixed(1)}%`); };
  const masuk = (ke) => tukar(() => { lepasTempat(); N.ruang = ke; N.kartu = null; N.t = -1; N.kaca = true; p.dataset.ruang = ke; tempat = ke === 'bumi' ? pantai({ bulan: kulit }) : permukaan({ bola, bintang, cahaya }); W.adegan = tempat; W.ukuran = tempat.ukuran; const b = p.getBoundingClientRect(); tempat.ukuran(b.width, b.height); bunyi[ke === 'bumi' ? 'burung' : 'petik'](); });
  const keluar = (f) => { if (!N.ruang) return f?.(); tukar(() => { lepasTempat(); f?.(); }); };
  const kamera = (th, ph, r, x = -0.6) => Object.assign(W.K, { th, ph, r }).pusat.set(x, 0, 0);

  // Menyeret Bulan, memutar pandangan, dan menoleh
  let ketuk = null; const datar = (e) => { const r = W.sinar(e), k = -r.origin.y / r.direction.y; if (!(k > 0)) return null; r.at(k, v); return Math.atan2(v.z, -v.x) / RAD; };
  W.tangkap = {
    turun(e) { ketuk = [e.clientX, e.clientY]; N.pegang = !N.ruang && Boolean(W.sinar(e, [tangkap])); },
    gerak(e, dx, dy) { if (N.ruang) { tempat?.putar(dx, dy); return true; } if (!N.pegang || e.clientX === undefined) return false; const a = datar(e); if (a !== null) { N.a = Math.round(putar360(a)); segar(); } return true; },
    naik(e) { N.pegang = false; if (!ketuk || Math.hypot(e.clientX - ketuk[0], e.clientY - ketuk[1]) > 8 || N.ruang) return; const h = W.sinar(e, [inti, bumi.isi, bulan])?.object; const k = !h ? null : h === inti ? 'surya' : h === bulan ? 'bulan' : 'bumi'; N.kartu = k; if (k) bunyi.klik(); tulis(); },
    lewat(e) { W.el.style.cursor = !N.ruang && W.sinar(e, [tangkap]) ? 'grab' : ''; },
  };
  p.addEventListener('input', (e) => { const k = e.target.dataset.g; if (!k) return; const x = Number(e.target.value); if (k === 'f') N.a = Math.round(x <= 50 ? 27 + x * 2.6 : 203 + (x - 50) * 2.6); else N[k] = x; if (k === 't') N.jalan = false; segar(); });
  p.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || sibuk) return; const { a, ke, benda } = b.dataset; if (ke) return masuk(ke); if (benda) { N.kartu = N.kartu === benda ? null : benda; return tulis(); }
    if (a === 'keluar') return keluar(); if (a === 'tutup') N.kartu = null; else if (a === 'jalan') { if (diamSaja()) { const w = [-1, -0.6, -0.3, 0, 0.3, 0.6, 1]; N.t = w.find((x) => x > N.t + 0.01) ?? -1; } else { N.jalan = !N.jalan; if (N.jalan && N.t > 0.97) N.t = -1; } } else if (a) N[a] = !N[a]; if (a === 'miring' && N.miring) kamera(-0.5, 1.16, 11.6, -0.9); segar(); });

  let ayam = 0, ukurLagi = 0; function gerak(dt, t) {
    const k = diamSaja() ? 1 : 1 - Math.exp(-dt * 7);
    if (N.ruang && tempat) {
      if ((ukurLagi -= dt) < 0) { ukurLagi = 0.3; pasKan(); }
      // Waktunya berhenti sendiri tepat di puncak gerhana supaya sempat diamati.
      if (N.jalan) { const dari = N.t; N.t = Math.min(1, dari + dt * (0.2 - 0.12 * (1 - halus(0.02, 0.3, Math.abs(dari))))); if (dari < 0 && N.t >= 0) N.t = 0; if (N.t === 0 || N.t >= 1) N.jalan = false; aturTempat(); if ((ayam += dt) > 0.1 || !N.jalan) { ayam = 0; tulis(); } if (!N.jalan) ubah(); }
      const s = tempat.sisa(), tanda = N.ruang + (s < 0.0008 ? 'penuh' : ''); if (tanda !== lalu) { if (tanda === 'bumipenuh') { bunyi.jangkrik(); bunyi.jangkrik(); } else if (lalu === 'bumipenuh') bunyi.burung(); lalu = tanda; }
      tempat.langkah(dt, t, (b, w) => { b.U.uA.value = w * 0.0009; const f = N.a * RAD, pandang = jenis() === 'surya'; b.isi.rotation.y = -Math.PI / 2 - JKT[1] * RAD; b.isi.rotation.x = 0; b.U.uB.value.copy(tempat.C.position).sub(b.G.position).normalize().multiplyScalar(DO); if (pandang) b.U.uS.value.copy(b.U.uB.value).normalize().add(v.set(Math.sin(f) + N.t * 0.16, 0.02, 0)).normalize(); });
      kacamata.hidden = !(N.ruang === 'bumi' && N.kaca && tempat.N.jenis === 'surya' && s > 0.0008); return;
    }
    inti.material.uniforms.uT.value = t; bumi.U.uA.value = t * 0.0009; X.a += (((N.a - X.a + 540) % 360) - 180) * (N.pegang ? 1 : k); X.m += (miring() - X.m) * k; X.w += (simpul() - X.w) * k;
    const [x, y, z] = posisi(X.a, X.m, X.w); bulan.position.set(x, y, z); tangkap.position.copy(bulan.position); lingkar.position.copy(bulan.position); lingkar.material.opacity = N.pegang ? 1 : 0.45 + 0.3 * Math.sin(t * 3); const th = Math.atan2(-z, x); bulan.rotation.y = th + Math.PI; bumi.isi.rotation.y = th - JKT[1] * RAD; bumi.U.uB.value.copy(bulan.position); bidang.material.uniforms.uO.value = X.m / MODEL.miring;
    const kunci = `${X.m.toFixed(1)}|${X.w.toFixed(0)}`; if (kunci !== kunciOrbit) { kunciOrbit = kunci; orbit.geometry.dispose(); orbit.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 72 }, (_, i) => V(...posisi(i * 5, X.m, X.w))), true), 180, 0.011, 6, true); }
    aturKerucut(kb, bulan.position, RB, 4.2); aturKerucut(kB, bumi.G.position, 1, 6.4);
  }
  // Pandangan ikut bergeser sekali saat gerhana mulai, supaya bayangannya terlihat.
  let dulu = ''; p.addEventListener('lab-ubah', () => { const k = N.ruang ? '' : kini().split('-')[0]; if (k !== dulu) { if (k === 'surya') { kamera(-0.5, 1.1, 8.6, -1.2); bunyi.petik(); } else if (k === 'bulan') { kamera(0.42, 1.05, 10, 0.9); bunyi.petik(); } dulu = k; } });

  const awal = (o) => () => keluar(() => { Object.assign(N, { miring: false, bln: 0, kartu: null }, o); if (!kini()) kamera(0.86, 1.12, 11.5, -1.5); segar(); });
  const lihatPenuh = () => N.ruang === 'bumi' && jenis() === 'surya' && kini() === 'surya' && tempat.sisa() < 0.0008;
  tulis();
  return { bersih: () => { hidup = false; tempat?.bersih(); W.bersih(); }, zum: W.dekat, dunia: W, N, siap: awal({ a: 62 }), bebas: () => keluar(() => { N.miring = false; segar(); }), akhir: 'Coba bentuk Bulan lain, lalu berdiri di Bumi dan di Bulan untuk melihat bedanya.', tugas: [
    { teks: 'Seret Bulan mengelilingi Bumi sampai bayangannya jatuh tepat ke Bumi.', oto: true, tunda: 1100, cek: () => (kini() === 'surya' ? { kata: 'Bulan ada di antara Matahari dan Bumi. Itulah gerhana Matahari.' } : 'Bulan harus tepat di antara Matahari dan Bumi.') },
    { teks: 'Ayo ke bawah bayangan itu! Tekan Berdiri di Bumi, lalu jalankan waktunya sampai Matahari tertutup penuh.', oto: true, tunda: 1600, siap: () => { if (N.ruang !== 'bumi' && kini() !== 'surya') awal({ a: 0 })(); }, cek: () => (lihatPenuh() ? { kata: 'Siang mendadak gelap seperti malam, dan korona Matahari terlihat.' } : 'Jalankan waktunya sampai Matahari tertutup penuh.') },
    { teks: 'Sekarang gerhana Bulan. Seret Bulan sampai masuk ke bayangan Bumi.', oto: true, tunda: 1100, siap: awal({ a: 70 }), cek: () => (kini() === 'bulan' ? { kata: 'Bumi ada di antara Matahari dan Bulan. Itulah gerhana Bulan.' } : 'Bulan harus tepat di belakang Bumi.') },
    { teks: 'Berdiri di Bumi lagi, lalu jalankan waktunya sampai seluruh Bulan berubah warna.', oto: true, tunda: 1600, siap: () => { if (kini() !== 'bulan') awal({ a: 180 })(); }, cek: () => (N.ruang === 'bumi' && kini() === 'bulan' && penuhB() ? { kata: 'Bulan jadi merah. Gerhana Bulan aman dilihat langsung.' } : 'Tunggu sampai seluruh Bulan masuk bayangan.') },
    { teks: 'Kenapa merah? Coba Berdiri di Bulan, lalu jalankan waktunya sampai Bumi menutupi Matahari.', oto: true, tunda: 1600, siap: awal({ a: 180 }), cek: () => (N.ruang === 'bulan' && kini() === 'bulan' && tempat.sisa() < 0.0008 ? { kata: 'Cahaya yang lewat udara Bumi tinggal warna merahnya. Cahaya itu yang menyinari Bulan.' } : 'Jalankan waktunya sampai Matahari hilang di balik Bumi.') },
    { teks: 'Kenapa gerhana tidak terjadi tiap bulan? Nyalakan Orbit miring, lalu lihat bayangannya.', oto: true, tunda: 1800, siap: awal({ a: 0 }), cek: () => (!N.ruang && N.miring && beda(N.a, 0) < 20 && !kini() ? { kata: 'Orbit Bulan miring, jadi bayangannya sering meleset. Aslinya hanya 5 derajat, di sini dilebihkan.' } : 'Nyalakan Orbit miring dan biarkan Bulan di antara Matahari dan Bumi.') },
    { teks: 'Geser Waktu setahun sampai bayangan Bulan kena Bumi lagi.', oto: true, tunda: 1300, siap: () => { if (N.ruang || !N.miring || kini()) awal({ a: 0, miring: true, bln: 0 })(); }, cek: () => (!N.ruang && N.miring && kini() === 'surya' ? { kata: 'Gerhana hanya terjadi saat ketiganya benar-benar segaris.' } : 'Bulan harus berada di antara Matahari dan Bumi, dan bayangannya kena Bumi.') },
    { teks: 'Bagaimana cara aman melihat gerhana Matahari?', opsi: ['Memakai kacamata gerhana', 'Memakai kacamata hitam biasa', 'Melihat langsung sebentar saja'], benar: 0, jelas: 'Kacamata hitam biasa tidak cukup melindungi mata. Ajak orang dewasa, ya.' }] };
}
