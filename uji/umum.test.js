// Memeriksa soal IPAS, Bahasa Indonesia, Bahasa Inggris, dan Pendidikan Pancasila langsung terhadap datanya.
import test from 'node:test';
import assert from 'node:assert/strict';
import { umum } from '../js/soal/umum.js';
import { PASANG, KELOMPOK, PILIH, URUT_KATA } from '../js/soal/data.js';
import { daftarkan, buatSoal, periksa } from '../js/soal/mesin.js';

daftarkan(umum);
const semua = [
  ...Object.keys(PASANG).filter((s) => s !== 'baku').flatMap((set) => [['pasangan', { set }], ['pasangan', { set, balik: true }]]),
  ...Object.keys(KELOMPOK).map((set) => ['kelompok', { set }]), ...Object.keys(PILIH).map((set) => ['pilih', { set }]), ...Object.keys(URUT_KATA).map((set) => ['urutKata', { set }]),
  ...['sukuKata', 'susunSuku', 'kataBaku', 'imbuhanMe', 'tobe', 'presentS', 'past', 'lebihDari', 'sedang', 'pasif', 'letak'].map((x) => [x, {}]),
];
const tulisan = (q) => [q.tanya, ...q.langkah, ...(q.opsi || []).flatMap((o) => [o.teks, o.jelas]), q.kunciTeks, q.terbalik, q.acakan].filter((x) => x != null).join(' | ');

for (const [nama, p] of semua) {
  test(`${nama} ${JSON.stringify(p)}`, () => {
    for (let i = 1; i <= 300; i++) {
      const q = buatSoal(nama, p, i * 104729), di = `benih ${q.benih}: ${q.tanya}`, t = tulisan(q);
      assert.doesNotMatch(t, /undefined|NaN|null|\[object|\{\w*\}/, di);
      if (p.set !== 'kapital') assert.doesNotMatch(t.replace(/<[^>]+>/g, ''), /[.?!]\.(?!\.)|\s[.,?!](\s|$)|  /, `tanda baca, ${di} ${t}`);
      assert.ok(q.langkah.length >= 3 && q.topik, di);
      if (q.tipe === 'urut') { assert.notDeepEqual(q.acak, q.urutan, di); assert.deepEqual([...q.acak].sort(), [...q.urutan].sort()); assert.ok(periksa(q, q.urutan).benar); assert.ok(!periksa(q, q.acak).benar); continue; }
      assert.equal(q.opsi.filter((o) => o.benar).length, 1, di);
      assert.equal(new Set(q.opsi.map((o) => (['kapital', 'pewarisan'].includes(p.set) ? o.teks : o.teks.toLowerCase()))).size, q.opsi.length, `pilihan kembar, ${di} ${q.opsi.map((o) => o.teks)}`);
      const min = nama === 'tobe' || (p.set && KELOMPOK[p.set]) ? 3 : 4;
      assert.ok(q.opsi.length >= (nama === 'sukuKata' ? 3 : min), `pilihan kurang, ${di} ${q.opsi.map((o) => o.teks)}`);
      q.opsi.filter((o) => !o.benar).forEach((o) => { assert.ok(o.jelas.length > 10, di); assert.ok(o.belok >= 0 && o.belok < q.langkah.length, di); });
      if (nama === 'kelompok') { // tidak boleh ada pilihan salah yang sebenarnya sekelompok dengan kunci
        const G = KELOMPOK[p.set].grup, anggota = G[q.d.g].isi.map((x) => x[0]);
        if (q.kunci === q.d.x) q.jebakan.forEach((j) => assert.ok(!anggota.includes(j.nilai), di)); else assert.ok(G[q.kunci].isi.some((x) => x[0] === q.d.x), di);
      }
      if (nama === 'pasangan') { // pilihan salah tidak boleh ikut berpasangan dengan yang ditanyakan
        const D = PASANG[p.set].data; assert.ok(D.some(([a, b]) => q.tanya.toLowerCase().includes((q.kunci === b ? a : b).toLowerCase())), di);
      }
    }
  });
}
test('data tidak memuat baris kembar dan tiap anggota hanya di satu kelompok', () => {
  for (const [k, S] of Object.entries(PASANG)) { const a = S.data.map((x) => x[0]); assert.equal(new Set(a).size, a.length, k); S.data.forEach((x) => x.forEach((y) => assert.ok(y && y.trim() === y, `${k}: ${x}`))); }
  for (const [k, S] of Object.entries(KELOMPOK)) { const a = Object.values(S.grup).flatMap((g) => g.isi.map((x) => x[0])); assert.equal(new Set(a).size, a.length, k); Object.values(S.grup).forEach((g) => g.isi.forEach((x) => assert.equal(x.length, 2, `${k}: ${x}`))); assert.ok(S.salah, k); }
  for (const [k, S] of Object.entries(PILIH)) S.isi.forEach((q) => { assert.equal(q.s.length, 3, k); assert.equal(q.l.length, 3, k); assert.ok(q.l[2].includes('<b>'), `${k}: ${q.t}`); });
});
