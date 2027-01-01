// Soal TK sampai kelas 6 harus bisa dibacakan seluruhnya dari rekaman.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { buatPR } from '../js/tampil/pr.js';
import { bisaPR } from '../js/maju.js';
import { pec } from '../js/alat.js';
import { buatSoal } from '../js/soal/mesin.js';
import { idUcap, potong, ucapanPR, ucapanSoal } from '../js/soal/ucapan.js';
import { UCAP } from '../js/soal/rekaman-soal.js';
import { babBersuara, naskahSoal } from '../alat/naskah-soal.mjs';

const teks = (h) => potong(h, true).map((p) => (p.en ? `[${p.t}]` : p.t)).join(' / ');
test('bilangan, tanda, jam, dan kata Inggris menjadi ucapan yang wajar', () => {
  assert.equal(teks('5 + 4 = …'), 'lima / tambah / empat / sama dengan / berapa?');
  assert.equal(teks('Tanda yang tepat: <b>15 … 14</b>'), 'tanda yang tepat. / lima belas / titik titik / empat belas.');
  assert.equal(teks('Joko punya 13 buku cerita.'), 'joko punya / tiga belas / buku cerita.');
  assert.equal(teks('Apa arti <b lang="en">White</b>?'), 'apa arti / [white]'); assert.equal(teks('Kamu …'), 'apa yang kamu lakukan?');
  assert.equal(teks('Good night'), '[good night]'); assert.equal(teks('What is your name? artinya Siapa namamu?'), '[what is your name?] / artinya / siapa namamu?'); assert.equal(teks('"black" artinya "hitam".'), '[black] / artinya / hitam.');
  assert.equal(teks('07.30'), 'pukul tujuh / lewat tiga puluh menit.'); assert.equal(teks('dari pukul 14.50 sampai 15.40'), 'dari / pukul empat belas / lewat lima puluh menit / sampai / pukul lima belas / lewat empat puluh menit.');
  assert.equal(teks('4.315 × 27 = …'), 'empat ribu / tiga ratus / lima belas / kali / dua puluh tujuh / sama dengan / berapa?'); assert.equal(teks('Rp12.500'), 'dua belas / ribu / lima ratus / rupiah.');
  assert.equal(teks('12 + (−9) = …'), 'dua belas / tambah / negatif / sembilan / sama dengan / berapa?'); assert.equal(teks('−2 − 7'), 'negatif / dua / kurang / tujuh.');
  assert.equal(teks('2,38'), 'dua / koma / tiga / delapan.'); assert.equal(teks('7 m = … cm'), 'tujuh / meter / sama dengan / berapa / sentimeter.'); assert.equal(teks('16 cm²'), 'enam belas / sentimeter persegi.');
  assert.equal(teks(`${pec(3, 5)} dari 20%`), 'tiga / per / lima / dari / dua puluh / persen.'); assert.equal(teks('Skala 1 : 500.000.'), 'skala / satu / banding / lima ratus / ribu.');
  assert.equal(teks('<span lang="en">Rina ___ at school.</span>'), '[rina] / [at school]'); assert.equal(teks('<span lang="en">A: "How are you?"<br>B: "…"</span>'), '[how are you?]');
  const q = buatSoal('hitungBenda', { maks: 5 }, 7); assert.equal(ucapanSoal(q).length, 1 + q.opsi.length);
});
test('setiap ucapan soal TK sampai kelas 6 punya rekaman', () => {
  const kurang = new Set(), cek = (p) => { if (!UCAP.has(idUcap(p))) kurang.add(p.t); };
  naskahSoal({ benih: 40, awal: 90000 }).forEach(cek);
  for (const b of babBersuara.filter(bisaPR)) for (let s = 1; s < 60; s++) for (const { q, jawab } of buatPR(b, s * 31)) ucapanPR(q, q.opsi[jawab]).forEach(cek);
  assert.deepEqual([...kurang], []);
  for (const id of UCAP) assert.ok(existsSync(new URL(`../suara/soal/${id}.mp3`, import.meta.url)), id);
});
