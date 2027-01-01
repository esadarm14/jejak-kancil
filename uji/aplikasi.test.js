// Penyimpanan, PR Kancil, lembar latihan, dan sambungan lab: bagian yang tidak diuji lewat rumus soal.
import test from 'node:test';
import assert from 'node:assert/strict';
import { BAB, KELAS, misiBab, cariBab } from '../js/kurikulum.js';
import { buatMisi, buatSoal, periksa } from '../js/soal/mesin.js';
import { buatPR } from '../js/tampil/pr.js';
import { isiLembar, pilihanJumlah } from '../js/tampil/lembar.js';
import { LAB } from '../js/lab/semua.js';
import { berikutnya, bisaPR, capBab, daftarTopik, kelasKini, lanjutan } from '../js/maju.js';
import * as G from '../js/simpan.js';

const ANEH = /undefined|NaN|\[object|null/;

test('PR Kancil selalu lima pekerjaan, tiga keliru, dan letak kelirunya ada di langkahnya', () => {
  for (const bab of BAB.filter(bisaPR)) for (const benih of [1, 77, 4021, 90001]) {
    const l = buatPR(bab, benih), tanda = `${bab.id} benih ${benih}`;
    assert.equal(l.length, 5, tanda); assert.equal(l.filter((x) => x.salah).length, 3, tanda);
    for (const { q, salah, jawab } of l) {
      assert.ok(q.opsi[jawab], tanda); assert.equal(Boolean(q.opsi[jawab].benar), !salah, tanda);
      if (salah) assert.ok(salah.belok >= 0 && salah.belok < q.langkah.length, `${tanda}: langkah ${salah.belok} dari ${q.langkah.length}`);
    }
  }
});

test('lembar latihan lengkap untuk setiap bab', () => {
  for (const bab of BAB) for (const jumlah of pilihanJumlah(bab)) {
    const html = isiLembar(bab, { jumlah, benih: 31415, kunci: true });
    assert.ok(!ANEH.test(html.replace(/<[^>]+>/g, ' ')), bab.id);
    const [soal, kunci] = html.split('<div class="kunci">'), hitung = (t) => (t.match(/<li>/g) || []).length;
    assert.equal(hitung(soal), jumlah, `${bab.id}: ${jumlah} soal`); assert.equal(hitung(kunci), jumlah, `${bab.id}: kunci`);
    assert.ok(!isiLembar(bab, { jumlah, benih: 31415, kunci: false }).includes('Kunci jawaban'), bab.id);
  }
});

test('setiap misi berisi lima soal dan kuncinya dinilai benar', () => {
  for (const bab of BAB) for (const m of misiBab(bab)) {
    const l = buatMisi(m.isi, 5, 2024 + m.no, m.jenis); assert.equal(l.length, 5, `${bab.id} misi ${m.no}`);
    for (const q of l) if (q.tipe === 'pg') assert.equal(periksa(q, q.opsi.findIndex((o) => o.benar)).benar, true, `${bab.id} ${q.resep}`);
  }
});

test('lab yang disebut kurikulum tersedia, dan id lab tidak kembar', () => {
  const id = LAB.map((l) => l.id); assert.equal(new Set(id).size, id.length);
  for (const bab of BAB) for (const l of bab.lab) assert.ok(id.includes(l), `${bab.id} menyebut lab ${l}`);
  for (const l of LAB) assert.ok(BAB.some((b) => b.lab.includes(l.id)), `lab ${l.id} tidak dipakai bab mana pun`);
});

test('mengisi nama pertama kali tidak menghilangkan kemajuan', () => {
  G.kosongkan(); G.catatMisi('3-mtk-2', 1, 3); G.tambahProfil('Sinta', 3);
  assert.equal(G.semuaProfil().length, 1); assert.equal(G.profil().nama, 'Sinta'); assert.equal(G.timunMisi('3-mtk-2', 1), 3);
  G.tambahProfil('Bima', 5); assert.equal(G.semuaProfil().length, 2); assert.equal(G.timunMisi('3-mtk-2', 1), null);
  G.pilihProfil(G.semuaProfil()[0].id); assert.equal(G.timunMisi('3-mtk-2', 1), 3);
  G.hapusProfil(G.profil().id); assert.equal(G.profil().nama, 'Bima'); G.hapusProfil(G.profil().id); assert.equal(G.semuaProfil().length, 1); assert.equal(G.profil().nama, '');
});

test('timun terbaik yang disimpan, bukan yang terakhir', () => {
  G.kosongkan(); G.catatMisi('1-mtk-1', 1, 3); G.catatMisi('1-mtk-1', 1, 1); assert.equal(G.timunMisi('1-mtk-1', 1), 3); assert.equal(G.data().misi['1-mtk-1#1'].kali, 2);
});

test('cadangan bisa dipulihkan utuh, dan berkas rusak ditolak', () => {
  G.kosongkan(); G.tambahProfil('Sinta', 3); const q = buatSoal('tambahSusun', { digit: 3 }, 99), i = q.opsi.findIndex((o) => !o.benar);
  G.catatSoal(q, periksa(q, i), i); G.catatUjian('3-mtk-2', 80, 12); G.catatAngka('lab', 'blok', 5);
  const teks = G.cadangan(), isi = structuredClone(G.data()); G.kosongkan(); assert.equal(G.profil().nama, '');
  assert.equal(G.pulihkan(teks), true); assert.equal(G.profil().nama, 'Sinta'); assert.deepEqual(G.data(), isi);
  for (const rusak of ['', 'bukan json', '{}', '[]', 'null', '{"profil":"x"}', '{"profil":[]}', '{"profil":[null]}']) assert.equal(G.pulihkan(rusak), false, rusak);
  assert.equal(G.profil().nama, 'Sinta');
});

test('data cadangan yang aneh dibersihkan', () => {
  const x = G.rapikan({ aktif: 'zz', profil: [{ id: '<b>', nama: 'a'.repeat(99), kelas: 42, data: { misi: { 'a#1': { timun: 99, kali: 'x' } }, topik: { t: { b: 'dua', s: 3, belok: ['a', 2] } }, salah: [{ resep: 5 }, { resep: 'tambahSusun', benih: 7, bentuk: 'aneh' }], hari: ['kemarin', '2026-01-05'], ujian: { u: 'x' } } }] });
  const p = x.profil[0]; assert.equal(p.id, 'p0'); assert.equal(p.nama.length, 24); assert.equal(p.kelas, null); assert.equal(x.aktif, 'p0');
  assert.deepEqual(p.data.misi['a#1'], { timun: 3, kali: 1, ts: 0 }); assert.deepEqual(p.data.topik.t, { b: 0, s: 3, belok: [0, 2] });
  assert.equal(p.data.salah.length, 1); assert.equal(p.data.salah[0].bentuk, 'pg'); assert.deepEqual(p.data.hari, ['2026-01-05']); assert.deepEqual(p.data.ujian.u, []);
});

test('cap paspor muncul saat semua misi tamat, tanggalnya tetap, dan jadi emas kalau timunnya lengkap', () => {
  G.kosongkan(); const bab = cariBab('3-mtk-2'), no = misiBab(bab).map((m) => m.no);
  no.slice(0, -1).forEach((x) => G.catatMisi(bab.id, x, 3)); assert.equal(capBab(bab), null);
  G.catatMisi(bab.id, no.at(-1), 1); assert.equal(G.catatCap(bab.id), true); assert.deepEqual(capBab(bab), { tanggal: G.hariIni(), emas: false });
  G.data().cap[bab.id] = '2026-01-05'; assert.equal(G.catatCap(bab.id), false); G.catatMisi(bab.id, no.at(-1), 3);
  assert.deepEqual(capBab(bab), { tanggal: '2026-01-05', emas: true });
  const teks = G.cadangan(); G.kosongkan(); assert.equal(capBab(bab), null); G.pulihkan(teks); assert.equal(capBab(bab).tanggal, '2026-01-05');
  delete G.data().cap[bab.id]; assert.equal(capBab(bab).tanggal, G.hariIni(), 'tanpa catatan cap, tanggalnya dari misi terakhir');
  const y = G.rapikan({ profil: [{ data: { cap: { a: '2026-01-05', b: '<img>', c: 7 } } }] }); assert.deepEqual(y.profil[0].data.cap, { a: '2026-01-05' }); G.kosongkan();
});

test('hari berturut-turut dihitung melewati pergantian bulan', () => {
  const kini = new Date(2026, 2, 2, 9);
  assert.equal(G.runtun([], kini), 0); assert.equal(G.runtun(['2026-03-02'], kini), 1);
  assert.equal(G.runtun(['2026-02-27', '2026-02-28', '2026-03-01'], kini), 3); assert.equal(G.runtun(['2026-02-27', '2026-02-28'], kini), 0);
  assert.equal(G.runtun(['2026-02-26', '2026-02-28', '2026-03-01', '2026-03-02'], kini), 3);
});

test('rapor memakai kelas anak, dan tombol lanjut menunjuk misi berikutnya', () => {
  G.kosongkan(); G.tambahProfil('Sinta', 3); const bab = cariBab('3-bindo-1'), kembar = bab.isi.find(([r, p]) => BAB.some((b) => b.kelas < 3 && b.isi.some(([x, y]) => G.kunciTopik(x, y) === G.kunciTopik(r, p))));
  assert.ok(kembar, 'butuh topik yang juga ada di kelas bawah'); const q = buatSoal(kembar[0], kembar[1] || {}, 5, 'pg'); G.catatSoal(q, { benar: true }, null);
  assert.deepEqual(daftarTopik().map((t) => t.kelas), [3]);
  G.catatMisi('3-mtk-2', 1, 3); const l = lanjutan(); assert.equal(l.bab.id, '3-mtk-2'); assert.equal(l.misi.no, 2);
  assert.equal(KELAS.length, 10); G.kosongkan();
});

test('tombol Mulai belajar menuntaskan satu bab, lalu bergantian mata pelajaran', () => {
  G.kosongkan(); assert.equal(kelasKini(), null); G.ubahProfil(G.profil().id, { kelas: 3 }); assert.equal(kelasKini(), 3);
  const nama = (id) => LAB.find((l) => l.id === id)?.judul, buka = [];
  for (let i = 0; i < 400; i++) {
    const x = berikutnya(3, nama); if (!x) break; const [j, b] = [x.henti.jenis, x.bab.id]; if (buka[buka.length - 1] !== b) buka.push(b);
    if (j === 'ringkasan') G.catatAngka('lab', `ringkas-${b}`, 1); else if (j === 'lab') G.catatAngka('lab', x.henti.url.slice(5), 1); else if (j === 'misi') G.catatMisi(b, x.henti.no, 2); else if (j === 'pr') G.catatAngka('pr', b, 4); else G.catatUjian(b, 70, 5);
  }
  assert.equal(berikutnya(3, nama), null); const semua = BAB.filter((b) => b.kelas === 3); assert.equal(buka.length, semua.length); assert.equal(new Set(buka.slice(0, 5).map((b) => b.split('-')[1])).size, 5);
  assert.equal(berikutnya(4, nama, (b) => b.urut === 1).bab.urut, 1); G.kosongkan();
});

test('anak baru langsung bertemu soal di semua kelas, setelah itu urutannya kembali seperti biasa', () => {
  const nama = () => 'Lab'; G.kosongkan();
  for (let k = 0; k < 10; k++) { const x = berikutnya(k, nama); assert.equal(x.henti.jenis, 'misi'); assert.equal(x.henti.no, 1); assert.equal(x.bab.urut, 1); }
  G.catatMisi('4-mtk-1', 1, 1); assert.equal(berikutnya(4, nama).henti.jenis, 'ringkasan'); G.kosongkan();
});
