import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KONFIG } from '../js/konfig.js';
import { LANGKAH, jumlahkan } from '../js/hitung.js';

const simpanan = new Map(), kiriman = [];
globalThis.localStorage = { getItem: (k) => simpanan.get(k) ?? null, setItem: (k, v) => simpanan.set(k, v), removeItem: (k) => simpanan.delete(k) };
const atur = (situs, nav = {}) => { globalThis.location = { href: situs }; Object.defineProperty(globalThis, 'navigator', { value: nav, configurable: true }); };
let oke = true; globalThis.fetch = async (u, o) => { kiriman.push({ u, ...o }); return { ok: oke }; };
const { hitung } = await import('../js/hitung.js');

test('satu perangkat dihitung sekali per langkah, dan yang dikirim hanya nama langkahnya', async () => {
  atur(KONFIG.situs); await hitung('misi'); assert.equal(kiriman.length, 0, 'belum lewat halaman depan');
  oke = false; await hitung('buka'); oke = true; await hitung('buka'); await hitung('buka'); assert.equal(kiriman.length, 2, 'yang gagal dicoba lagi sekali');
  await hitung('mulai'); await hitung('misi'); await hitung('misi'); assert.deepEqual(kiriman.map((k) => k.body), ['buka', 'buka', 'mulai', 'misi'].map((l) => JSON.stringify({ p_langkah: l })));
  assert.ok(kiriman.every((k) => k.credentials === 'omit' && k.referrerPolicy === 'no-referrer' && !k.headers.Authorization));
});
test('alamat lain, peramban otomatis, dan yang menolak dilacak tidak dihitung', async () => {
  for (const [s, n] of [['http://localhost:4174/', {}], [KONFIG.situs, { webdriver: true }], [KONFIG.situs, { globalPrivacyControl: true }], [KONFIG.situs, { doNotTrack: '1' }]]) { simpanan.clear(); atur(s, n); await hitung('buka'); }
  assert.equal(kiriman.length, 4);
});
test('langkahnya sama dengan di server, dan jumlahnya benar', () => {
  const sql = readFileSync('server/skema.sql', 'utf8'); assert.ok(sql.includes(`langkah in (${LANGKAH.map(([l]) => `'${l}'`).join(', ')})`));
  const b = [{ hari: '2027-01-02', langkah: 'buka', jumlah: 5 }, { hari: '2027-01-01', langkah: 'buka', jumlah: 3 }, { hari: '2027-01-02', langkah: 'misi', jumlah: 1 }];
  assert.deepEqual(jumlahkan(b), { buka: 8, mulai: 0, misi: 1 }); assert.deepEqual(jumlahkan(b, '2027-01-02'), { buka: 5, mulai: 0, misi: 1 });
});
