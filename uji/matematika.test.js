// Memeriksa ribuan soal matematika: kunci dihitung ulang dengan cara yang berbeda dari resepnya.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mtkSD } from '../js/soal/mtk-sd.js';
import { mtkSMP } from '../js/soal/mtk-smp.js';
import { ipa } from '../js/soal/ipa.js';
import { daftarkan, buatSoal, periksa } from '../js/soal/mesin.js';
import { bacaAngka, terbilang, n } from '../js/alat.js';

daftarkan(mtkSD); daftarkan(mtkSMP); daftarkan(ipa);
const JUMLAH = 400;
const hitung = (e) => Function(`"use strict";return (${e})`)();
const bagi = ([a, b]) => a / b;
const dekat = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, `${x} seharusnya ${y}`);
const kelipatan = (a, b) => { let i = 1; while (i % a || i % b) i++; return i; };
const faktor = (a, b) => { let i = Math.min(a, b); while (a % i || b % i) i--; return i; };
const jamKe = (j, m) => { const s = (j % 12) * 60 + m; return s; };

// Cara menghitung ulang untuk tiap resep, dari data mentah soal (q.d).
const CEK = {
  cerita: (q) => (q.d.tambah ? q.d.a + q.d.b : q.d.a - q.d.b), ceritaKali: (q) => (q.d.pisah ? q.d.b : Array(q.d.a).fill(q.d.b).reduce((x, y) => x + y)), ceritaDua: (q) => { let u = q.d.B; for (let i = 0; i < q.d.k; i++) u -= q.d.h; return u; },
  ceritaPecahan: (q) => (q.d.cariSisa ? q.d.N * (q.d.b - q.d.a) / q.d.b : q.d.N * q.d.a / q.d.b), untungRugi: (q) => (q.d.cari === 'persen' ? Math.abs(q.d.J - q.d.B) * 100 / q.d.B : q.d.B * (100 + (q.d.untung ? q.d.p : -q.d.p)) / 100),
  ubahSuhu: (q) => ({ F: 32 + q.d.C * 1.8, C: (q.d.F - 32) / 1.8, K: q.d.C + 273, R: q.d.C * 0.8 })[q.d.ke], usaha: (q) => (q.d.cari === 's' ? q.d.W / q.d.F : q.d.F * q.d.s), gelombang: (q) => ({ v: q.d.f * q.d.l, f: q.d.v / q.d.l, l: q.d.v / q.d.f })[q.d.cari], energiListrik: (q) => q.d.P * q.d.t,
  massaJenis: (q) => (q.d.cariM ? q.d.V * q.d.p : q.d.m / q.d.V), newton: (q) => (q.d.cari === 'F' ? q.d.m * q.d.a : q.d.F / q.d.m), tekanan: (q) => q.d.F / q.d.A, ohm: (q) => ({ V: q.d.I * q.d.R, I: q.d.V / q.d.R, R: q.d.V / q.d.I })[q.d.cari],
  hitungBenda: (q) => q.d.a, tambahKecil: (q) => q.d.a + q.d.b, kurangKecil: (q) => q.d.a - q.d.b,
  nilaiTempat: (q) => Math.floor(q.d.a / 10 ** q.d.i) % 10 * 10 ** q.d.i, tulisBilangan: (q) => q.d.a,
  tambahSusun: (q) => q.d.a + q.d.b, kurangSusun: (q) => q.d.a - q.d.b, kaliDasar: (q) => Array(q.d.a).fill(q.d.b).reduce((x, y) => x + y), bagiDasar: (q) => q.d.a / q.d.b,
  kaliSusun: (q) => q.d.a * q.d.b, kaliDua: (q) => q.d.a * q.d.b, porogapit: (q) => q.d.a / q.d.b, bagiSisa: (q) => q.d.a % q.d.b,
  pecahanSenilai: (q) => q.d.a / q.d.b * q.d.b * q.d.k, desimalBanding: (q) => Math.max(q.d.x, q.d.y), desimalTambah: (q) => Math.round(q.d.a * 100 + q.d.b * 100) / 100,
  persenDari: (q) => q.d.N * q.d.p / 100, diskon: (q) => q.d.H * (100 - q.d.p) / 100, kelilingPP: (q) => q.d.p + q.d.l + q.d.p + q.d.l, luasPP: (q) => q.d.p * q.d.l, luasSegitiga: (q) => q.d.a / 2 * q.d.t,
  volumeBalok: (q) => q.d.p * q.d.l * q.d.t, ubahSatuan: (q) => (q.d.naik ? q.d.awal / q.d.f : q.d.awal * q.d.f), lamaWaktu: (q) => q.d.t1 - q.d.t0, uang: (q) => q.d.B - q.d.h1 - q.d.h2,
  cariFpb: (q) => faktor(q.d.a, q.d.b), cariKpk: (q) => kelipatan(q.d.a, q.d.b), operasiCampur: (q) => hitung(q.d.e), bacaDiagram: (q) => q.d.h,
  rataRata: (q) => q.d.v.reduce((x, y) => x + y) / q.d.v.length, median: (q) => [...q.d.v].sort((x, y) => x - y)[2], modus: (q) => { const c = {}; q.d.v.forEach((x) => { c[x] = (c[x] || 0) + 1; }); return Number(Object.entries(c).sort((x, y) => y[1] - x[1])[0][0]); }, pola: (q) => q.d.a + 4 * q.d.b,
  bulatTambah: (q) => q.d.a + q.d.b, bulatKurang: (q) => q.d.a - q.d.b, bulatKali: (q) => q.d.a * q.d.b, perbandingan: (q) => q.d.T * q.d.a / (q.d.a + q.d.b), skala: (q) => q.d.s * q.d.d / 100000, kecepatan: (q) => q.d.v * q.d.t,
  substitusi: (q) => q.d.a * q.d.x + q.d.b, persamaan: (q) => (q.d.c - q.d.b) / q.d.a, sudutSegitiga: (q) => 180 - q.d.A - q.d.B, sudutPelurus: (q) => 180 - q.d.a, pythagoras: (q) => (q.d.siku ? Math.sqrt(q.d.m ** 2 - q.d.a ** 2) : Math.hypot(q.d.a, q.d.b)),
  gradien: (q) => (q.d.y2 - q.d.y1) / (q.d.x2 - q.d.x1), fungsi: (q) => q.d.a * q.d.x + q.d.b, spldv: (q) => (q.d.s + q.d.d) / 2, polaRumus: (q) => q.d.b * q.d.k + q.d.c, kesebangunan: (q) => q.d.b * q.d.k, volumeTabung: (q) => Math.round(22 * q.d.j * q.d.j * q.d.t / 7), luasLingkaran: (q) => (q.d.tujuh ? 22 * (q.d.j / 7) * q.d.j : 314 * q.d.j * q.d.j / 100),
};
const CEK_PECAHAN = {
  pecahanGambar: (q) => q.d.a / q.d.b, pecahanBanding: (q) => Math.max(bagi(q.d.p), bagi(q.d.q)), pecahanTambahSama: (q) => (q.d.o === '+' ? q.d.a + q.d.c : q.d.a - q.d.c) / q.d.b, pecahanTambahBeda: (q) => q.d.a / q.d.b + q.d.c / q.d.d2,
  pecahanKali: (q) => q.d.a / q.d.b * (q.d.c / q.d.e), pecahanBagi: (q) => q.d.a / q.d.b / (q.d.c / q.d.e), peluang: (q) => q.d.w / q.d.T,
};
const titik = (t) => t.replace(/[()]/g, '').split(', ').map((x) => Number(x.replace('−', '-')));
const LAIN = {
  translasi: (q) => assert.deepEqual(titik(q.kunci), [q.d.x + q.d.a, q.d.y + q.d.b]),
  pencerminan: (q) => { const [a, b] = titik(q.kunci), { x, y, c } = q.d; if (c === 'garis y = x') { assert.equal(a, y); assert.equal(b, x); } else { assert.equal(a, c === 'sumbu X' ? x : -x); assert.equal(b, c === 'sumbu Y' ? y : -y); } },
  bacaJam: (q) => assert.equal(jamKe(...q.kunci.split('.').map(Number)), jamKe(q.d.j, q.d.m)),
  pangkatKali: (q) => dekat(q.kunci[0] ** q.kunci[1], q.d.bagi ? q.d.a ** q.d.m / q.d.a ** q.d.q : q.d.a ** q.d.m * q.d.a ** q.d.q),
  sederhanaAkar: (q) => assert.equal(q.kunci[0] ** 2 * q.kunci[1], q.d.N),
  faktorKuadrat: (q) => { assert.equal(q.kunci[0] + q.kunci[1], q.d.b); assert.equal(q.kunci[0] * q.kunci[1], q.d.c); },
  sukuSejenis: (q) => { const f = (s, x) => hitung(s.replace(/−/g, '-').replace(/(\d)x/g, '$1*x').replace(/x/g, `(${x})`)); for (const x of [3, 7]) assert.equal(f(q.kunci, x), (q.d.a + q.d.c) * x + q.d.b + q.d.d); q.jebakan.forEach((j) => assert.ok([3, 7].some((x) => f(j.nilai, x) !== f(q.kunci, x)), `${j.nilai} ternyata benar`)); },
  polaGambar: (q) => { const { deret, pola, b } = q.d; deret.concat(b).forEach((x, i) => assert.equal(x, pola[i % pola.length])); assert.ok(deret.length >= pola.length + 2); },
  bandingBilangan: (q) => assert.equal(q.kunci, q.d.a > q.d.b ? '&gt;' : '&lt;'),
  bandingBanyak: (q) => assert.ok(q.d.a !== q.d.c), hurufAwal: (q) => assert.equal(q.kunci, q.d.nama[0].toUpperCase()), bentuk: (q) => assert.equal(q.kunci, q.d.k),
  urutBilangan: (q) => { const s = [...q.d.u].sort((x, y) => (q.d.naik ? x - y : y - x)); assert.deepEqual(q.urutan, s); assert.notDeepEqual(q.acak, q.urutan); assert.equal(new Set(q.urutan).size, 4); },
};
const UKURAN = {
  hitungBenda: [{ maks: 5 }, { maks: 10 }, { min: 11, maks: 20 }], tambahKecil: [{ maks: 10 }, { maks: 20 }], kurangKecil: [{ maks: 10 }, { maks: 20 }], nilaiTempat: [{ digit: 2 }, { digit: 3 }, { digit: 4 }, { digit: 5 }], tulisBilangan: [{ digit: 2 }, { digit: 3 }, { digit: 4 }, { digit: 5 }],
  bandingBilangan: [{ digit: 2 }, { digit: 2, maks: 20 }, { digit: 3 }, { digit: 4 }], urutBilangan: [{ digit: 2 }, { digit: 2, maks: 20 }, { digit: 3 }, { digit: 4 }], cerita: [{ maks: 10 }, { maks: 20 }, { maks: 100 }, { maks: 1000 }], tambahSusun: [{ digit: 2 }, { digit: 3 }, { digit: 4 }], kurangSusun: [{ digit: 2 }, { digit: 3 }, { digit: 4 }], kaliDasar: [{ maks: 5 }, {}], kaliSusun: [{ digit: 2 }, { digit: 3 }],
  pecahanBanding: [{}, { beda: true }], pecahanTambahSama: [{}, { kurang: true }], ubahSatuan: [{ jenis: 'panjang' }, { jenis: 'berat' }, { jenis: 'waktu' }], bacaJam: [{ menit: [0] }, { menit: [0, 30] }, { menit: [5, 10, 15, 20, 25, 35, 40, 45, 50, 55] }],
};
// Semua tulisan yang bisa dilihat anak. mentah = termasuk atribut SVG, tampak = tanpa tag.
const mentah = (q) => [q.tanya, q.gambar, q.bahas, ...q.langkah, ...(q.opsi || []).flatMap((o) => [o.teks, o.jelas]), ...(q.jebakan || []).map((j) => j.jelas), q.kunciTeks, q.terbalik, q.acakan].filter((x) => x != null).join(' | ');
const tampak = (q) => mentah(q).replace(/<[^>]+>/g, ' ');

