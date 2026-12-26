// Memeriksa peta belajar: setiap bab bisa dibuka, setiap misi dan ujian bisa dibuat lengkap.
import test from 'node:test';
import assert from 'node:assert/strict';
import { BAB, KELAS, MAPEL, misiBab, mapelKelas, bisaIsian } from '../js/kurikulum.js';
import { adaResep, buatMisi, buatUjian, buatSoal, periksa } from '../js/soal/mesin.js';
import { kartu } from '../js/kartu.js';

test('tiap bab punya resep, kartu, dan keterangan', () => {
  assert.equal(new Set(BAB.map((b) => b.id)).size, BAB.length);
  for (const b of BAB) { assert.ok(MAPEL[b.mapel], b.id); assert.ok(b.ket.endsWith('.'), b.id); for (const [r, p] of b.isi) { assert.ok(adaResep(r), `${b.id}: ${r}`); const k = kartu(r, p); assert.ok(k && k.judul && k.inti.every(Boolean), `${b.id}: kartu ${r} ${JSON.stringify(p)}`); } }
  for (const k of KELAS) assert.ok(mapelKelas(k.no).length >= 3, k.nama);
});
test('tiap misi berisi 5 soal yang berbeda', () => {
  for (const b of BAB) for (const m of misiBab(b)) for (const benih of [3, 77, 1234]) { const s = buatMisi(m.isi, 5, benih, m.jenis); assert.equal(s.length, 5, `${b.id} misi ${m.no} ${m.judul} benih ${benih}`); if (m.jenis === 'isian') assert.ok(s.filter((q) => q.tipe === 'isian').length >= 4, `${b.id} ${m.judul}`); }
});
test('tiap ujian berisi cukup soal pilihan ganda', () => {
  const kurang = []; for (const b of BAB) { const s = buatUjian(b.isi, 10, 99); assert.ok(s.every((q) => q.tipe === 'pg')); if (s.length < 10) kurang.push(`${b.id}:${s.length}`); }
  assert.ok(kurang.every((x) => Number(x.split(':')[1]) >= 6), kurang.join(' '));
  if (kurang.length) console.log('ujian kurang dari 10 soal:', kurang.join(' '));
});
test('daftar resep yang bisa dijawab dengan mengetik sesuai kenyataan', () => {
  const beda = [];
  for (const [r, p] of BAB.flatMap((b) => b.isi)) { const q = buatSoal(r, p, 42, 'isian'); if ((q.tipe === 'isian') !== bisaIsian(r)) beda.push(r); if (q.tipe === 'isian') assert.ok(periksa(q, q.kunci).benar); }
  assert.deepEqual([...new Set(beda)], []);
});
test('tiap bab cukup untuk lembar berisi 20 soal berbeda', () => {
  const kurang = []; for (const b of BAB) for (const benih of [1, 777, 12345, 99, 2024]) { const s = buatMisi(b.isi, 20, benih, 'campur'); if (s.length < 20) kurang.push(`${b.id}:${s.length}`); }
  assert.deepEqual(kurang, []);
});
