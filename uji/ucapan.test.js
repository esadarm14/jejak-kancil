// Soal TK dan kelas 1 harus bisa dibacakan seluruhnya dari rekaman.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { buatPR } from '../js/tampil/pr.js';
import { bisaPR } from '../js/maju.js';
import { buatSoal } from '../js/soal/mesin.js';
import { idUcap, jam, potong, ucapanPR, ucapanSoal } from '../js/soal/ucapan.js';
import { UCAP } from '../js/soal/rekaman-soal.js';
import { babBersuara, naskahSoal } from '../alat/naskah-soal.mjs';

const teks = (h) => potong(h).map((p) => (p.en ? `[${p.t}]` : p.t)).join(' / ');
test('bilangan, tanda, jam, dan kata Inggris menjadi ucapan yang wajar', () => {
  assert.equal(teks('5 + 4 = …'), 'lima / tambah / empat / sama dengan / berapa?');
  assert.equal(teks('Tanda yang tepat: <b>15 … 14</b>'), 'tanda yang tepat. / lima belas / titik titik / empat belas.');
  assert.equal(teks('Joko punya 13 buku cerita.'), 'joko punya / tiga belas / buku cerita.');
  assert.equal(teks('Apa arti <b lang="en">White</b>?'), 'apa arti / [white]'); assert.equal(teks('Kamu …'), 'apa yang kamu lakukan?');
  assert.equal(teks('Good night'), '[good night]'); assert.equal(teks('What is your name? artinya Siapa namamu?'), '[what is your name?] / artinya / siapa namamu?'); assert.equal(teks('"black" artinya "hitam".'), '[black] / artinya / hitam.');
  assert.equal(jam('07.30'), 'pukul tujuh lewat tiga puluh menit');
  const q = buatSoal('hitungBenda', { maks: 5 }, 7); assert.equal(ucapanSoal(q).length, 1 + q.opsi.length);
});
test('setiap ucapan soal TK dan kelas 1 punya rekaman', () => {
  const kurang = new Set(), cek = (p) => { if (!UCAP.has(idUcap(p))) kurang.add(p.t); };
  naskahSoal(250, 90000).forEach(cek);
  for (const b of babBersuara.filter(bisaPR)) for (let s = 1; s < 300; s++) for (const { q, jawab } of buatPR(b, s * 31)) ucapanPR(q, q.opsi[jawab]).forEach(cek);
  assert.deepEqual([...kurang], []);
  for (const id of UCAP) assert.ok(existsSync(new URL(`../suara/soal/${id}.mp3`, import.meta.url)), id);
});