for (const nama of [...Object.keys(mtkSD), ...Object.keys(mtkSMP), ...Object.keys(ipa)]) {
  for (const p of UKURAN[nama] || [{}]) {
    test(`${nama} ${JSON.stringify(p)}`, () => {
      for (let i = 1; i <= JUMLAH; i++) {
        const q = buatSoal(nama, p, i * 7919), di = `benih ${q.benih}: ${q.tanya}`;
        assert.doesNotMatch(mentah(q), /undefined|NaN|Infinity|\[object/, di);
        assert.doesNotMatch(tampak(q), /null|−\s?−|\+ −|--|−0(?![,\d])/, di);
        assert.ok(q.langkah.length >= 3, di); assert.ok(q.topik, di);
        if (q.tipe === 'pg') {
          assert.equal(q.opsi.filter((o) => o.benar).length, 1, di);
          assert.equal(new Set(q.opsi.map((o) => o.teks)).size, q.opsi.length, `pilihan kembar, ${di} ${q.opsi.map((o) => o.teks)}`);
          assert.ok(q.opsi.length >= (['bandingBanyak'].includes(nama) ? 2 : 3), `pilihan kurang, ${di}`);
          q.opsi.filter((o) => !o.benar).forEach((o) => { assert.ok(o.jelas?.length > 10, di); assert.ok(o.belok >= 0 && o.belok < q.langkah.length, di); });
          assert.ok(periksa(q, q.opsi.findIndex((o) => o.benar)).benar, di);
        }
        if (CEK[nama]) { dekat(q.kunci, CEK[nama](q)); if (p.maks === 20 && /bilangan/i.test(nama)) assert.ok(q.d.a <= 20 && q.d.b <= 20); q.jebakan.forEach((j) => typeof j.nilai === 'number' && assert.notEqual(j.nilai, q.kunci, di)); }
        else if (CEK_PECAHAN[nama]) { dekat(bagi(q.kunci), CEK_PECAHAN[nama](q)); q.jebakan.forEach((j) => Array.isArray(j.nilai) && assert.ok(Math.abs(bagi(j.nilai) - bagi(q.kunci)) > 1e-9, `pilihan salah bernilai sama dengan kunci, ${di}`)); }
        else if (LAIN[nama]) LAIN[nama](q);
        else assert.fail(`${nama} belum punya cara menghitung ulang`);
      }
    });
  }
}

test('angka yang tampil pada kunci sama dengan nilainya', () => {
  for (const nama of Object.keys(CEK)) { const q = buatSoal(nama, {}, 4242); if (typeof q.kunci === 'number') { const t = q.kunciTeks.replace(/ ?(cm[²³]?|km|menit|%|°[CFR]?|K|J|Wh|Hz|m\/s|kg|liter|m|g\/cm³|g|N|Pa|m\/s²|V|A|Ω)$/, ''); dekat(bacaAngka(t), q.kunci); } }
});
test('membaca ketikan anak', () => {
  assert.equal(bacaAngka('1.250'), 1250); assert.equal(bacaAngka('3,5'), 3.5); assert.equal(bacaAngka('−4'), -4); assert.equal(bacaAngka('Rp 12.000'), 12000); assert.equal(bacaAngka('0.5'), 0.5); assert.ok(Number.isNaN(bacaAngka('abc'))); assert.ok(Number.isNaN(bacaAngka('')));
});
test('terbilang dan format angka', () => {
  assert.equal(terbilang(11), 'sebelas'); assert.equal(terbilang(115), 'seratus lima belas'); assert.equal(terbilang(1001), 'seribu satu'); assert.equal(terbilang(20703), 'dua puluh ribu tujuh ratus tiga'); assert.equal(terbilang(1000000), 'satu juta');
  assert.equal(n(1234567), '1.234.567'); assert.equal(n(-0.25), '−0,25'); assert.equal(n(0.1 + 0.2), '0,3');
});

test('sisi miring yang tertulis di gambar segitiga cocok dengan alas dan tingginya', () => {
  let bertulis = 0;
  for (let i = 1; i <= 300; i++) {
    const q = buatSoal('luasSegitiga', {}, i, 'pg'), m = q.gambar.match(/sisi miring (\d+) cm/);
    assert.ok(q.d.t <= q.d.a / 1.3, `segitiganya terlalu ramping: alas ${q.d.a}, tinggi ${q.d.t}`);
    if (m) { bertulis++; assert.equal(Number(m[1]) ** 2, (q.d.a / 2) ** 2 + q.d.t ** 2, `alas ${q.d.a}, tinggi ${q.d.t}, sisi ${m[1]}`); }
  }
  assert.ok(bertulis > 100 && bertulis < 260);
});
