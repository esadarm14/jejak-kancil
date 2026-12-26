// Pembuat soal IPA yang memakai hitungan (kelas 7 sampai 9).
import { n } from '../alat.js';
import { pg } from './mesin.js';

const satuan = (s) => (x) => `${n(x)} ${s}`;

export const ipa = {
  massaJenis(r) {
    const V = r.int(2, 12) * 5, p = r.pilih([2, 3, 5, 8, 0.8, 1.2, 2.5]), m = Math.round(V * p * 10) / 10, cariM = r.peluang(0.4), b = r.pilih(['batu', 'logam', 'kelereng besar', 'balok kecil']);
    if (cariM) return pg(r, { topik: 'Massa jenis', tanya: `Massa jenis sebuah ${b} ${n(p)} g/cm³ dan volumenya ${V} cm³. Berapa massanya?`, benar: m, fmt: satuan('g'), d: { V, p, m, cariM }, langkah: ['Rumusnya: massa jenis = massa ÷ volume.', 'Yang dicari massa, jadi massa = massa jenis × volume.', `${n(p)} × ${V} = <b>${n(m)} g</b>.`], salah: [{ nilai: Math.round(V / p * 10) / 10, belok: 1, jelas: 'Kamu membagi. Untuk mencari massa, massa jenis dikali volume.' }, { nilai: Math.round((V + p) * 10) / 10, belok: 1, jelas: 'Kamu menjumlahkan. Massa jenis dikali volume.' }, { nilai: m * 10, belok: 2, jelas: 'Letak komanya bergeser. Hitung ulang perkaliannya.' }] });
    return pg(r, { topik: 'Massa jenis', tanya: `Massa sebuah ${b} ${n(m)} g dan volumenya ${V} cm³. Berapa massa jenisnya?`, benar: p, fmt: satuan('g/cm³'), d: { V, p, m, cariM }, langkah: ['Rumusnya: massa jenis = massa ÷ volume.', `Masukkan angkanya: ${n(m)} ÷ ${V}.`, `Hasilnya <b>${n(p)} g/cm³</b>.`], salah: [{ nilai: m * V, belok: 0, jelas: 'Kamu mengalikan. Massa jenis adalah massa dibagi volume.' }, { nilai: Math.round(V / m * 100) / 100, belok: 1, jelas: 'Terbalik. Yang dibagi adalah massanya, bukan volumenya.' }, { nilai: Math.round((m - V) * 10) / 10, belok: 0, jelas: 'Kamu mengurangi. Massa jenis adalah massa dibagi volume.' }] });
  },
  newton(r) {
    const m = r.int(2, 12), a = r.int(2, 9), F = m * a, cari = r.pilih(['F', 'F', 'a']);
    if (cari === 'a') return pg(r, { topik: 'Hukum II Newton', tanya: `Benda bermassa ${m} kg didorong dengan gaya ${F} N di lantai licin. Berapa percepatannya?`, benar: a, fmt: satuan('m/s²'), d: { m, a, F, cari }, langkah: ['Rumusnya: gaya = massa × percepatan.', 'Yang dicari percepatan, jadi percepatan = gaya ÷ massa.', `${F} ÷ ${m} = <b>${a} m/s²</b>.`], salah: [{ nilai: F * m, belok: 1, jelas: 'Kamu mengalikan gaya dengan massa. Untuk percepatan, gaya dibagi massa.' }, { nilai: F - m, belok: 1, jelas: 'Kamu mengurangi. Untuk percepatan, gaya dibagi massa.' }, { nilai: a + 1, belok: 2, jelas: `Coba kalikan balik: ${m} × ${a + 1} = ${m * (a + 1)}, bukan ${F}.` }] });
    return pg(r, { topik: 'Hukum II Newton', tanya: `Benda bermassa ${m} kg bergerak dengan percepatan ${a} m/s². Berapa gaya totalnya?`, benar: F, fmt: satuan('N'), d: { m, a, F, cari }, langkah: ['Rumusnya: gaya = massa × percepatan.', `Masukkan angkanya: ${m} × ${a}.`, `Hasilnya <b>${F} N</b>.`], salah: [{ nilai: m + a, belok: 0, jelas: 'Kamu menjumlahkan. Gaya adalah massa dikali percepatan.' }, { nilai: m * 10, belok: 0, jelas: 'Itu rumus berat (massa × gravitasi). Yang diketahui di sini percepatannya.' }, { nilai: m * (a + 1), belok: 2, jelas: `Perkaliannya kelebihan satu kali ${m}.` }] });
  },
  tekanan(r) {
    const A = r.int(2, 9), P = r.int(3, 12) * 10, F = A * P;
    return pg(r, { topik: 'Tekanan', tanya: `Sebuah kotak menekan lantai dengan gaya ${n(F)} N. Luas alasnya ${A} m². Berapa tekanannya?`, benar: P, fmt: satuan('Pa'), d: { A, P, F }, langkah: ['Rumusnya: tekanan = gaya ÷ luas bidang tekan.', `Masukkan angkanya: ${n(F)} ÷ ${A}.`, `Hasilnya <b>${n(P)} Pa</b>.`], salah: [{ nilai: F * A, belok: 0, jelas: 'Kamu mengalikan. Tekanan adalah gaya dibagi luas.' }, { nilai: F - A, belok: 0, jelas: 'Kamu mengurangi. Tekanan adalah gaya dibagi luas.' }, { nilai: P / 10, belok: 2, jelas: 'Ada satu angka 0 yang hilang. Periksa pembagiannya.' }] });
  },
  ohm(r) {
    const I = r.int(2, 6), R = r.int(2, 12), V = I * R, cari = r.pilih(['V', 'I', 'R']);
    const q = { V: [`Kuat arus ${I} A mengalir melalui hambatan ${R} Ω. Berapa tegangannya?`, V, 'V', `tegangan = kuat arus × hambatan`, `${I} × ${R}`, [[I + R, 0, 'Kamu menjumlahkan. Tegangan adalah kuat arus dikali hambatan.'], [Math.round(R / I * 100) / 100, 0, 'Kamu membagi. Tegangan adalah kuat arus dikali hambatan.'], [V + I, 2, `Perkaliannya kelebihan satu kali ${I}.`]]],
      I: [`Hambatan ${R} Ω diberi tegangan ${V} V. Berapa kuat arusnya?`, I, 'A', 'kuat arus = tegangan ÷ hambatan', `${V} ÷ ${R}`, [[V * R, 0, 'Kamu mengalikan. Kuat arus adalah tegangan dibagi hambatan.'], [V - R, 0, 'Kamu mengurangi. Kuat arus adalah tegangan dibagi hambatan.'], [I + 1, 2, `Coba kalikan balik: ${I + 1} × ${R} = ${(I + 1) * R}, bukan ${V}.`]]],
      R: [`Tegangan ${V} V menghasilkan kuat arus ${I} A. Berapa hambatannya?`, R, 'Ω', 'hambatan = tegangan ÷ kuat arus', `${V} ÷ ${I}`, [[V * I, 0, 'Kamu mengalikan. Hambatan adalah tegangan dibagi kuat arus.'], [V - I, 0, 'Kamu mengurangi. Hambatan adalah tegangan dibagi kuat arus.'], [R + 1, 2, `Coba kalikan balik: ${I} × ${R + 1} = ${I * (R + 1)}, bukan ${V}.`]]] }[cari];
    return pg(r, { topik: 'Hukum Ohm', tanya: q[0], benar: q[1], fmt: satuan(q[2]), d: { I, R, V, cari }, langkah: [`Rumusnya: ${q[3]}.`, `Masukkan angkanya: ${q[4]}.`, `Hasilnya <b>${n(q[1])} ${q[2]}</b>.`], salah: q[5].map(([nilai, belok, jelas]) => ({ nilai, belok, jelas })) });
  },
};
