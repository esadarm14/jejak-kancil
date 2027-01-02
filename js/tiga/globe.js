// Lab globe: bola dunia di atas meja. Anak memutarnya, lalu mengetuk benua, samudra, atau negara.
import { NEGARA, BUSUR, TETAPAN } from '../peta/dunia.js';
import { diDalam, kotakPeta, pembaca, tengah } from '../peta/topo.js';
import { BENUA, KATA_SAMUDRA, SAMUDRA, kataBenua, kataNegara } from '../lab/sebut.js';
import { T, V, bahan, benda, bola, bunyi, grup, jepit, kapsul, kayu, kelas3, kotak, tabung } from './kelas.js';
import { aset } from './panggung.js';
import { diamSaja } from '../gerak.js';

const RJ = 1.75, R1 = Math.PI / 180, WARNA = ['#F2A33A', '#F0D04B', '#8E6BD1', '#E8604C', '#4FB46A', '#E987B5', '#F4FAFF'];
const PUSAT = [[92, 42], [20, 3], [18, 52], [-100, 46], [-60, -14], [134, -25], [20, -80]], LAUT = { pasifik: [-160, 2], atlantik: [-32, 8], hindia: [78, -22], arktik: [0, 84], selatan: [90, -62] };
/** Nama perairan di sebuah titik. Batasnya kira-kira saja, cukup untuk mengenalkan nama. */
export function perairan(x, y) {
  if (y > 66) return 'arktik'; if (y < -60) return 'selatan';
  if ((y > 30 && y < 47 && x > -2 && x < 55) || (y > 53 && x > 10 && x < 31) || (y > 12 && y < 31 && x > 32 && x < 57 && !(y < 24 && x > 50)) || (y > -8 && y < 22 && x > 104 && x < 121) || (y > 51 && x > -95 && x < -78)) return 'laut';
  if (x > 20 && x < (y < -8 ? 146 : 100) && y < 31) return 'hindia';
  return (y < 8 ? x > -68 && x <= 20 : x > (y > 18 ? -98 : -82) && x <= 31) ? 'atlantik' : 'pasifik';
}
const arah = (x, y, r = RJ) => V(Math.cos(x * R1) * Math.cos(y * R1) * r, Math.sin(y * R1) * r, -Math.sin(x * R1) * Math.cos(y * R1) * r);

