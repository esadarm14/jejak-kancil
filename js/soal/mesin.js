// Mesin soal: dari "resep" (pembuat soal) menjadi soal siap tampil.
// Bentuk soal: { tipe, topik, tanya, gambar?, langkah[], opsi[] | kunci + jebakan[] | baris[] | urutan[] }
// Tiap jawaban salah membawa { belok, jelas }: di langkah ke berapa ia keliru, dan kenapa.
import { Acak, n } from '../alat.js';

const RESEP = {};
export const daftarkan = (kumpulan) => Object.assign(RESEP, kumpulan);
export const adaResep = (nama) => nama in RESEP;
export const semuaResep = () => Object.keys(RESEP);

export const MELESET = 'Caranya sudah benar, tetapi hitungan akhirnya meleset. Hitung ulang pelan-pelan.';

/** Menyusun pilihan ganda: satu benar, sisanya kesalahan yang memang sering terjadi, tanpa kembar. */
export function pg(r, q, jumlah = 4) {
  const f = q.fmt || ((x) => (typeof x === 'number' ? n(x) : x));
  const akhir = Math.max(0, q.langkah.length - 1);
  const ada = new Set([f(q.benar)]);
  const salah = [];
  const tambah = (s) => {
    if (s.nilai == null || salah.length >= jumlah - 1) return;
    if (typeof s.nilai === 'number' && (!Number.isFinite(s.nilai) || (s.nilai < 0 && !q.negatif))) return;
    const t = f(s.nilai);
    if (ada.has(t)) return;
    ada.add(t); salah.push({ nilai: s.nilai, teks: t, belok: Math.min(s.belok ?? akhir, akhir), jelas: s.jelas });
  };
  q.salah.forEach(tambah);
  if (typeof q.benar === 'number' && !q.pas) {
    const beda = Number.isInteger(q.benar) ? [1, -1, 2, 10, -10, -2, 3] : [0.1, -0.1, 1, 0.01, -0.01];
    for (const d of beda) tambah({ nilai: Math.round((q.benar + d) * 1e4) / 1e4, jelas: MELESET });
  }
  const { benar, salah: _s, fmt: _f, pas: _p, ...sisa } = q;
  return { tipe: 'pg', ...sisa, kunci: benar, kunciTeks: f(benar), jebakan: salah, opsi: r.kocok([{ teks: f(benar), nilai: benar, benar: true }, ...salah]) };
}

/** Pilihan yang urutannya tidak boleh diacak (misalnya tanda <, >, = atau Benar/Salah). */
export function pgTetap(q) {
  const opsi = q.opsi.map((o) => (o.benar ? { ...o, nilai: o.teks } : { belok: Math.max(0, q.langkah.length - 1), nilai: o.teks, ...o }));
  const b = opsi.find((o) => o.benar);
  return { tipe: 'pg', ...q, kunci: b.teks, kunciTeks: b.teks, opsi, jebakan: opsi.filter((o) => !o.benar) };
}

/** Membuat satu soal. Benih disimpan supaya soal yang sama bisa dibuat ulang (rapor, lembar cetak, uji). */
export function buatSoal(nama, p = {}, benih, bentuk = 'pg') {
  const r = new Acak(benih);
  const buat = RESEP[nama];
  if (!buat) throw new Error(`Resep soal tidak dikenal: ${nama}`);
  let q = buat(r, p);
  q = { ...q, resep: nama, p, benih: r.benih };
  if (bentuk === 'isian' && q.tipe === 'pg' && typeof q.kunci === 'number' && !q.tetapPg) q = { ...q, tipe: 'isian' };
  if (bentuk === 'bs' && q.nyata) q = benarSalah(nama, p, r.benih, q);
  return q;
}

