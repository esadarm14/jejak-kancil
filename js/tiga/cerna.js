// Lab pencernaan: suapi Nara, lalu ikuti makanannya dari mulut sampai keluar.
import { $ } from '../alat.js';
import { bunyi } from '../suara.js';
import { diamSaja } from '../gerak.js';
import { T, halus, jepit } from './panggung.js';
import { ORGAN, buatTubuh } from './tubuh.js';
import { RUANG, SARI } from './dalam.js';
import { jelajah } from './jelajah.js';

const MAKANAN = { nasi: ['Nasi', '#F6ECCF'], pisang: ['Pisang', '#F2CB55'], wortel: ['Wortel', '#EE7F2D'] };
Object.assign(RUANG.mulut, { bunyi: 'kertas' }); RUANG.halus.kunci = SARI;

const buatMakanan = (id) => { const g = new T.Group(), b = (geo, c) => g.add(new T.Mesh(geo, new T.MeshPhysicalMaterial({ color: c, roughness: 0.5, clearcoat: 0.4 }))); if (id === 'nasi') { b(new T.SphereGeometry(0.2, 24, 16).scale(1.1, 0.9, 0.9), '#FFFDF2'); for (let i = 0; i < 60; i++) { const o = new T.Mesh(new T.SphereGeometry(0.032, 8, 6).scale(1.7, 1, 1), g.children[0].material), a = i * 2.4, y = 1 - (i / 59) * 2, r = Math.sqrt(1 - y * y); o.position.set(Math.cos(a) * r * 0.21, y * 0.17, Math.sin(a) * r * 0.175); o.rotation.set(i, i * 2, i * 3); g.add(o); } } else if (id === 'pisang') { b(new T.TorusGeometry(0.26, 0.085, 16, 30, 2.1).rotateZ(3.7), '#F7D046'); b(new T.SphereGeometry(0.07, 12, 8).translate(-0.22, -0.13, 0), '#8A6A20'); } else { b(new T.ConeGeometry(0.12, 0.5, 24).rotateZ(Math.PI / 2 + 0.3), '#F07E26'); for (const s of [-0.3, 0, 0.3]) { const o = new T.Mesh(new T.ConeGeometry(0.03, 0.22, 8), new T.MeshStandardMaterial({ color: '#3FA045' })); o.position.set(0.31, 0.1 + s * 0.2, s * 0.2); o.rotation.z = -1.2 + s; g.add(o); } } return g; };

