// Bumi dari citra satelit (NASA Blue Marble dan Black Marble, domain publik), diputar dengan jari.
import { $ } from '../alat.js';
import { pantai } from '../lab/bumi.js';
import { diamSaja } from '../gerak.js';
import { angkasa } from './angkasa.js';
import { T, GLSL, aset, derau, dunia, halus, jepit, kertas, titikan } from './panggung.js';

const JKT = [-4, 113], RAD = Math.PI / 180, dua = (x) => String(x).padStart(2, '0');
/** Titik di permukaan bola untuk lintang dan bujur, sesuai letak gambar pada bola. */
const letak = (l, b, r = 1) => new T.Vector3(r * Math.cos(l * RAD) * Math.cos(b * RAD), r * Math.sin(l * RAD), -r * Math.cos(l * RAD) * Math.sin(b * RAD));
const nama = (j) => { const h = ((j % 24) + 24) % 24; return h < 4.5 || h >= 19 ? 'Malam' : h < 6.75 ? 'Matahari terbit' : h < 10.5 ? 'Pagi' : h < 14.5 ? 'Siang' : h < 17.25 ? 'Sore' : 'Matahari terbenam'; };

export function pasang(p) {
  const N = { j: 8, sendiri: false }, MATA = new T.Vector3(-1, 0, 0); let j = 8;
  p.innerHTML = `<div class="langit3"><canvas width="372" height="372" aria-hidden="true"></canvas><b data-jam></b><span data-nama></span></div><div class="alat3"><label class="geser3">Putar Bumi<input type="range" min="0" max="24" step="0.25" value="8" data-j></label><button type="button" class="tb kedua kecil" data-a="sendiri" aria-pressed="false">Putar sendiri</button></div>`;
  const W = dunia(p, { label: 'Bumi dari luar angkasa', paparan: 1, fov: 34, lebarAcuan: 1.15, kamera: { th: Math.PI, ph: 1.12, r: 5, pusat: new T.Vector3(0, 0, 0), minR: 3, maksR: 9, minPh: 0.4, maksPh: 1.9 }, langkah: gerak }), { S } = W; S.environment = null; S.background = new T.Color('#02040C'); S.add(angkasa());
  const muat = (f, warna) => { const t = new T.TextureLoader().load(aset(`gambar/bumi/${f}.webp`), () => W.minta()); if (warna) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.wrapS = T.RepeatWrapping; return t; }, siang = muat('siang', true), malam = muat('malam'), relief = muat('relief');
  // Awan: derau yang dipelintir, lebih tebal di khatulistiwa dan lintang sedang
  const A = derau(5), peta = kertas(1024, 512, titikan(1024, 512, (u, v) => { const l = (0.5 - v) * 180, s = u * Math.PI * 2, cx = Math.cos(s) * Math.cos(l * RAD) * 2.6 + 9, cy = Math.sin(s) * Math.cos(l * RAD) * 2.6 + 9, z = Math.sin(l * RAD) * 3.4, w1 = A(cx + z, cy - z, 3), w2 = A(cy + z * 1.3, cx + 4, 3), n = A(cx * 1.5 + w1 * 2.6 + z * 1.7, cy * 1.5 + w2 * 2.6 - z, 6), pita = 0.1 * Math.exp(-((l - 5) ** 2) / 90) + 0.09 * Math.exp(-((Math.abs(l) - 52) ** 2) / 260) - 0.07 * Math.exp(-((Math.abs(l) - 24) ** 2) / 110), k = halus(0.5, 0.78, n + pita) * 235; return [k, k, k]; }), { warna: false }); peta.wrapS = T.RepeatWrapping;
  const gp = new T.Group(), miring = new T.Group(); miring.rotation.x = 0.3; miring.add(gp); S.add(miring);
  const U = { siang: { value: siang }, malam: { value: malam }, relief: { value: relief }, awan: { value: peta }, uS: { value: MATA }, uA: { value: 0 } }, V = 'varying vec2 vU;varying vec3 vN,vP,vT;void main(){vU=uv;vN=normalize(mat3(modelMatrix)*normal);vT=normalize(mat3(modelMatrix)*vec3(-position.z,0.,position.x)+vec3(1e-5));vec4 q=modelMatrix*vec4(position,1.);vP=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}';
  const bumi = new T.Mesh(new T.SphereGeometry(1, 128, 80), new T.ShaderMaterial({ uniforms: U, vertexShader: V, fragmentShader: `varying vec2 vU;varying vec3 vN,vP,vT;uniform sampler2D siang,malam,relief,awan;uniform vec3 uS;uniform float uA;
void main(){vec3 n=normalize(vN),t=normalize(vT),b=normalize(cross(t,n)),v=normalize(cameraPosition-vP);vec2 e=vec2(1./1024.,1./512.);float h=texture2D(relief,vU).r;vec3 m=normalize(n+(t*(h-texture2D(relief,vU+vec2(e.x,0.)).r)-b*(h-texture2D(relief,vU+vec2(0.,e.y)).r))*2.6);
float d=dot(n,uS),s=smoothstep(-.12,.2,d);vec3 c=texture2D(siang,vU).rgb;float laut=smoothstep(.02,.1,c.b-c.r*.9)*(1.-smoothstep(.35,.6,c.r));c=mix(c,c*vec3(.7,1.2,1.12)+vec3(0.,.016,.026),laut);c=pow(c,vec3(.88))*1.25;
float by=texture2D(awan,vU+vec2(uA-.004,.002)).r;vec3 o=c*(max(0.,dot(m,uS))*1.35+.05)*s*(1.-by*.42);vec3 hv=normalize(uS+v);o+=laut*vec3(1.,.93,.78)*pow(max(0.,dot(n,hv)),70.)*.75*s*(1.-by);
float k=texture2D(malam,vU).r;o+=(1.-smoothstep(-.12,.1,d))*(pow(k,1.25)*vec3(1.6,.95,.42)*1.7+c*vec3(.05,.065,.1));o*=mix(vec3(1.25,.86,.66),vec3(1.),smoothstep(0.,.35,d));
float f=pow(1.-max(0.,dot(n,v)),3.);o+=vec3(.22,.55,1.)*f*(.12+smoothstep(-.25,.5,d)*1.1);gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); gp.add(bumi);
  const aw = new T.Mesh(new T.SphereGeometry(1.012, 96, 64), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U, vertexShader: V, fragmentShader: 'varying vec2 vU;varying vec3 vN,vP;uniform sampler2D awan;uniform vec3 uS;uniform float uA;void main(){float a=texture2D(awan,vU+vec2(uA,0.)).r,d=dot(normalize(vN),uS),s=smoothstep(-.15,.25,d);vec3 c=mix(vec3(1.,.8,.66),vec3(1.),smoothstep(0.,.3,d))*(s*1.1+.015);gl_FragColor=vec4(c,a*(.2+.75*s));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); gp.add(aw);
  S.add(new T.Mesh(new T.SphereGeometry(1.1, 96, 64), new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uS: U.uS }, vertexShader: V, fragmentShader: 'varying vec3 vN,vP;uniform vec3 uS;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);float k=pow(max(0.,dot(-n,v)),2.6)*4.2;float s=smoothstep(-.35,.6,dot(n,uS));gl_FragColor=vec4(vec3(.25,.58,1.)*k*(.05+s),1.);}' })));
  // Bintang, Matahari, Bulan
  { const n = 2600, a = new Float32Array(n * 3), w = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const z = Math.random() * 2 - 1, s = Math.random() * 6.283, r = Math.sqrt(1 - z * z), k = 0.25 + Math.random() ** 5 * 1.2, h = Math.random(); a.set([Math.cos(s) * r * 90, z * 90, Math.sin(s) * r * 90], i * 3); w.set([k * (0.8 + h * 0.3), k * 0.92, k * (1.15 - h * 0.3)], i * 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('color', new T.BufferAttribute(w, 3)); S.add(new T.Points(g, new T.PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false }))); }
  const cahaya = (stop) => kertas(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 128); stop.forEach(([a, w]) => g.addColorStop(a, w)); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }), sinar = (t, s) => { const o = new T.Sprite(new T.SpriteMaterial({ map: t, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); o.scale.setScalar(s); S.add(o); return o; };
  const korona = sinar(cahaya([[0, 'rgba(255,240,200,1)'], [0.12, 'rgba(255,205,110,.75)'], [0.32, 'rgba(255,140,40,.22)'], [1, 'rgba(255,90,10,0)']]), 6.4), inti = new T.Mesh(new T.SphereGeometry(0.62, 48, 32), new T.ShaderMaterial({ uniforms: { uT: { value: 0 } }, vertexShader: 'varying vec3 p,n;void main(){p=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 p,n;uniform float uT;${GLSL}void main(){float a=fbm(p.xy*6.+uT*.12+fbm(p.yz*8.-uT*.1)*2.);vec3 c=mix(vec3(1.,.42,.06),vec3(1.,.93,.6),smoothstep(.25,.7,a+n.z*.28));gl_FragColor=vec4(c*1.15,1.);}` })); inti.position.set(-3.1, 0, 0); korona.position.copy(inti.position); S.add(inti);
  const B = derau(21), kw = Array.from({ length: 90 }, (_, i) => [Math.abs(Math.sin(i * 12.99) * 43.7) % 1, Math.abs(Math.sin(i * 78.2) * 91.3) % 1 * 0.8 + 0.1, 0.004 + (Math.abs(Math.sin(i * 3.7) * 17.1) % 1) ** 3 * 0.034]);
  const kulit = kertas(512, 256, titikan(512, 256, (u, v) => { let k = 0.62 + (B(u * 14, v * 7, 5) - 0.5) * 0.5 - halus(0.52, 0.68, B(u * 5 + 3, v * 3)) * 0.24; for (const [a, b, r] of kw) { const d = Math.hypot((u - a) * 2 * Math.sin(v * Math.PI), v - b) / (r * 1.6); if (d < 1.35) k += d < 0.85 ? -0.1 : 0.13 * (1.35 - d); } const c = jepit(k) * 255; return [c, c * 0.985, c * 0.95]; })), surya = new T.DirectionalLight('#fff', 3.2); surya.position.set(-10, 0, 0); S.add(surya, new T.AmbientLight('#3A4C78', 0.12)); const bulan = new T.Mesh(new T.SphereGeometry(0.2, 48, 32), new T.MeshStandardMaterial({ map: kulit, bumpMap: kulit, bumpScale: 1.4, roughness: 1 })); S.add(bulan);
  // Penanda Indonesia
  const pin = document.createElement('div'); pin.className = 'pin3 pin-tempat'; pin.innerHTML = '<b>Indonesia</b><i></i>'; const arah = new T.Vector3(), kam = new T.Vector3(), tempat = letak(...JKT, 1.02); W.titik(pin, (o) => gp.localToWorld(o.copy(tempat)), () => { gp.localToWorld(arah.copy(tempat)).normalize(); return arah.dot(kam.copy(W.C.position).normalize()) > 0.12; });
  const kc = $('.langit3 canvas', p).getContext('2d');
  const ubah = () => p.dispatchEvent(new CustomEvent('lab-ubah'));
  const tulis = () => { const h = ((N.j % 24) + 24) % 24, jam = Math.floor(h), mnt = Math.round((h - jam) * 4) * 15 % 60; $('[data-jam]', p).textContent = `${dua(jam)}.${dua(mnt)}`; $('[data-nama]', p).textContent = `${nama(N.j)} di Indonesia`; $('[data-j]', p).value = h; W.label(`Bumi dari luar angkasa. Di Indonesia pukul ${dua(jam)}.${dua(mnt)}, ${nama(N.j).toLowerCase()}.`); };
  const setel = (x, q = 0.25) => { N.j = Math.round(x / q) * q; tulis(); ubah(); W.minta(); };
  const berhenti = () => { N.sendiri = false; const b = $('[data-a=sendiri]', p); b.setAttribute('aria-pressed', 'false'); b.textContent = 'Putar sendiri'; };
  let sisa = 0; W.tangkap = { gerak: (e, dx, dy) => { berhenti(); sisa += dx * 0.03; if (Math.abs(sisa) >= 0.25) { setel(N.j + sisa); sisa = 0; } W.K.ph = jepit(W.K.ph - dy * 0.003, 0.55, 1.6); return true; } };
  p.addEventListener('input', (e) => { if (!e.target.matches('[data-j]')) return; berhenti(); const x = Number(e.target.value), d = Math.round((N.j - x) / 24) * 24; setel(x + d); });
  p.addEventListener('click', (e) => { const b = e.target.closest('[data-a=sendiri]'); if (!b) return; if (diamSaja()) return setel(N.j + 1); if (N.sendiri) return berhenti(); N.sendiri = true; b.setAttribute('aria-pressed', 'true'); b.textContent = 'Berhenti'; });
  let ayam = 0, sisiKamera = 1; const kira = (az) => { const t = sisiKamera ? Math.PI : 0, a = t + Math.atan2(Math.sin(az - t), Math.cos(az - t)); return { a, th: jepit(a, t - 0.4, t + 0.4) }; };
  function gerak(dt, t) {
    if (N.sendiri) { N.j += dt * 1.15; if ((ayam += dt) > 0.12) { ayam = 0; tulis(); } } const k = diamSaja() ? 1 : 1 - Math.exp(-dt * 6); j += (N.j - j) * k; U.uA.value = t * 0.0009; inti.material.uniforms.uT.value = t;
    gp.rotation.y = Math.PI + (j - 12) * 15 * RAD - JKT[1] * RAD; const s = (j - 12) * 15 * RAD;
    // Kamera melihat dari depan (siang sampai malam) atau dari belakang (malam sampai siang), supaya Indonesia selalu terlihat.
    // Perpindahannya lewat sisi malam, jadi tidak pernah menembus Matahari.
    const az = Math.atan2(-Math.cos(s), Math.sin(s)); let q = kira(az); if (Math.abs(q.a - q.th) > 1.28) { sisiKamera = 1 - sisiKamera; q = kira(az); } W.K.th = q.th;
    const b = t * 0.05 + 0.9; bulan.position.set(Math.cos(b) * 2.15, 0.35 * Math.sin(b), Math.sin(b) * 2.15); bulan.rotation.y = -b;
    kc.setTransform(2, 0, 0, 2, -832, -240); pantai(kc, ((j % 24) + 24) % 24, t);
  }
  tulis(); const dekat = (x, a) => { const h = ((x % 24) + 24) % 24, d = Math.abs(h - a); return Math.min(d, 24 - d) <= 0.5; };
  return { bersih: () => W.bersih(), zum: W.dekat, dunia: W, siap: () => setel(8), tugas: [
    { teks: 'Aku berdiri di Indonesia. Putar Buminya sampai di tempatku tepat tengah hari, ya!', oto: true, tunda: 900, cek: () => (dekat(N.j, 12) ? { kata: 'Pukul 12, Indonesia menghadap Matahari.' } : 'Indonesia harus tepat menghadap Matahari.') },
    { teks: 'Sekarang aku mau tidur. Putar sampai di Indonesia tengah malam.', oto: true, tunda: 900, cek: () => (dekat(N.j, 0) ? { kata: 'Indonesia membelakangi Matahari. Lihat, lampu kotanya menyala.' } : 'Indonesia harus tepat membelakangi Matahari.') },
    { teks: 'Aku ingin lihat Matahari terbit. Putar pelan-pelan, ya.', oto: true, tunda: 900, cek: () => (dekat(N.j, 6) ? { kata: 'Indonesia baru berpindah dari sisi gelap ke sisi terang.' } : 'Cari saat Indonesia baru keluar dari sisi gelap.') },
    { teks: 'Kenapa siang dan malam bergantian?', opsi: ['Bumi berputar pada porosnya', 'Matahari mengelilingi Bumi', 'Bulan menutupi Matahari'], benar: 0, jelas: 'Satu putaran Bumi pada porosnya (rotasi) kira-kira 24 jam.' },
    { teks: 'Di Indonesia sedang tengah hari. Di sisi Bumi yang berlawanan sedang …', opsi: ['tengah malam', 'tengah hari', 'pagi'], benar: 0, jelas: 'Sisi yang berlawanan membelakangi Matahari, jadi gelap.' }] };
}
