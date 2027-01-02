import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KONFIG } from '../js/konfig.js';
import { ASAL, LANGKAH, jumlahkan, kenaliAsal, tautanAsal } from '../js/hitung.js';

const simpanan = new Map(), kiriman = [];
globalThis.localStorage = { getItem: (k) => simpanan.get(k) ?? null, setItem: (k, v) => simpanan.set(k, v), removeItem: (k) => simpanan.delete(k) };
const atur = (situs, nav = {}) => { globalThis.location = { href: situs }; Object.defineProperty(globalThis, 'navigator', { value: nav, configurable: true }); };
let oke = true; globalThis.fetch = async (u, o) => { kiriman.push({ u, ...o }); return { ok: oke }; };
const { hitung } = await import('../js/hitung.js');

test('satu perangkat dihitung sekali per langkah, dan yang dikirim hanya nama langkahnya', async () => {
  atur(KONFIG.situs); await hitung('misi'); assert.equal(kiriman.length, 0, 'belum lewat halaman depan');
  oke = false; await hitung('buka'); oke = true; await hitung('buka'); await hitung('buka'); assert.equal(kiriman.length, 2, 'yang gagal dicoba lagi sekali');
  await hitung('mulai'); await hitung('misi'); await hitung('misi'); assert.deepEqual(kiriman.map((k) => k.body), ['buka', 'buka', 'mulai', 'misi'].map((l) => JSON.stringify({ p_langkah: l, p_asal: 'lain' })));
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
test('asal pengunjung dikenali dari tautan bertanda, lalu dari situs asal dan perambannya', () => {
  for (const [id] of ASAL) assert.equal(kenaliAsal({ cari: new URL(tautanAsal(id)).search, agen: 'Instagram 300' }), id);
  const r = (rujukan) => kenaliAsal({ rujukan }), a = (agen) => kenaliAsal({ agen });
  assert.deepEqual(['https://www.tiktok.com/', 'https://l.instagram.com/', 'https://l.threads.com/', 'https://www.youtube.com/', 'https://youtu.be/x', 'android-app://com.google.android.youtube/', 'android-app://com.whatsapp/', 'https://www.google.com/', 'https://palsutiktok.com/', ''].map(r), ['tiktok', 'instagram', 'threads', 'youtube', 'youtube', 'youtube', 'whatsapp', 'lain', 'lain', 'lain']);
  assert.deepEqual(['Mozilla/5.0 Mobile Instagram 300.0', 'Mozilla/5.0 Mobile Barcelona 320.0', 'Mozilla/5.0 musical_ly_33 BytedanceWebview', 'Mozilla/5.0 Chrome/130'].map(a), ['instagram', 'threads', 'tiktok', 'lain']);
  assert.equal(kenaliAsal({ cari: '?dari=jahat' }), 'lain');
  const sql = readFileSync('server/skema.sql', 'utf8'); for (const [id] of ASAL) assert.ok(sql.match(/p_asal in \(([^)]*)\)/)[1].includes(`'${id}'`));
});