/** Empat pernyataan benar/salah dari satu resep; yang salah memakai kekeliruan yang sering terjadi. */
function benarSalah(nama, p, benih, contoh) {
  const r = new Acak(benih ^ 0x5bd1e995);
  const baris = [], ada = new Set();
  for (let i = 0; i < 24 && baris.length < 3; i++) {
    const q = RESEP[nama](new Acak(r.int(1, 2 ** 31)), p);
    const pakaiSalah = baris.length === 2 && baris.every((b) => b.benar) ? true : baris.length === 2 && baris.every((b) => !b.benar) ? false : r.peluang(0.5);
    const j = pakaiSalah ? r.pilih(q.jebakan) : null;
    const teks = q.nyata(j ? j.teks : q.kunciTeks);
    if (ada.has(teks)) continue;
    ada.add(teks);
    baris.push({ teks, benar: !j, jelas: j ? (q.cukup ? j.jelas : `${j.jelas} Yang benar: ${q.nyata(q.kunciTeks)}.`) : `${q.langkah[q.langkah.length - 1]}` });
  }
  return { tipe: 'bs', topik: contoh.topik, tanya: 'Benar atau salah? Periksa satu per satu.', baris, langkah: contoh.langkah, resep: nama, p, benih };
}

/** Sidik jari soal, supaya satu misi atau ujian tidak memuat soal kembar. */
const sidikSoal = (q, longgar) => q.tipe + q.tanya + (q.gambar || '') + (/^(pilih|kataBaku)$/.test(q.resep) || (longgar && q.resep === 'kelompok') ? q.kunciTeks : '') + (q.baris || []).map((b) => b.teks).join() + (q.urutan || []).join();

const POLA = ['pg', 'pg', 'isian', 'bs', 'pg', 'isian'];

/** Satu misi: beberapa resep digilir, bentuk soal berganti, tidak ada soal kembar. */
export function buatMisi(isi, jumlah, benih, jenis = 'topik') {
  const r = new Acak(benih), soal = [], tanya = new Set();
  for (let coba = 0; soal.length < jumlah && coba < jumlah * 30; coba++) {
    const i = soal.length, [nama, p] = isi[i % isi.length];
    const q = buatSoal(nama, p || {}, r.int(1, 2 ** 31), coba > jumlah * 15 ? 'pg' : jenis === 'isian' ? 'isian' : POLA[i % POLA.length]);
    const sidik = sidikSoal(q, coba > jumlah * 8);
    if (tanya.has(sidik)) continue;
    tanya.add(sidik); soal.push(q);
  }
  return soal;
}

/** Soal ujian: hanya pilihan ganda supaya bentuknya seragam, merata dari semua topik. */
export function buatUjian(isi, jumlah, benih) {
  const r = new Acak(benih), soal = [], tanya = new Set(), giliran = r.kocok(isi);
  for (let coba = 0; soal.length < jumlah && coba < jumlah * 40; coba++) {
    const [nama, p] = giliran[coba % giliran.length];
    const q = buatSoal(nama, p || {}, r.int(1, 2 ** 31));
    const sidik = sidikSoal(q, coba > jumlah * 12);
    if (tanya.has(sidik) || q.tipe !== 'pg') continue;
    tanya.add(sidik); soal.push(q);
  }
  return soal;
}

/** Memeriksa jawaban. Kembali { benar, belok, jelas }. */
export function periksa(q, jawab) {
  if (q.tipe === 'pg') { const o = q.opsi[jawab]; return o.benar ? { benar: true } : { benar: false, belok: o.belok, jelas: o.jelas, teks: o.teks }; }
  if (q.tipe === 'isian') {
    if (jawab === q.kunci) return { benar: true };
    const j = q.jebakan.find((x) => x.nilai === jawab && x.jelas !== MELESET);
    return { benar: false, belok: j ? j.belok : null, jelas: j ? j.jelas : 'Bandingkan caramu dengan langkah-langkah di bawah. Di langkah mana hasilnya mulai berbeda?', teks: n(jawab) };
  }
  if (q.tipe === 'bs') { const hasil = q.baris.map((b, i) => b.benar === jawab[i]); return { benar: hasil.every(Boolean), hasil }; }
  if (q.tipe === 'urut') { const ok = jawab.every((x, i) => x === q.urutan[i]); return ok ? { benar: true } : { benar: false, belok: jawab.every((x, i) => x === q.urutan[q.urutan.length - 1 - i]) ? 0 : q.langkah.length - 1, jelas: jawab.every((x, i) => x === q.urutan[q.urutan.length - 1 - i]) ? q.terbalik : q.acakan }; }
  return { benar: false };
}