function buat({ W, N, masuk, tulis }) {
  const B = buatTubuh(), { S } = W; N.makanan = 'nasi'; let terbang = null;
  // Butiran alur makanan
  const BUTIR = 110, al = new T.InstancedMesh(new T.SphereGeometry(0.03, 10, 8), new T.MeshBasicMaterial({ depthTest: false, transparent: true, opacity: 0.95 }), BUTIR), m4 = new T.Matrix4(), v = new T.Vector3(), w = new T.Color(), TAHAP = [[0, '#FFFFFF'], [B.batas.lambung, '#FFF3C4'], [B.batas.halus, '#FFE25A'], [B.batas.besar, '#F0A83C'], [1, '#8A4F22']].map(([s, c]) => [s, new T.Color(c)]); al.renderOrder = 2; al.frustumCulled = false; al.visible = false; for (let i = 0; i < BUTIR; i++) al.setColorAt(i, w.set('#fff')); S.add(al);
  const suapi = (id) => { if (terbang || N.sibuk) return; N.makanan = id; N.siapMasuk = true; N.pilih = null; W.K.pusat.set(0, 2.2, 0.3); W.K.r = 6.4; W.K.th = 0.35; W.K.ph = 1.45; const g = buatMakanan(id); g.scale.setScalar(1.25); S.add(g); terbang = { g, t: 0 }; bunyi.petik(); tulis(); };
  return Object.assign(B, {
    klik: (d) => { if (!d.suap) return false; suapi(d.suap); return true; }, sibuk: () => Boolean(terbang), batal: () => { if (terbang) S.remove(terbang.g); terbang = null; },
    langkah(dt, t) {
      let buka = 0; if (terbang) { terbang.t += dt / (diamSaja() ? 0.2 : 1.9); W.terus(); const k = Math.min(1, terbang.t), g = terbang.g; buka = halus(0.35, 0.6, k); g.position.set(1.5 * (1 - halus(0, 0.75, k)), 2.37 + 0.55 * Math.sin(k * 3) * (1 - k), 2 - 1.35 * halus(0.1, 0.95, k)); g.rotation.y = k * 2; g.scale.setScalar(1.25 - 0.75 * halus(0.7, 1, k)); if (k >= 1) { S.remove(g); terbang = null; bunyi.kertas(); masuk('mulut'); } }
      B.M.scale.y += (1 + buka * 0.9 - B.M.scale.y) * Math.min(1, dt * 9); B.gigi[0].position.y = buka * 0.02; B.gigi[1].position.y = -buka * 0.02;
      al.visible = N.alur; if (!N.alur) return; for (let i = 0; i < BUTIR; i++) { const s = (i / BUTIR + t * 0.012) % 1; B.pada(s, v); m4.makeTranslation(v.x, v.y + B.G.position.y, v.z); al.setMatrixAt(i, m4); let j = 0; while (j < TAHAP.length - 2 && s > TAHAP[j + 1][0]) j++; al.setColorAt(i, w.lerpColors(TAHAP[j][1], TAHAP[j + 1][1], jepit((s - TAHAP[j][0]) / (TAHAP[j + 1][0] - TAHAP[j][0])))); } al.instanceMatrix.needsUpdate = al.instanceColor.needsUpdate = true;
    },
  });
}
export const pasang = (p) => jelajah(p, {
  ORGAN, RUANG, buat, label: 'Tubuh tembus pandang dengan organ pencernaan', namaAlur: 'Alur makanan', awal: 'mulut', tungguAwal: true, warna: (N) => MAKANAN[N.makanan][1],
  alat: `<div class="deret3" role="group" aria-label="Suapi makanan">${Object.entries(MAKANAN).map(([id, [n]]) => `<button type="button" class="suap" data-suap="${id}">Suapi ${n.toLowerCase()}</button>`).join('')}</div>`,
  tugas: (diRuang, kuis) => [
    diRuang('mulut', 'Nara lapar! Suapi satu makanan, lalu ikut masuk dan kunyah sampai halus.', 'Gigi memotong dan menggiling, air liur membuat makanan lunak.'),
    diRuang('kerongkongan', 'Kita di kerongkongan. Ketuk dindingnya supaya ototnya mendorong makanan turun.', 'Otot meremas bergantian. Itulah gerak peristaltik.'),
    diRuang('lambung', 'Kita di lambung, di atas kolam asam! Ketuk gumpalan makanan sampai hancur.', 'Asam dan enzim mengubah makanan menjadi bubur.'),
    diRuang('halus', 'Kita di usus halus. Ketuk butir sari makanan supaya diserap jonjot.', 'Sari makanan masuk ke darah, lalu dibawa ke seluruh tubuh.'),
    diRuang('besar', 'Kita di usus besar. Ketuk tetes air supaya diserap dinding usus.', 'Air diserap, jadi sisanya makin padat.'),
    diRuang('rektum', 'Hampir selesai! Dorong sisa makanannya sampai keluar.', 'Sisa makanan keluar lewat anus saat buang air besar.'),
    kuis(['halus'], 'Kita sudah di luar. Organ mana yang menyerap sari makanan? Putar tubuhnya, lalu ketuk organnya.', 'Jonjotnya yang menyerap sari makanan tadi.'),
    kuis(['hati', 'empedu', 'pankreas'], 'Terakhir. Ketuk satu organ yang membantu pencernaan, tapi tidak dilewati makanan.', 'Tadi kita memang tidak lewat di sana, tapi cairannya ikut membantu.')],
});
