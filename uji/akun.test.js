// Penggabungan kemajuan dua perangkat, pembagian ujian, dan sakelar akun.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KONFIG } from '../js/konfig.js';
import { BAB, KELAS, mapelKelas, babSumatif, babTka } from '../js/kurikulum.js';
import { buatUjian } from '../js/soal/mesin.js';
import { gabung, rapikan } from '../js/simpan.js';
import { berjualan, babTerbuka, ujianTerbuka } from '../js/akun.js';

const isi = (profil, lain = {}) => rapikan({ v: 1, profil, ...lain });
const p = (id, data = {}, nama = id) => ({ id, nama, kelas: 3, data });
test('gabung memakai kemajuan yang lebih jauh dan tidak menggandakan apa pun', () => {
  const a = isi([p('a', { misi: { x: { timun: 1, kali: 2, ts: 5 } }, topik: { t: { b: 3, s: 1, belok: [1] } }, ujian: { u: [{ nilai: 50, ts: 1, menit: 2 }] }, hari: ['2026-01-02'], cap: { x: '2026-01-02' } })]);
  const b = isi([p('a', { misi: { x: { timun: 3, kali: 1, ts: 9 }, y: { timun: 2, kali: 1, ts: 3 } }, topik: { t: { b: 1, s: 0, belok: [] } }, ujian: { u: [{ nilai: 80, ts: 4, menit: 2 }] }, hari: ['2026-01-01', '2026-01-02'], cap: { x: '2026-01-01' } }), p('b')]);
  const g = gabung(a, b), d = g.profil[0].data;
  assert.deepEqual(d.misi, { x: { timun: 3, kali: 2, ts: 9 }, y: { timun: 2, kali: 1, ts: 3 } }); assert.equal(d.topik.t.b, 3); assert.deepEqual(d.ujian.u.map((x) => x.nilai), [50, 80]);
  assert.deepEqual(d.hari, ['2026-01-01', '2026-01-02']); assert.equal(d.cap.x, '2026-01-01'); assert.equal(g.profil.length, 2); assert.deepEqual(gabung(g, g), g); assert.deepEqual(gabung(g, b).profil[0].data, d);
});
test('profil yang dihapus tidak hidup lagi, dan profil kosong perangkat baru tidak ikut', () => {
  assert.deepEqual(gabung(isi([p('b')], { hapus: ['a'] }), isi([p('a'), p('b')])).profil.map((x) => x.id), ['b']);
  assert.deepEqual(gabung(isi([p('baru', {}, '')]), isi([p('a')])).profil.map((x) => x.id), ['a']);
  assert.equal(gabung(isi([p('a')], { hapus: ['a'] }), isi([p('a')])).profil.length, 1);
});
test('latihan STS, SAS, dan TKA selalu penuh', () => {
  const daftar = [];
  for (const k of KELAS) for (const m of mapelKelas(k.no)) { for (const s of [1, 2]) for (const j of ['sts', 'sas']) daftar.push([`${k.no}-${m}-${j}-${s}`, babSumatif(k.no, m, j, s), KONFIG.soalPerUjian]); const t = babTka(k.no, m); daftar.push([`tka-${k.no}-${m}`, t, KONFIG.soalTka]); }
  const ada = daftar.filter((x) => x[1].length); assert.equal(ada.filter((x) => x[0].startsWith('tka')).length, 4);
  for (const [nama, bab, jumlah] of ada) for (const benih of [1, 99, 5001]) assert.equal(buatUjian(bab.flatMap((b) => b.isi), jumlah, benih).length, jumlah, `${nama} benih ${benih}`);
  for (const k of KELAS.slice(1)) for (const m of mapelKelas(k.no)) { const b = babSumatif(k.no, m, 'sas', 1), c = babSumatif(k.no, m, 'sas', 2); if (b.length) assert.equal(new Set([...b, ...c]).size, BAB.filter((x) => x.kelas === k.no && x.mapel === m).length); }
});
test('selama pembayaran belum dibuka semua bab terbuka', () => { assert.equal(berjualan, false); assert.ok(BAB.every(babTerbuka)); assert.ok(ujianTerbuka()); });
test('harga di situs sama dengan harga di server, dan tidak ada kunci rahasia', () => {
  const sql = readFileSync(new URL('../server/skema.sql', import.meta.url), 'utf8');
  for (const x of KONFIG.paket) assert.ok(sql.includes(`when '${x.id}' then ${x.harga}`), x.id); for (const x of KONFIG.bayar) assert.ok(sql.includes(`'${x.id}'`), x.id);
  assert.ok(!/^sb_secret_/.test(KONFIG.akun.kunci)); if (KONFIG.akun.kunci.startsWith('ey')) assert.equal(JSON.parse(atob(KONFIG.akun.kunci.split('.')[1])).role, 'anon');
});
