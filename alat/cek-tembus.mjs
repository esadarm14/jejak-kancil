// Memeriksa apakah ada tokoh (Kancil atau orang) yang tembus benda lain di lab 3D, di semua langkah dan selama bergerak.
// node alat/cek-tembus.mjs [alamat] [id lab,id lab | bagian/jumlah] [tegak|lebar]. Keluar dengan galat kalau ada yang tembus.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [, , alamat = 'http://127.0.0.1:4174/', pilih = '1/1', bentuk = 'tegak'] = process.argv, UKURAN = bentuk === 'lebar' ? { width: 1280, height: 720 } : { width: 390, height: 844 };
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

/** Jalan di halaman: waktu dipercepat, gambar tidak dilukis, dan tiap bingkai ketiga diperiksa. */
const pasang = () => {
  let jam = performance.now(); window.requestAnimationFrame = (f) => setTimeout(() => { jam += 45; f(jam); }, 4); window.cancelAnimationFrame = clearTimeout;
  window.TEMBUS = new Map(); window.LANGKAH = ''; let putaran = 0;
  const pasangPada = (el) => { const api = el.dunia; if (!api || api.dicek) return; api.dicek = true; api.R.render = () => { if (putaran++ % 3 === 0) periksa(api); }; };
  setInterval(() => document.querySelectorAll('.kanvas3').forEach(pasangPada), 30);
  const tampak = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }, di = (o, r) => { for (let q = o; q; q = q.parent) if (q === r) return true; return false; };
  const nama = (o) => { const N = []; for (let q = o; q && q.parent; q = q.parent) N.push(q.userData.kunci ?? q.parent.children.indexOf(q)); return N.reverse().join('>'); };
  const periksa = (api) => {
    const { T, S } = api, V = T.Vector3, Kotak = (window.KOTAK ||= (() => { const g = new T.SphereGeometry(1, 3, 2); g.computeBoundingBox(); return g.boundingBox.constructor; })()), tokoh = [], benda = []; S.updateMatrixWorld(true);
    S.traverse((o) => { if (o.userData.tokoh && tampak(o) && o.getWorldScale(new V()).x > 0.15) tokoh.push(o); else if (o.isMesh && o.geometry.attributes.position && tampak(o)) benda.push(o); }); if (!tokoh.length) return;
    for (const K of tokoh) {
      const u = K.getWorldScale(new V()).y * (K.userData.tokoh === 'orang' ? 1.72 : 1.45), bagian = []; let kotak = new Kotak();
      // Tiap bagian badan: titik tengah dan titik-titik permukaannya.
      K.traverse((o) => { if (!o.isMesh || !tampak(o)) return; const P = o.geometry.attributes.position, L = [], c = new V(), bx = new Kotak(), n = Math.max(1, Math.floor(P.count / 50)); for (let i = 0; i < P.count; i += n) { const v = new V().fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); L.push(v); bx.expandByPoint(v); } bx.getCenter(c); const s = bx.getSize(new V()); if (Math.min(s.x, s.y, s.z) < u * 0.06) return; bagian.push([c, L]); kotak.union(bx); });
      for (const o of benda) {
        if (di(o, K) || o.userData.tokoh) continue; const m = [].concat(o.material)[0]; if (o.userData.bolehTembus || (m.transparent && m.opacity < 0.95) || m.depthWrite === false) continue;
        const g = o.geometry, P = g.attributes.position, I = g.index, M = []; if (!g.boundingBox) g.computeBoundingBox();
        if (o.isInstancedMesh) { for (let i = 0; i < o.count; i++) { const q = new T.Matrix4(); o.getMatrixAt(i, q); M.push(q.premultiply(o.matrixWorld)); } } else M.push(o.matrixWorld);
        for (const q of M) { if (!new Kotak().copy(g.boundingBox).applyMatrix4(q).intersectsBox(kotak)) continue; const a = new V(), e1 = new V(), e2 = new V(), d = new V(), p = new V(), t = new V(), r = new V(), bt = new Kotak(); let parah = 0, di2 = null;
          const jml = I ? I.count : P.count; for (let i = 0; i < jml; i += 3) { const [x, y, z] = [0, 1, 2].map((k) => new V().fromBufferAttribute(P, I ? I.getX(i + k) : i + k).applyMatrix4(q)); bt.makeEmpty(); bt.expandByPoint(x).expandByPoint(y).expandByPoint(z); if (!bt.intersectsBox(kotak)) continue; e1.subVectors(y, x); e2.subVectors(z, x);
            for (const [c, L] of bagian) for (const v of L) { d.subVectors(v, c); const l = d.length(); p.crossVectors(d, e2); const det = e1.dot(p); if (Math.abs(det) < 1e-9) continue; t.subVectors(c, x); const uu = t.dot(p) / det; if (uu < 0 || uu > 1) continue; r.crossVectors(t, e1); const vv = d.dot(r) / det; if (vv < 0 || uu + vv > 1) continue; const s = e2.dot(r) / det; if (s <= 0 || s >= 1) continue; const dalam = (1 - s) * l / u; if (dalam > parah) { parah = dalam; di2 = a.copy(c).addScaledVector(d, s).clone(); } } }
          if (parah > 0.05) { const k = `${window.LANGKAH} | ${K.userData.tokoh} ${nama(K)} x ${o.name || nama(o)}`, l = window.TEMBUS.get(k); if (!l || l[0] < parah) window.TEMBUS.set(k, [parah, (l?.[1] || 0) + 1, di2.toArray().map((x) => +x.toFixed(2))]); else l[1]++; } }
      }
    }
  };
};
const q = await b.newPage(); await q.goto(`${alamat}#lab`); await q.waitForSelector('.kartu-lab'); let L = await q.$$eval('.kartu-lab', (a) => a.map((x) => x.hash.replace('#lab-', ''))); await q.close();
if (/^\d+\/\d+$/.test(pilih)) { const [i, n] = pilih.split('/').map(Number); L = L.filter((_, k) => k % n === i - 1); } else L = pilih.split(',');
let buruk = 0;
for (const id of L) {
  const p = await b.newPage({ viewport: UKURAN }); p.on('pageerror', (e) => console.log(id, 'GALAT', e.message)); await p.addInitScript(pasang); await p.goto(`${alamat}#lab-${id}`);
  if (!await p.waitForSelector('.kanvas3', { timeout: 15000 }).catch(() => null)) { console.log(id, 'tanpa kanvas'); await p.close(); continue; }
  let diam = 0, n = 0; const akhir = Date.now() + 40000;
  while (diam < 6 && Date.now() < akhir) { const r = await p.evaluate(() => { const g = document.querySelector('.guru3') || document, $ = (s) => g.querySelector(s); window.LANGKAH = g.querySelector('.ket-guru')?.textContent.trim() || '?';
    const e = $('[data-aksi]:not([disabled])') || $('[data-o]:not([disabled])') || $('[data-u]:not([disabled])'); if (e) { e.click(); return 1; } const c = [...g.querySelectorAll('[data-k]')]; if (c.length) { window.KE = (window.KE || 0) + 1; c[window.KE % c.length].click(); if (!$('[data-maju]') || window.KE % 8) return 1; } const m = $('[data-maju]'); if (m) { m.click(); return 1; } const t = document.querySelector('[data-lanjut-tugas], [data-tugas-lanjut]'); if (t) { t.click(); return 1; } return 0; }); if (r) { diam = 0; n++; } else diam++; await p.waitForTimeout(r ? 260 : 400); }
  const H = await p.evaluate(() => [[...window.TEMBUS], window.LANGKAH, [...document.querySelectorAll('.panggung button, .pandu3 button')].map((x) => x.textContent.trim()).join(',')]); console.log(`${id}: ${n} tekan, akhir "${H[1]}" ${H[0].length ? '' : 'bersih'}${Date.now() > akhir ? ' (waktu habis)' : ''} [${H[2].slice(0, 120)}]`);
  for (const [k, [d, m, v]] of H[0].sort((x, y) => y[1][0] - x[1][0]).slice(0, 14)) { buruk++; console.log(`   ${(d * 100).toFixed(0)}% tinggi, ${m} kali, di ${v} — ${k}`); } await p.close();
}
await b.close(); console.log(buruk ? `${buruk} tembusan` : 'semua bersih'); process.exitCode = buruk ? 1 : 0;
