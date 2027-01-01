// Bintang lab: tersimpan sekali, ikut cadangan, dan menyatu saat dua perangkat digabung.
import test from 'node:test';
import assert from 'node:assert/strict';
import { catatBintang, data, gabung, punyaBintang, rapikan } from '../js/simpan.js';
import { cariLab, rakBintang } from '../js/lab/semua.js';

test('bintang dicatat sekali dan tampil di kartu lab', () => {
  const l = cariLab('cerna'); assert.equal(l.bintang.length, 6); assert.match(rakBintang(l), /0 dari 6 bintang/);
  assert.equal(catatBintang('cerna', 'mulut'), true); assert.equal(catatBintang('cerna', 'mulut'), false);
  assert.ok(punyaBintang('cerna', 'mulut')); assert.match(rakBintang(l), /1 dari 6 bintang/); assert.equal(rakBintang(cariLab('darah')), '');
});
test('bintang lolos perapian, yang rusak dibuang, dan data lama tetap terbaca', () => {
  const r = (b) => rapikan({ profil: [{ id: 'a', nama: 'A', data: { bintang: b } }] });
  assert.deepEqual(r({ 'cerna:mulut': '2027-01-01', 'cerna:x': 'salah' }).profil[0].data.bintang, { 'cerna:mulut': '2027-01-01' });
  assert.deepEqual(r(undefined).profil[0].data.bintang, {});
  assert.deepEqual(gabung(r({ 'cerna:mulut': '2027-01-02' }), r({ 'cerna:mulut': '2027-01-01', 'cerna:lambung': '2027-01-03' })).profil[0].data.bintang, { 'cerna:mulut': '2027-01-01', 'cerna:lambung': '2027-01-03' });
  assert.ok(data().hari.length);
});