const globe = (A) => {
  const baca = pembaca({ BUSUR, TETAPAN }), N = NEGARA.map((q) => { const P = baca(q.a); return { n: q.n, b: q.b, P, k: kotakPeta(P), t: tengah(P) }; }), L = Math.min(innerWidth, innerHeight) > 620 ? 4096 : 2048;
  // Dudukan kayu, busur logam, dan bola yang berputar di dalamnya.
  const G = new T.Group(), putar = new T.Group(); G.position.y = 2.42; A.S.add(G); G.add(putar); const logam = bahan('#D9A441', { metalness: 0.85, roughness: 0.28 }), kaki = tabung(0.95, 1.1, 0.16, kayu()), tiang = tabung(0.1, 0.16, 0.5, logam), busur = benda(new T.TorusGeometry(RJ + 0.14, 0.05, 14, 80, Math.PI), logam); kaki.position.y = 0.08; tiang.position.y = 0.36; busur.position.y = 2.42; busur.rotation.z = Math.PI; A.S.add(kaki, tiang, busur);
  const lukis = (f, l = L) => { const k = document.createElement('canvas'); k.width = l; k.height = l / 2; const t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const c = k.getContext('2d'); f(c, l, l / 2); return { t, c, l }; };
  const jejak = (c, l, P) => { c.beginPath(); for (const p of P) for (const q of p) { q.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo']((x + 180) / 360 * l, (90 - y) / 360 * l)); c.closePath(); } };
  const dasar = (c, l, h, foto) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9FD6EE'); g.addColorStop(0.25, '#3E9FD6'); g.addColorStop(0.5, '#2589C8'); g.addColorStop(0.75, '#3E9FD6'); g.addColorStop(1, '#9FD6EE'); c.fillStyle = g; c.fillRect(0, 0, l, h); c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = l / 2600; c.beginPath(); for (let i = 1; i < 12; i++) { c.moveTo(i * l / 12, 0); c.lineTo(i * l / 12, h); } for (let i = 1; i < 6; i++) { c.moveTo(0, i * h / 6); c.lineTo(l, i * h / 6); } c.stroke();
    for (const q of N) { jejak(c, l, q.P); c.fillStyle = q.b === 6 || q.n === 'Greenland' ? '#F2F8FB' : '#8DBE62'; c.fill('evenodd'); } if (foto) { c.save(); c.beginPath(); c.globalAlpha = 0.55; const s = document.createElement('canvas'); s.width = l; s.height = h; const d = s.getContext('2d'); N.forEach((q) => { jejak(d, l, q.P); d.fill('evenodd'); }); d.globalCompositeOperation = 'source-in'; d.filter = 'brightness(1.7) saturate(1.25)'; d.drawImage(foto, 0, 0, l, h); c.drawImage(s, 0, 0); c.restore(); }
    c.lineWidth = l / 1700; c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineJoin = 'round'; N.forEach((q) => { jejak(c, l, q.P); c.stroke(); }); };
  const D0 = lukis(dasar), im = new Image(); im.onload = () => { dasar(D0.c, D0.l, D0.l / 2, im); D0.t.needsUpdate = true; A.W.minta(); }; im.src = aset('gambar/bumi/siang.webp');
  const bumi = benda(new T.SphereGeometry(RJ, 96, 64), bahan('#fff', { map: D0.t, roughness: 0.45, clearcoat: 0.25, clearcoatRoughness: 0.35 })); putar.add(bumi);
  const D1 = lukis(() => {}), nyala = new T.Mesh(new T.SphereGeometry(RJ * 1.004, 96, 64), new T.MeshStandardMaterial({ map: D1.t, transparent: true, roughness: 0.5, depthWrite: false })); putar.add(nyala);
  /** benua: daftar nomor benua yang menyala. negara: satu negara yang disorot. */
  const sorot = (benua = [], negara = null) => { const { c, l } = D1; c.clearRect(0, 0, l, l / 2); for (const q of N) if (benua.includes(q.b)) { jejak(c, l, q.P); c.globalAlpha = 0.86; c.fillStyle = WARNA[q.b]; c.fill('evenodd'); c.globalAlpha = 1; c.lineWidth = l / 1900; c.strokeStyle = 'rgba(255,255,255,.8)'; c.stroke(); } if (negara) { jejak(c, l, negara.P); c.fillStyle = negara.n === 'Indonesia' ? '#E0322B' : '#FFC62E'; c.fill('evenodd'); c.lineWidth = l / 620; c.strokeStyle = '#fff'; c.stroke(); } D1.t.needsUpdate = true; A.W.minta(); };
  const garis = benda(new T.TorusGeometry(RJ * 1.008, 0.022, 10, 160), new T.MeshBasicMaterial({ color: '#FFD321' })); garis.rotation.x = Math.PI / 2; garis.castShadow = false; putar.add(garis);
  // Pesawat kecil yang ditumpangi Kancil mengikuti tempat yang sedang dibahas.
  const ps = new T.Group(), merah = bahan('#E5452F', { roughness: 0.35, clearcoat: 0.5 }), putih = bahan('#FFF6E6', { roughness: 0.4 }), bd = benda(kapsul(0.11, 0.34), merah); bd.rotation.x = Math.PI / 2; const sy = kotak(0.82, 0.03, 0.18, putih, 0.012), ek = kotak(0.3, 0.025, 0.1, putih, 0.01), sr = kotak(0.025, 0.16, 0.1, putih, 0.01), bl = grup(kotak(0.34, 0.035, 0.015, '#3A2A1A', 0.007)); ek.position.set(0, 0.03, -0.25); sr.position.set(0, 0.1, -0.25); bl.position.z = 0.3; ps.add(bd, sy, ek, sr, bl); const kp = A.kancil(0.34, 0, 0.0, 0), kpt = benda(new T.TorusGeometry(0.108, 0.018, 8, 24).rotateX(Math.PI / 2), bahan('#5A3018', { roughness: 0.6 }), 0, 0.104, 0); kp.position.set(0, 0.035, 0); kp.kaki.forEach((q) => { q.visible = false; }); kp.userData.duduk = true; ps.add(kp, kpt); ps.position.set(-0.95, 3.35, 1.75); ps.scale.setScalar(0.62); A.S.add(ps);
  const kc = A.tanpaKancil(); kc.rotation.y = -0.5;
  const S = { y: -R1 * 118 - Math.PI / 2, x: 0.05 }, K = { ...S }; let pelan = true, buka = [], pilih = null, n = 0, ditunjuk = null, garisAda = false;
  const duniaTitik = (x, y, r = RJ * 1.02) => () => { const q = putar.localToWorld(arah(x, y, r)); return q.z < G.position.z + 0.35 ? V(0, 99, 0) : q; };
  const hadap = (x, y) => { const t = -Math.PI / 2 - x * R1, d = ((t - S.y) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI; S.y += d; S.x = jepit(y * R1, -1.15, 1.15); pelan = false; ditunjuk = [x, y]; A.W.minta(); };
  const pergi = async (x, y) => { hadap(x, y); bunyi.terbang?.(); await A.jeda(0.9); }, laut = (k) => [duniaTitik(...LAUT[k]), SAMUDRA[k]], benuaL = (i) => [duniaTitik(...PUSAT[i]), BENUA[i]], negaraL = (q) => [duniaTitik(...q.t, RJ * 1.03), q.n];
  const cariTitik = (p) => { const q = putar.worldToLocal(p.clone()).normalize(), y = Math.asin(jepit(q.y, -1, 1)) / R1, x = Math.atan2(-q.z, q.x) / R1; let i = N.findIndex((m) => x >= m.k[0] && x <= m.k[2] && y >= m.k[1] && y <= m.k[3] && diDalam(x, y, m.P)); if (i < 0) { let d = 1.3; N.forEach((m, j) => { if (m.k[2] - m.k[0] < 6) { const e = Math.hypot((m.t[0] - x) * Math.cos(y * R1), m.t[1] - y); if (e < d) { d = e; i = j; } } }); } return i < 0 ? `l-${perairan(x, y)}-${x.toFixed(1)}_${y.toFixed(1)}` : `n-${i}`; };
  bumi.userData.kunci = cariTitik; const ID = N.findIndex((q) => q.n === 'Indonesia'), PILIH = ['Indonesia', 'Malaysia', 'Jepang', 'Tiongkok', 'India', 'Arab Saudi', 'Mesir', 'Afrika Selatan', 'Prancis', 'Rusia', 'Amerika Serikat', 'Brasil', 'Australia', 'Antarktika'].map((x) => N.findIndex((q) => q.n === x));
  let kata = '';
  return { ketuk: [bumi], diketuk: (k) => A.tekan(k), geser: (dx, dy) => { S.y += dx * 0.007; S.x = jepit(S.x + dy * 0.006, -1.3, 1.3); pelan = false; ditunjuk = null; return true; },
    saat: (s) => { n = 0; pilih = null; kata = ''; garisAda = ['garis', 'kita', 'kita2', 'cari', 'bebas'].includes(s.k) && s.k !== 'garis'; garis.visible = garisAda; buka = s.k === 'samudra' ? [0, 1, 2, 3, 4, 5, 6] : []; pelan = ['awal', 'cari', 'bebas'].includes(s.k); ditunjuk = null; sorot(buka, s.k === 'kita2' ? N[ID] : null); if (s.k === 'kita2') { hadap(...N[ID].t); A.tandai([negaraL(N[ID])]); } if (s.k === 'garis') hadap(110, 8); if (s.k === 'kita') hadap(-20, 10); if (s.k === 'cari') S.x = 0.1; },
    jalan: async (s) => { if (s.k === 'awal') { pelan = false; n++; bunyi.geser(); const a = S.y; await A.main(1.9, (k) => { S.y = a + Math.PI * 2 * k * k * (3 - 2 * k); }); return; }
      if (s.k === 'benua') { const i = [0, 5, 1, 2, 3, 4, 6][n++]; await pergi(...PUSAT[i]); buka.push(i); sorot(buka); bunyi.tumpuk(); A.tandai([benuaL(i)]); await A.jeda(0.9); return; }
      if (s.k === 'samudra') { const k = Object.keys(LAUT)[n++]; A.tandai([]); await pergi(...LAUT[k]); A.tandai([laut(k)]); await A.jeda(0.9); return; }
      if (s.k === 'garis') { garis.visible = true; bunyi.geser(); await A.main(1.6, (k) => { garis.scale.setScalar(1 + (1 - k) ** 2 * 0.5); }); garis.scale.setScalar(1); A.tandai([[duniaTitik(96, 0), 'Garis khatulistiwa'], [duniaTitik(112, 52), 'Utara'], [duniaTitik(112, -48), 'Selatan']]); await A.jeda(0.6); return; }
      await pergi(...N[ID].t); sorot([], N[ID]); bunyi.benar(); A.tandai([negaraL(N[ID])]); await A.jeda(0.6); },
    tombol: (s) => (s.k === 'cari' && s.coba !== 'Indonesia' ? [['b0', 'Asia', true], ['b1', 'Afrika', true], ['b2', 'Eropa', true], ['pasifik', 'Samudra Pasifik', true], ['hindia', 'Samudra Hindia', true]] : PILIH.map((i) => [`n-${i}`, N[i].n, true])),
    tekan: async (k, s) => { let b = null, l = null, q = null, di = null; if (/^b\d$/.test(k)) b = Number(k[1]); else if (k in LAUT) l = k; else if (k[0] === 'l') { const [, a, xy] = k.match(/^l-(\w+)-(.*)$/); l = a; di = xy.split('_').map(Number); } else { q = N[Number(k.slice(2))]; if (s.coba === 'b1') b = q.b; }
      pelan = false; if (b !== null) { pilih = `b${b}`; kata = kataBenua(b); hadap(...PUSAT[b]); sorot([b]); A.tandai([benuaL(b)]); } else if (l) { pilih = l; kata = KATA_SAMUDRA[l]; if (di) ditunjuk = di; else hadap(...LAUT[l]); sorot(); A.tandai(l === 'laut' ? [[duniaTitik(...di), 'Laut']] : di ? [[duniaTitik(...di), SAMUDRA[l]]] : [laut(l)]); } else { pilih = q.n; kata = kataNegara(q.n, q.b); hadap(...q.t); sorot([], q); A.tandai([negaraL(q)]); } await A.jeda(0.35); },
    cek: (s) => (s.bebas ? kata : pilih === s.coba ? true : kata), baca: () => '',
    langkah: (dt, t) => { if (pelan && !diamSaja()) S.y += dt * 0.12; const e = diamSaja() ? 1 : 1 - Math.exp(-dt * 4.5); K.y += (S.y - K.y) * e; K.x += (S.x - K.x) * e; putar.rotation.y = K.y; G.rotation.x = K.x; G.updateMatrixWorld(true); bl.rotation.z = t * 22;
      // Pesawatnya melayang di depan globe, sedikit di atas tempat yang dituju.
      const q = V(Math.sin(t * 0.7) * 0.35 - 0.95, 3.35 + Math.sin(t * 1.3) * 0.08, 1.75); ps.position.lerp(q, e); ps.rotation.set(0.05, 1.25 + Math.sin(t * 0.7) * 0.2, Math.sin(t * 1.1) * 0.12); } };
};
export const pasang = (p) => kelas3(p, { id: 'globe', label: 'Globe di atas meja, dengan benua, samudra, dan negara', latar: 'meja', buat: globe, kamera: { pusat: V(0, 2.2, 0), sisi: 2.3, r: 8.2, ph: 1.4, th: 0, minR: 4.2 } });
