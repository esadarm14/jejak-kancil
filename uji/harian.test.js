// Misi harian, stiker, dan lab baru.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { misiHari, beresHari } from '../js/harian.js';
import * as G from '../js/simpan.js';
import { STIKER, HALAMAN, gambarStiker, jatahStiker, ambilStiker } from '../js/stiker.js';

const isi = (data) => G.pasangIsi({ v: 1, aktif: 'p1', profil: [{ id: 'p1', nama: 'A', kelas: 3, data }] });
const soal = { resep: 'kurangSusun', p: {}, benih: 1, tipe: 'pg' };

test('misi harian tetap untuk tanggal yang sama dan selalu tiga jenis berbeda', () => {
  for (let i = 1; i <= 28; i++) { const t = `2027-02-${String(i).padStart(2, '0')}`; assert.deepEqual(misiHari(t), misiHari(t)); assert.equal(new Set(misiHari(t).map((m) => m.jenis)).size, 3); }
});
test('peti hari ini diberi tepat sekali setelah ketiga misi beres', () => {
  isi({}); G.catatMisi('3-mtk-1', 1, 3);
  for (let i = 0; i < 8; i++) { assert.equal(beresHari(G.data().harian) ? 1 : 0, G.data().peti.length); G.catatSoal(soal, { benar: true }, 0); }
  G.catatAngka('lab', 'jam', 1); G.catatAngka('lab', 'jam', 2); G.catatAngka('lab', 'jam', 3);
  assert.deepEqual(G.data().peti, [G.hariIni()]); assert.equal(jatahStiker(), 1);
  assert.ok(ambilStiker()); assert.equal(ambilStiker(), null);
});
test('hitungan kembali ke nol di hari baru, stiker dan peti lama tetap', () => {
  isi({ harian: { tgl: '2020-01-01', misi: 5, benar: 50, lab: 5, timun: 5 }, peti: ['2020-01-01'], stiker: { penyu: '2020-01-01' } });
  G.catatSoal(soal, { benar: true }, 0); const d = G.data(); assert.equal(d.harian.benar, 1); assert.equal(d.harian.misi, 0); assert.equal(d.peti.length, 1); assert.ok(d.stiker.penyu);
});
test('jawaban salah dan membaca ringkasan tidak dihitung', () => { isi({}); G.catatSoal(soal, { benar: false }, 0); G.catatAngka('lab', 'ringkas-3-mtk-1', 1); assert.equal(G.data().harian.benar + G.data().harian.lab, 0); });
test('stiker tidak pernah kembar dan berhenti saat album penuh', () => {
  isi({ peti: Array.from({ length: 28 }, (_, i) => `2026-02-${String(i + 1).padStart(2, '0')}`) }); const dapat = []; let s; while ((s = ambilStiker())) dapat.push(s.id);
  assert.equal(new Set(dapat).size, STIKER.length); assert.equal(dapat.length, STIKER.length);
});
test('bab yang tamat juga memberi satu stiker', () => { isi({}); G.catatCap('3-mtk-1'); assert.equal(jatahStiker(), 1); });
test('menggabungkan dua perangkat menyatukan stiker dan peti', () => {
  const p = (data) => G.rapikan({ profil: [{ id: 'p1', nama: 'A', kelas: 1, data }] });
  const d = G.gabung(p({ stiker: { penyu: '2026-01-02' }, peti: ['2026-01-02'], harian: { tgl: '2026-01-02', misi: 1, benar: 2 } }), p({ stiker: { penyu: '2026-01-01', katak: '2026-01-03' }, peti: ['2026-01-02', '2026-01-03'], harian: { tgl: '2026-01-02', misi: 0, benar: 4 } })).profil[0].data;
  assert.deepEqual(d.stiker, { penyu: '2026-01-01', katak: '2026-01-03' }); assert.equal(d.peti.length, 2); assert.equal(d.harian.misi, 1); assert.equal(d.harian.benar, 4);
});
test('album berisi 24 stiker dengan gambar dan fakta', () => { assert.equal(STIKER.length, 24); assert.equal(new Set(STIKER.map((s) => s.id)).size, 24); assert.ok(HALAMAN.every(([, l]) => l.length === 6)); for (const s of STIKER) { assert.ok(s.fakta.endsWith('.')); assert.ok(!/undefined|NaN/.test(gambarStiker(s.id))); } });
test('tidak ada nomor ponsel di kode situs', () => {
  const baca = (d) => readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? baca(`${d}/${f.name}`) : [`${d}/${f.name}`]));
  for (const f of [...baca('js'), 'index.html', 'README.md', ...baca('rilis').filter((x) => x.endsWith('.html'))]) assert.ok(!/(?<!\d)(?:62|0)8[1-9]\d{7,10}(?!\d)/.test(readFileSync(f, 'utf8')), f);
});
test('ulasan orang tua hanya tampil kalau ada isinya, dan keluhan diberi keterangan bukan ulasan', async () => {
  const { KONFIG } = await import('../js/konfig.js'); assert.ok(Array.isArray(KONFIG.ulasan)); assert.ok(KONFIG.ulasan.every((u) => u.nama && u.ket && u.kata));
  assert.match(readFileSync('js/tampil/beranda.js', 'utf8'), /keluhan yang umum, bukan ulasan pengguna/);
});
test('lab 3D: berkas gambarnya ada, dan bentuk pulau gunung api masuk akal', async () => {
  const { LAB3 } = await import('../js/lab/semua.js'); assert.equal(LAB3.length, 38); for (const l of LAB3) assert.ok(readFileSync(l.foto).length > 5000, l.foto);
  for (const f of ['siang', 'malam', 'relief', 'bulan']) assert.ok(readFileSync(`gambar/bumi/${f}.webp`).length > 5000);
  const { tinggi } = await import('../js/tiga/gunung.js'); assert.ok(tinggi(0.9, 0) > 4.5 && tinggi(0, 0) < tinggi(0.7, 0) + 0.5, 'puncak berkawah'); assert.ok(tinggi(11.9, 0) < 0 && tinggi(-11.9, 0) < 0, 'tepi pulau di bawah laut');
});
test('massa jenis di akuarium 3D sama dengan versi datarnya', async () => {
  const { BENDA3 } = await import('../js/tiga/apung.js'), datar = readFileSync('js/lab/apung.js', 'utf8'); for (const [id, [nama, mj]] of Object.entries(BENDA3)) assert.ok(datar.includes(`${id}: ['${nama}', ${mj},`), nama);
});
test('lab tubuh: setiap ruang punya organ, aksi, dan tantangan', async () => {
  const [{ RUANG }, { ORGAN }, isi] = [await import('../js/tiga/dalam.js'), await import('../js/tiga/tubuh.js'), readFileSync('js/tiga/cerna.js', 'utf8')];
  for (const [id, r] of Object.entries(RUANG)) { assert.ok(ORGAN[id], id); assert.ok(r.aksi && r.perlu > 2, id); assert.ok(isi.includes(`belajar('${id}'`), id); }
  for (const id of ['hati', 'empedu', 'pankreas']) { assert.ok(!RUANG[id]); assert.match(ORGAN[id].tugas, /[Mm]akanan tidak lewat|Makanan tidak lewat/); }
  const darah = readFileSync('js/tiga/darah.js', 'utf8'); for (const id of ['jantung', 'arteri', 'kapiler', 'vena', 'paru']) assert.ok(darah.includes(`belajar('${id}'`), id); assert.ok(darah.includes('Darah aslinya merah tua'));
});
test('gerhana: terjadi hanya saat segaris, dan meleset kalau orbitnya miring', async () => {
  const { keadaan, posisi, fase, MODEL } = await import('../js/lab/gerhana.js'), k = (...a) => keadaan(posisi(...a));
  assert.equal(k(0), 'surya'); assert.equal(k(180), 'bulan'); for (const a of [60, 90, 135, 225, 300]) assert.equal(k(a), '', String(a));
  const w = (b) => 90 + b * 30; assert.equal(k(0, MODEL.miring, w(0)), ''); assert.equal(k(180, MODEL.miring, w(0)), ''); for (const b of [3, 9]) { assert.equal(k(0, MODEL.miring, w(b)), 'surya'); assert.equal(k(180, MODEL.miring, w(b)), 'bulan'); }
  assert.equal(fase(0), 'Bulan baru'); assert.equal(fase(180), 'Bulan purnama'); assert.equal(fase(-90), 'Bulan separuh');
});

