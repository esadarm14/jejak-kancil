import test from 'node:test';
import assert from 'node:assert/strict';
import { TUJUAN, langkahTujuan, siapSas, semesterKini } from '../js/tujuan.js';
import { kemasRapor, bukaKiriman } from '../js/kiriman.js';
import { data, catatMisi, catatUjian } from '../js/simpan.js';
import { daftarTopik } from '../js/maju.js';

test('setiap tujuan menunjuk misi dan bab yang ada', () => { for (const t of TUJUAN) { const L = langkahTujuan(t); assert.equal(L.length, t.langkah.length + 1); assert.ok(L.every((x) => x.judul && x.bab && !x.selesai)); } });
test('ujian baru dianggap siap mulai nilai 80', () => {
  catatMisi('3-mtk-3', 1, 2); catatUjian('4-mtk-2', 70, 5); const t = TUJUAN.find((x) => x.id === 'porogapit'); let L = langkahTujuan(t); assert.equal(L[0].selesai, true); assert.equal(L.at(-1).selesai, false);
  catatUjian('4-mtk-2', 80, 5); L = langkahTujuan(t); assert.equal(L.at(-1).selesai, true);
  catatUjian('s-4-mtk-sas-1', 90, 5); assert.equal(siapSas(4, 1).find((x) => x.mapel === 'mtk').siap, true);
});
test('SAS tersedia untuk kelas 1 sampai 9 di kedua semester', () => { for (let k = 1; k <= 9; k++) for (const s of [1, 2]) assert.ok(siapSas(k, s).length > 0, `${k}-${s}`); assert.equal(semesterKini(new Date(2026, 11, 1)), 1); assert.equal(semesterKini(new Date(2027, 4, 1)), 2); });
test('rapor kiriman kembali utuh', () => {
  const d = { ...data(), hari: ['a', 'b'], topik: { porogapit: { b: 3, s: 2, belok: [0, 2] } } }, k = kemasRapor({ nama: 'Bim💛', kelas: 4, data: d, tanggal: '2026-12-26' }), r = bukaKiriman(k);
  assert.match(k, /^[\w-]+$/); assert.equal(r.nama, 'Bim💛'); assert.equal(r.hari, 2); assert.deepEqual(r.topik.porogapit, { b: 3, s: 2, belok: [0, 2] }); assert.equal(daftarTopik(r.topik, r.kelas)[0].persen, 60); assert.ok(r.ujian.some((u) => u.id === '4-mtk-2' && u.nilai === 80));
});
test('tautan rapor yang rusak atau dibuat-buat ditolak', () => {
  const k = (x) => Buffer.from(JSON.stringify(x)).toString('base64url');
  for (const x of ['abc', '', k({}), k([1, 'a', 4, 'x', 1, [], []]), k([1, 5, 4, '2026-12-26', 1, [], []])]) assert.equal(bukaKiriman(x), null);
  const r = bukaKiriman(k([1, 'A', 99, '2026-12-26', -4, [['porogapit', '<b>', -1, ['x']], ['__proto__', 1, 1, []]], [['<img>', 5], ['s-4-mtk-sas-1', 900]]])); assert.equal(r.kelas, null); assert.equal(r.hari, 0); assert.deepEqual(r.topik.porogapit, { b: 0, s: 0, belok: [0] }); assert.deepEqual(r.ujian, [{ id: 's-4-mtk-sas-1', nilai: 100 }]); assert.equal(daftarTopik(r.topik, 0).length, 0);
});
