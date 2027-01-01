// Lab pencernaan: Nara makan nasi, lalu kita ikuti nasinya dari mulut sampai keluar.
import { $ } from '../alat.js';
import { bunyi } from '../suara.js';
import { diamSaja } from '../gerak.js';
import { T, halus, jepit } from './panggung.js';
import { ORGAN, buatTubuh } from './tubuh.js';
import { RUANG, SARI } from './dalam.js';
import { jelajah } from './jelajah.js';
import { CERNA } from '../lab/pelajaran.js';
import { TAMAT_CERNA } from '../lab/naskah.js';
import { tekstur } from './tekstur.js';

const NASI = '#F6ECCF';
Object.assign(RUANG.mulut, { bunyi: 'kertas' }); RUANG.halus.kunci = SARI;

/** Sekepal nasi: gumpalan berbutir. */
const buatNasi = () => { const g = new T.Group(), k = tekstur(new T.MeshPhysicalMaterial({ color: '#FFFDF2', roughness: 0.5, clearcoat: 0.4 }), 'bintik', { skala: 2.5, timbul: 0.5, belang: 0.2 }), butir = new T.SphereGeometry(0.032, 8, 6).scale(1.7, 1, 1); g.add(new T.Mesh(new T.SphereGeometry(0.2, 24, 16).scale(1.1, 0.9, 0.9), k)); for (let i = 0; i < 60; i++) { const o = new T.Mesh(butir, k), a = i * 2.4, y = 1 - (i / 59) * 2, r = Math.sqrt(1 - y * y); o.position.set(Math.cos(a) * r * 0.21, y * 0.17, Math.sin(a) * r * 0.175); o.rotation.set(i, i * 2, i * 3); g.add(o); } return g; };

function buat({ W, N, masuk, tulis }) {
  const B = buatTubuh(), { S } = W; let terbang = null;
  // Butiran alur makanan
  const BUTIR = 110, al = new T.InstancedMesh(new T.SphereGeometry(0.045, 12, 8), new T.MeshBasicMaterial({ depthTest: false, transparent: true, opacity: 0.95 }), BUTIR), m4 = new T.Matrix4(), v = new T.Vector3(), w = new T.Color(), TAHAP = [[0, '#FFE600'], [B.batas.lambung, '#FFE600'], [B.batas.halus, '#FFD000'], [B.batas.besar, '#E08A1E'], [1, '#7A4218']].map(([s, c]) => [s, new T.Color(c)]); al.renderOrder = 6; al.frustumCulled = false; al.visible = false; for (let i = 0; i < BUTIR; i++) al.setColorAt(i, w.set('#fff')); S.add(al);
  const suapi = () => { if (terbang || N.sibuk) return; N.siapMasuk = true; N.pilih = null; W.K.pusat.set(0, 2.2, 0.3); W.K.r = 6.4; W.K.th = 0.35; W.K.ph = 1.45; const g = buatNasi(); g.scale.setScalar(1.25); S.add(g); terbang = { g, t: 0 }; bunyi.petik(); tulis(); };
  const dekat = (q) => { let b = 0, d = 9; const a = new T.Vector3(...q); for (let i = 0; i <= 300; i++) { const e = B.pada(i / 300, v).distanceTo(a); if (e < d) { d = e; b = i / 300; } } return b; }, HENTI = { mulut: 0, kerongkongan: dekat(ORGAN.kerongkongan.letak), lambung: B.batas.lambung + 0.02, halus: B.batas.halus + 0.02, besar: B.batas.besar + 0.02, rektum: B.batas.rektum, rangkum: 1 };
  return Object.assign(B, {
    jalan: (a, b, k, o) => B.pada(HENTI[a] + (HENTI[b] - HENTI[a]) * k, o),
    makan: suapi, sibuk: () => Boolean(terbang), batal: () => { if (terbang) S.remove(terbang.g); terbang = null; },
    langkah(dt, t) {
      let buka = 0; if (terbang) { terbang.t += dt / (diamSaja() ? 0.2 : 1.9); W.terus(); const k = Math.min(1, terbang.t), g = terbang.g; buka = halus(0.35, 0.6, k); g.position.set(1.5 * (1 - halus(0, 0.75, k)), 2.37 + 0.55 * Math.sin(k * 3) * (1 - k), 2 - 1.35 * halus(0.1, 0.95, k)); g.rotation.y = k * 2; g.scale.setScalar(1.25 - 0.75 * halus(0.7, 1, k)); if (k >= 1) { S.remove(g); terbang = null; bunyi.kertas(); masuk('mulut'); } }
      B.M.scale.y += (1 + buka * 0.9 - B.M.scale.y) * Math.min(1, dt * 9); B.gigi[0].position.y = buka * 0.02; B.gigi[1].position.y = -buka * 0.02;
      al.visible = N.alur; if (!N.alur) return; for (let i = 0; i < BUTIR; i++) { const s = (i / BUTIR + t * 0.012) % 1; B.pada(s, v); m4.makeTranslation(v.x, v.y + B.G.position.y, v.z); al.setMatrixAt(i, m4); let j = 0; while (j < TAHAP.length - 2 && s > TAHAP[j + 1][0]) j++; al.setColorAt(i, w.lerpColors(TAHAP[j][1], TAHAP[j + 1][1], jepit((s - TAHAP[j][0]) / (TAHAP[j + 1][0] - TAHAP[j][0])))); } al.instanceMatrix.needsUpdate = al.instanceColor.needsUpdate = true;
    },
  });
}
export const pasang = (p) => jelajah(p, {
  ORGAN, RUANG, buat, label: 'Tubuh tembus pandang dengan organ pencernaan', namaAlur: 'Alur makanan', awal: 'mulut', bintang: 'cerna', tamat: TAMAT_CERNA, petaAkhir: true, warna: () => NASI,
  alat: '',
  PELAJARAN: CERNA, tugas: (belajar) => [
    belajar('mulut'), belajar('kerongkongan'), belajar('lambung'), belajar('halus'), belajar('besar'), belajar('rektum'), belajar('rangkum')],
});