test('pelajaran terpandu: tiap organ diterangkan, dicoba, dan ditanya', async () => {
  const { CERNA, DARAH, JENIS } = await import('../js/lab/pelajaran.js');
  assert.deepEqual(Object.keys(CERNA), ['mulut', 'kerongkongan', 'lambung', 'halus', 'besar', 'rektum', 'rangkum']); assert.deepEqual(Object.keys(DARAH), ['jantung', 'arteri', 'kapiler', 'vena', 'paru', 'rangkum']);
  for (const [id, o] of [...Object.entries(CERNA), ...Object.entries(DARAH)]) {
    assert.ok(o.nama && o.langkah.length >= 2, id); if (!['mulut', 'jantung', 'rangkum'].includes(id)) assert.ok(o.jalan, `${id} punya kalimat perjalanan`); if (id !== 'rangkum') assert.ok(o.langkah.some((s) => s.aksi), `${id} punya kegiatan`);
    for (const s of o.langkah) { assert.ok(s.teks.length < 190, `${id} terlalu panjang: ${s.teks.length}`); if (s.jenis) assert.ok(JENIS[s.jenis]); if (s.aksi) assert.ok(s.perlu > 0 && s.hasil); if (s.mode) assert.equal(s.perlu, 3); if (s.opsi) assert.ok(s.opsi[s.benar] && s.jelas && new Set(s.opsi).size === s.opsi.length); if (s.urut) assert.ok(s.hasil && s.urut.length === 6); }
  }
  const jenis = (id) => CERNA[id].langkah.map((s) => s.jenis).filter(Boolean); assert.deepEqual(jenis('mulut'), ['mekanik', 'kimiawi']); assert.ok(jenis('lambung').includes('mekanik') && jenis('lambung').includes('kimiawi') && !jenis('kerongkongan').length);
});
test('suara Kancil: setiap kalimat pelajaran punya rekaman dan waktunya', async () => {
  const { naskah, sidik, kalimat } = await import('../js/lab/naskah.js'), { naskahIps } = await import('../js/lab/naskah-ips.js'), { REKAMAN } = await import('../js/lab/suara-kancil.js'), N = [...new Set([...naskah(), ...naskahIps()])];
  assert.equal(new Set(N.map(sidik)).size, N.length); assert.deepEqual(Object.keys(REKAMAN).sort(), N.map(sidik).sort());
  for (const t of N) { const w = REKAMAN[sidik(t)]; assert.equal(w.length, kalimat(t).length, t); w.forEach((x, i) => assert.ok(x > (w[i - 1] ?? 0), t)); assert.ok(readFileSync(`suara/kancil/${sidik(t)}.mp3`).length > 3000, t); }
});
test('materi lab SD: tiap langkah punya tugas yang bisa dikerjakan dan kunci jawaban yang sah', async () => {
  const { MATERI } = await import('../js/lab/materi.js'); const { LAB3 } = await import('../js/lab/semua.js'); assert.equal(Object.keys(MATERI).length, 32);
  for (const [id, m] of Object.entries(MATERI)) {
    assert.ok(LAB3.some((l) => l.id === id), id); assert.ok(m.tamat && m.topik.length >= 2, id);
    for (const s of m.topik.flatMap((t) => t.langkah)) { assert.ok(s.teks && s.k, id); if (s.opsi) assert.ok(s.opsi[s.benar] && s.jelas && new Set(s.opsi).size === s.opsi.length, s.teks); if (s.aksi) assert.ok(s.perlu > 0 && s.hasil, s.teks); if (s.coba !== undefined) assert.ok(s.hasil, s.teks); }
    assert.ok(m.topik.at(-1).langkah.some((s) => s.coba !== undefined), `${id}: ada latihan mandiri`);
  }
});
