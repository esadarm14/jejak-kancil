// Pembuat soal Matematika kelas 6 (lanjutan) sampai kelas 9.
import { n, rp, pec, pangkat, akar, fpb, sederhana } from '../alat.js';
import { pg } from './mesin.js';
import { gbrSiku, gbrSikuX, gbrSudutSegitiga, gbrPelurus, gbrKoordinat, gbrTabung, gbrSebangun } from './diagram.js';
const kurung = (x) => (x < 0 ? `(${n(x)})` : n(x));
const suku = (k, v, awal = false) => { const s = k < 0 ? '−' : awal ? '' : '+'; const a = Math.abs(k); return `${s}${awal || !s ? '' : ' '}${v ? (a === 1 ? '' : a) + v : a}`; };
const bentuk = (a, b, v = 'x') => (a === 0 ? n(b) : `${suku(a, v, true)}${b ? ' ' + suku(b, '') : ''}`);

export const mtkSMP = {
  bulatTambah(r) {
    let a, b; do { a = r.int(-15, 15); b = r.int(-15, 15); } while (!a || !b || (a > 0 && b > 0) || a + b === 0); const h = a + b, beda = Math.sign(a) !== Math.sign(b);
    return pg(r, { negatif: true, topik: 'Penjumlahan bilangan bulat', tanya: `${n(a)} + ${kurung(b)} = …`, benar: h, nyata: (t) => `${n(a)} + ${kurung(b)} = ${t}`, d: { a, b },
      langkah: [`Mulai dari ${n(a)} pada garis bilangan.`, b < 0 ? `Ditambah negatif berarti mundur ${-b} langkah ke kiri.` : `Ditambah positif berarti maju ${b} langkah ke kanan.`, `Berhenti di <b>${n(h)}</b>.`],
      salah: [{ nilai: a - b, belok: 1, jelas: `Arahnya terbalik. Menambah ${n(b)} berarti ${b < 0 ? 'mundur ke kiri' : 'maju ke kanan'}.` }, { nilai: Math.abs(a) + Math.abs(b), belok: 1, jelas: 'Tanda negatifnya diabaikan.' }, { nilai: -h, belok: 2, jelas: beda ? 'Tandanya terbalik. Ikuti tanda bilangan yang jaraknya lebih jauh dari nol.' : 'Dua bilangan negatif dijumlah hasilnya negatif.' }] });
  },
  bulatKurang(r) {
    let a, b; do { a = r.int(-12, 12); b = r.int(-12, 12); } while (!a || !b || (b > 0 && a > b) || a === b); const h = a - b;
    return pg(r, { negatif: true, topik: 'Pengurangan bilangan bulat', tanya: `${n(a)} − ${kurung(b)} = …`, benar: h, nyata: (t) => `${n(a)} − ${kurung(b)} = ${t}`, d: { a, b },
      langkah: [`Ubah jadi penjumlahan dengan lawannya. Lawan dari ${n(b)} adalah ${n(-b)}.`, `${n(a)} + ${kurung(-b)}.`, `Hasilnya <b>${n(h)}</b>.`],
      salah: [{ nilai: a + b, belok: 0, jelas: b < 0 ? `Mengurangi ${n(b)} sama dengan menambah ${-b}, bukan mengurangi ${-b}.` : 'Itu hasil penjumlahan. Tandanya −.' }, { nilai: -h, belok: 2, jelas: 'Tandanya terbalik. Cek posisinya pada garis bilangan.' }, { nilai: b - a === -h ? Math.abs(a) + Math.abs(b) : b - a, belok: 1, jelas: 'Tanda negatifnya diabaikan.' }, { nilai: Math.abs(a) - Math.abs(b), belok: 1, jelas: 'Dihitung tanpa memperhatikan tanda negatif.' }] });
  },
  bulatKali(r) {
    let a, b; do { a = r.int(-9, 9); b = r.int(-9, 9); } while (Math.abs(a) < 2 || Math.abs(b) < 2 || (a > 0 && b > 0)); const h = a * b, sama = a < 0 && b < 0;
    return pg(r, { negatif: true, topik: 'Perkalian bilangan bulat', tanya: `${n(a)} × ${kurung(b)} = …`, benar: h, nyata: (t) => `${n(a)} × ${kurung(b)} = ${t}`, d: { a, b },
      langkah: [`Kalikan angkanya: ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(h)}.`, sama ? 'Tandanya sama (negatif × negatif), hasilnya positif.' : 'Tandanya berbeda, hasilnya negatif.', `Jadi <b>${n(h)}</b>.`],
      salah: [{ nilai: -h, belok: 1, jelas: sama ? 'Negatif × negatif hasilnya positif.' : 'Satu negatif dan satu positif hasilnya negatif.' }, { nilai: a + b, belok: 0, jelas: 'Kedua bilangannya dijumlah, padahal dikali.' }, { nilai: h + Math.abs(a), belok: 0, jelas: 'Perkalian angkanya meleset satu kelompok.' }] });
  },
  perbandingan(r) {
    let a, b; do { a = r.int(1, 7); b = r.int(1, 7); } while (a === b || fpb(a, b) > 1); const k = r.int(2, 12) * 1000, T = (a + b) * k, [x, y] = r.ambil(['Sari', 'Bima', 'Rani', 'Dodi', 'Wati', 'Joko'], 2);
    return pg(r, { topik: 'Perbandingan', tanya: `Uang ${x} dan ${y} berbanding <b>${a} : ${b}</b>. Jumlahnya ${rp(T)}. Berapa uang ${x}?`, benar: a * k, fmt: rp, d: { a, b, T },
      langkah: [`Jumlahkan bagiannya: ${a} + ${b} = ${a + b} bagian.`, `Satu bagian: ${rp(T)} ÷ ${a + b} = ${rp(k)}.`, `Uang ${x} ${a} bagian: ${a} × ${rp(k)} = <b>${rp(a * k)}</b>.`],
      salah: [{ nilai: b * k, belok: 2, jelas: `Itu uang ${y}. Urutan perbandingannya ${x} dulu, baru ${y}.` }, { nilai: a > 1 && T % a === 0 ? T / a : T / 2, belok: 0, jelas: a > 1 && T % a === 0 ? `Uangnya langsung dibagi ${a}. Harus dibagi jumlah semua bagian, yaitu ${a + b}.` : 'Uangnya dibagi dua sama rata, padahal bagiannya tidak sama.' }, { nilai: k, belok: 2, jelas: `Itu baru satu bagian. ${x} punya ${a} bagian.` }, { nilai: a * k + k, belok: 2, jelas: 'Kelebihan satu bagian.' }] });
  },
  skala(r) {
    const s = r.pilih([[100000, 1], [200000, 2], [500000, 5], [1000000, 10], [250000, 2.5]]), d = r.int(2, 9) * (s[1] === 2.5 ? 2 : 1), h = d * s[1];
    return pg(r, { topik: 'Skala', tanya: `Skala peta 1 : ${n(s[0])}. Jarak dua kota di peta ${d} cm. Berapa <b>jarak sebenarnya</b>?`, benar: h, fmt: (x) => `${n(x)} km`, d: { s: s[0], d },
      langkah: [`1 cm di peta = ${n(s[0])} cm sebenarnya.`, `${d} × ${n(s[0])} = ${n(d * s[0])} cm.`, `Ubah ke km (dibagi 100.000): <b>${n(h)} km</b>.`],
      salah: [{ nilai: h * 10, belok: 2, jelas: '1 km = 100.000 cm. Kamu membagi dengan 10.000.' }, { nilai: h / 10, belok: 2, jelas: '1 km = 100.000 cm. Kamu membagi dengan 1.000.000.' }, { nilai: s[1] === 1 ? h * 100 : s[1], belok: 1, jelas: s[1] === 1 ? '1 km = 100.000 cm. Kamu membagi dengan 1.000.' : `Itu jarak untuk 1 cm. Kalikan dengan ${d}.` }] });
  },
  kecepatan(r) {
    const v = r.int(4, 12) * 10, t = r.pilih([1.5, 2, 2.5, 3, 0.5]), s = v * t;
    return pg(r, { topik: 'Kecepatan dan jarak', tanya: `Mobil melaju ${v} km/jam selama ${t === 0.5 ? '30 menit' : `${n(t)} jam`}. Berapa jarak yang ditempuh?`, benar: s, fmt: (x) => `${n(x)} km`, d: { v, t },
      langkah: ['Jarak = kecepatan × waktu.', t === 0.5 ? '30 menit = 0,5 jam.' : `Waktunya sudah dalam jam: ${n(t)} jam.`, `${v} × ${n(t)} = <b>${n(s)} km</b>.`],
      salah: [{ nilai: t === 0.5 ? v * 30 : v / t === Math.round(v / t) ? v / t : v + t, belok: t === 0.5 ? 1 : 0, jelas: t === 0.5 ? 'Menitnya belum diubah ke jam.' : 'Untuk mencari jarak, kecepatan dikali waktu.' }, { nilai: v, belok: 0, jelas: 'Itu jarak dalam satu jam. Waktunya belum dihitung.' }, { nilai: s + 10, belok: 2, jelas: 'Perkaliannya meleset 10.' }] });
  },
  sukuSejenis(r) {
    let a, b, c, d; do { a = r.int(2, 9); b = r.int(1, 9); c = r.int(-6, 6); d = r.int(-9, 9); } while (!c || !d || a + c === 0 || b + d === 0 || Math.abs(a + c) < 2);
    return pg(r, { topik: 'Menyederhanakan bentuk aljabar', tanya: `Sederhanakan: <b>${bentuk(a, b)} ${suku(c, 'x')} ${suku(d, '')}</b>`, benar: bentuk(a + c, b + d), d: { a, b, c, d },
      langkah: [`Kumpulkan suku yang punya x: ${suku(a, 'x', true)} ${suku(c, 'x')} = ${suku(a + c, 'x', true)}.`, `Kumpulkan angka tanpa x: ${b} ${suku(d, '')} = ${n(b + d)}.`, `Hasilnya <b>${bentuk(a + c, b + d)}</b>.`],
      salah: [{ nilai: suku(a + c + b + d, 'x', true), belok: 2, jelas: `${suku(a + c, 'x', true)} dan ${n(b + d)} tidak sejenis, jadi tidak bisa digabung.` }, { nilai: bentuk(a - c, b + d), belok: 0, jelas: `Tanda di depan ${suku(Math.abs(c), 'x', true)} terbalik.` }, { nilai: bentuk(a + c, b - d), belok: 1, jelas: `Tanda di depan ${Math.abs(d)} terbalik.` }, { nilai: bentuk(a + c, b + d + 1), belok: 1, jelas: 'Hitungan angkanya meleset satu.' }].map((s) => (/^−?0x|^x?$/.test(s.nilai) ? { ...s, nilai: null } : s)) });
  },
  substitusi(r) {
    const a = r.int(2, 7), b = r.int(1, 12), x = r.pilih([-4, -3, -2, 2, 3, 4, 5, 6]), h = a * x + b;
    return pg(r, { negatif: true, topik: 'Mengganti nilai x', tanya: `Jika x = ${n(x)}, nilai <b>${bentuk(a, b)}</b> adalah …`, benar: h, d: { a, b, x },
      langkah: [`${a}x artinya ${a} dikali x.`, `Ganti x dengan ${n(x)}: ${a} × ${kurung(x)} = ${n(a * x)}.`, `${n(a * x)} + ${b} = <b>${n(h)}</b>.`],
      salah: [{ nilai: x > 0 ? Number(`${a}${x}`) + b : a * -x + b, belok: x > 0 ? 0 : 1, jelas: x > 0 ? `${a}x bukan angka ${a} dan ${x} yang disambung. Artinya ${a} × ${x}.` : `x bernilai negatif, jadi ${a} × ${kurung(x)} hasilnya negatif.` }, { nilai: a * (x + b), belok: 2, jelas: `Yang dikali ${a} hanya x. Angka ${b} ditambahkan belakangan.` }, { nilai: a + x + b, belok: 0, jelas: `${a}x berarti dikali, bukan dijumlah.` }] });
  },
  persamaan(r) {
    let a, b, x; do { a = r.int(2, 9); b = r.int(-12, 15); x = r.int(-6, 12); } while (!b || !x); const c = a * x + b;
    return pg(r, { negatif: true, topik: 'Persamaan linear', tanya: `Berapa nilai x? <b>${bentuk(a, b)} = ${n(c)}</b>`, benar: x, d: { a, b, c },
      langkah: [`${b > 0 ? 'Kurangi' : 'Tambah'} kedua ruas dengan ${Math.abs(b)}: ${a}x = ${n(c)} ${b > 0 ? '−' : '+'} ${Math.abs(b)}.`, `${a}x = ${n(c - b)}.`, `Bagi kedua ruas dengan ${a}: x = <b>${n(x)}</b>.`],
      salah: [{ nilai: (c + b) % a === 0 ? (c + b) / a : c + b, belok: 0, jelas: `Saat pindah ruas, tandanya lupa diubah. ${b > 0 ? `+${b} harus jadi −${b}` : `−${-b} harus jadi +${-b}`}.` }, { nilai: c - b, belok: 2, jelas: `Baru sampai ${a}x. Masih harus dibagi ${a}.` }, { nilai: c - b - a, belok: 2, jelas: `${a}x berarti ${a} kali x, jadi dibagi ${a}, bukan dikurangi ${a}.` }] });
  },
  sudutSegitiga(r) {
    const A = r.int(7, 19) * 5, B = r.int(7, 19) * 5, h = 180 - A - B; if (h < 40 || h > 110 || h === A || h === B) return mtkSMP.sudutSegitiga(r);
    return pg(r, { topik: 'Sudut segitiga', tanya: 'Berapa besar sudut <b>x</b>?', gambar: gbrSudutSegitiga(A, B), benar: h, fmt: (x) => `${n(x)}°`, d: { A, B },
      langkah: ['Jumlah ketiga sudut segitiga selalu 180°.', `Sudut yang diketahui: ${A}° + ${B}° = ${A + B}°.`, `x = 180° − ${A + B}° = <b>${h}°</b>.`],
      salah: [{ nilai: 360 - A - B, belok: 0, jelas: '360° itu jumlah sudut segi empat. Segitiga 180°.' }, { nilai: A + B, belok: 2, jelas: 'Itu jumlah dua sudut yang diketahui. Masih harus dikurangkan dari 180°.' }, { nilai: 180 - A, belok: 1, jelas: `Sudut ${B}° belum ikut dihitung.` }, { nilai: h + 10, belok: 2, jelas: 'Pengurangannya meleset 10.' }] });
  },
  sudutPelurus(r) {
    const a = r.int(5, 31) * 5; if (a === 90) return mtkSMP.sudutPelurus(r); const h = 180 - a;
    return pg(r, { topik: 'Sudut berpelurus', tanya: 'Berapa besar sudut <b>x</b>?', gambar: gbrPelurus(a), benar: h, fmt: (x) => `${n(x)}°`, d: { a },
      langkah: ['Dua sudut itu membentuk garis lurus.', 'Jumlah sudut pada garis lurus 180°.', `x = 180° − ${a}° = <b>${h}°</b>.`],
      salah: [{ nilai: a < 90 ? 90 - a : 360 - a, belok: 1, jelas: a < 90 ? '90° untuk sudut siku-siku. Garis lurus 180°.' : '360° untuk satu putaran penuh. Garis lurus 180°.' }, { nilai: a, belok: 0, jelas: 'Kedua sudutnya tidak sama besar. Yang sama besar adalah sudut bertolak belakang.' }, { nilai: h + 10, belok: 2, jelas: 'Pengurangannya meleset 10.' }] });
  },
  pythagoras(r) {
    const [p, q, m] = r.pilih([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]), siku = r.peluang(0.35), [a, b] = r.peluang(0.5) ? [p, q] : [q, p];
    if (siku) return pg(r, { topik: 'Teorema Pythagoras', tanya: 'Berapa panjang sisi <b>x</b>?', gambar: gbrSikuX(a, b, m), benar: b, d: { a, m, siku }, langkah: [`Sisi miring ${m} selalu yang terpanjang, di depan sudut siku-siku.`, `x² = ${m}² − ${a}² = ${m * m} − ${a * a} = ${m * m - a * a}.`, `x = ${akar(m * m - a * a)} = <b>${b}</b>.`], salah: [{ nilai: m - a, belok: 1, jelas: 'Sisinya langsung dikurangkan. Kuadratkan dulu.' }, { nilai: m * m - a * a, belok: 2, jelas: 'Itu x². Masih harus diakarkan.' }, { nilai: m + a, belok: 0, jelas: 'Sisi siku-siku tidak mungkin lebih panjang dari sisi miring.' }] });
    return pg(r, { topik: 'Teorema Pythagoras', tanya: 'Berapa panjang sisi miring <b>x</b>?', gambar: gbrSiku(a, b, 'x'), benar: m, d: { a, b },
      langkah: [`Kuadratkan kedua sisi siku-siku: ${a}² = ${a * a} dan ${b}² = ${b * b}.`, `Jumlahkan: ${a * a} + ${b * b} = ${m * m}.`, `x = ${akar(m * m)} = <b>${m}</b>.`],
      salah: [{ nilai: a + b, belok: 0, jelas: 'Sisinya langsung dijumlah. Yang dijumlah adalah kuadratnya.' }, { nilai: m * m, belok: 2, jelas: 'Itu x². Masih harus diakarkan.' }, { nilai: 2 * a + 2 * b, belok: 0, jelas: `${a}² berarti ${a} × ${a}, bukan ${a} × 2.` }] });
  },
  gradien(r) {
    let x1, y1, dx, m; do { m = r.pilih([-3, -2, -1, 1, 2, 3]); dx = r.int(1, 3); x1 = r.int(-4, 2); y1 = r.int(-4, 4); } while (Math.abs(y1 + m * dx) > 5 || Math.abs(x1 + dx) > 5 || (dx === 1 && Math.abs(m) === 1)); const x2 = x1 + dx, y2 = y1 + m * dx, dy = m * dx;
    const f = (v) => (typeof v === 'number' ? n(v) : v), balik = sederhana(dx, Math.abs(dy)), b = Math.abs(m) === 1 ? n(dy + dx) : `${m < 0 ? '−' : ''}${pec(...balik)}`;
    return pg(r, { negatif: true, topik: 'Gradien garis', tanya: 'Berapa <b>gradien</b> garis ini?', gambar: gbrKoordinat([[x1, y1], [x2, y2]]), benar: m, fmt: f, d: { x1, y1, x2, y2 },
      langkah: [`Selisih y: ${n(y2)} − ${kurung(y1)} = ${n(dy)}.`, `Selisih x: ${n(x2)} − ${kurung(x1)} = ${dx}.`, `Gradien = selisih y ÷ selisih x = ${n(dy)} ÷ ${dx} = <b>${n(m)}</b>.`],
      salah: [{ nilai: b, belok: 2, jelas: Math.abs(m) === 1 ? 'Selisih y dan selisih x dijumlah. Yang benar dibagi.' : 'Terbalik. Gradien adalah selisih y dibagi selisih x.' }, { nilai: -m, belok: 0, jelas: `Tandanya terbalik. Dari kiri ke kanan garis ini ${m > 0 ? 'naik' : 'turun'}.` }, { nilai: dy !== m ? dy : m + Math.sign(m), belok: 2, jelas: dy !== m ? `Baru selisih y. Masih harus dibagi ${dx}.` : 'Hitungannya meleset satu.' }] });
  },
  fungsi(r) {
    let a, b, x; do { a = r.int(-5, 6); b = r.int(-9, 9); x = r.int(-4, 6); } while (Math.abs(a) < 2 || !b || Math.abs(x) < 2); const h = a * x + b;
    return pg(r, { negatif: true, topik: 'Nilai fungsi', tanya: `Diketahui f(x) = ${bentuk(a, b)}. Nilai <b>f(${n(x)})</b> adalah …`, benar: h, d: { a, b, x },
      langkah: [`Ganti setiap x dengan ${n(x)}.`, `${n(a)} × ${kurung(x)} = ${n(a * x)}.`, `${n(a * x)} ${suku(b, '')} = <b>${n(h)}</b>.`],
      salah: [{ nilai: a * x - b, belok: 2, jelas: `Tanda di depan ${Math.abs(b)} terbalik.` }, { nilai: -(a * x) + b, belok: 1, jelas: 'Tanda hasil kalinya terbalik. Ingat aturan tanda.' }, { nilai: a + x + b, belok: 1, jelas: 'Koefisien dan x dijumlah, padahal dikali.' }] });
  },
  spldv(r) {
    let x, y; do { x = r.int(2, 12); y = r.int(1, 10); } while (x <= y); const s = x + y, d = x - y;
    return pg(r, { topik: 'Dua persamaan dua variabel', tanya: `x + y = ${s} dan x − y = ${d}. Berapa nilai <b>x</b>?`, benar: x, d: { s, d },
      langkah: ['Jumlahkan kedua persamaan supaya y habis.', `2x = ${s} + ${d} = ${s + d}.`, `x = ${s + d} ÷ 2 = <b>${x}</b>.`],
      salah: [{ nilai: y, belok: 0, jelas: 'Itu nilai y. Yang ditanyakan x.' }, { nilai: s + d, belok: 2, jelas: 'Itu 2x. Masih harus dibagi 2.' }, { nilai: s - d, belok: 0, jelas: 'Kedua persamaan dikurangkan, jadi yang tersisa 2y.' }] });
  },
  peluang(r) {
    const m = r.int(2, 6), p = r.int(2, 6), b = r.int(1, 5), T = m + p + b, w = r.pilih([['merah', m], ['putih', p], ['biru', b]]), h = sederhana(w[1], T);
    return pg(r, { topik: 'Peluang', tanya: `Kotak berisi ${m} bola merah, ${p} putih, dan ${b} biru. Satu bola diambil acak. Peluang terambil bola <b>${w[0]}</b> adalah …`, benar: h, fmt: ([x, y]) => pec(x, y), d: { w: w[1], T },
      langkah: [`Hitung semua bola: ${m} + ${p} + ${b} = ${T}.`, `Bola ${w[0]} ada ${w[1]}.`, `Peluang = ${pec(w[1], T)}${h[1] !== T ? ` = ${pec(...h)}` : ''}.`],
      salah: [{ nilai: sederhana(w[1], T - w[1]), belok: 0, jelas: `Dibandingkan dengan bola lain saja. Pembaginya harus semua bola: ${T}.` }, { nilai: [1, 3], belok: 1, jelas: 'Ada tiga warna, tetapi jumlah tiap warna berbeda. Peluangnya tidak sama rata.' }, { nilai: sederhana(T - w[1], T), belok: 1, jelas: `Itu peluang terambil bola yang bukan ${w[0]}.` }, { nilai: [1, T], belok: 1, jelas: `Bola ${w[0]} ada ${w[1]}, bukan 1.` }, { nilai: sederhana(w[1] + 1, T), belok: 1, jelas: `Hitung lagi bola ${w[0]}: ada ${w[1]}.` }] });
  },
  polaRumus(r) {
    const b = r.int(2, 7), c = r.int(1, 6), u = [1, 2, 3, 4].map((i) => b * i + c), k = r.pilih([10, 15, 20, 25]), h = b * k + c;
    return pg(r, { topik: 'Suku ke-n', tanya: `Pola: ${u.join(', ')}, … Berapa suku ke-${k}?`, benar: h, d: { b, c, k },
      langkah: [`Bedanya tetap: ${b}.`, `Suku ke-n = ${b}n + ${c}, karena ${b} × 1 + ${c} = ${u[0]}.`, `Suku ke-${k} = ${b} × ${k} + ${c} = <b>${h}</b>.`],
      salah: [{ nilai: u[0] + b * k, belok: 1, jelas: `Dari suku pertama ke suku ke-${k} hanya ada ${k - 1} lompatan, bukan ${k}.` }, { nilai: b * k, belok: 1, jelas: `Angka ${c} belum ditambahkan.` }, { nilai: u[3] + b, belok: 2, jelas: `Itu suku ke-5. Yang ditanyakan suku ke-${k}.` }] });
  },
  pangkatKali(r) {
    const a = r.pilih([2, 3, 5, 7, 10]), bagi = r.peluang(0.4); let m, q; do { m = r.int(2, 9); q = r.int(2, 6); } while (bagi ? m <= q + 1 : m + q === m * q); const h = bagi ? m - q : m + q, o = bagi ? '÷' : '×';
    return pg(r, { topik: 'Sifat pangkat', tanya: `${pangkat(a, m)} ${o} ${pangkat(a, q)} = …`, benar: [a, h], fmt: ([x, y]) => pangkat(x, y), d: { a, m, q, bagi },
      langkah: [`Bilangan pokoknya sama, yaitu ${a}. Pokoknya tetap.`, bagi ? `Dibagi, jadi pangkatnya dikurangi: ${m} − ${q} = ${h}.` : `Dikali, jadi pangkatnya dijumlah: ${m} + ${q} = ${h}.`, `Hasilnya <b>${pangkat(a, h)}</b>.`],
      salah: [{ nilai: bagi && m % q ? [a, m + q] : [a, bagi ? m / q : m * q], belok: 1, jelas: bagi ? (m % q ? 'Pangkatnya dijumlah. Untuk pembagian, pangkat dikurangi.' : 'Pangkatnya ikut dibagi. Yang benar dikurangi.') : 'Pangkatnya ikut dikali. Yang benar dijumlah.' }, { nilai: bagi ? [1, h] : [a * a, h], belok: 0, jelas: `Bilangan pokoknya ikut ${bagi ? 'dibagi' : 'dikali'}. Pokok yang sama tetap ditulis satu kali.` }, { nilai: [a, h + 1], belok: 1, jelas: 'Hitungan pangkatnya meleset satu.' }] });
  },
  sederhanaAkar(r) {
    const k = r.int(2, 7), s = r.pilih([2, 3, 5, 6, 7]), N = k * k * s, f = ([x, y]) => `${x === 1 ? '' : x}${akar(y)}`;
    return pg(r, { topik: 'Menyederhanakan akar', tanya: `Bentuk sederhana dari ${akar(N)} adalah …`, benar: [k, s], fmt: f, d: { N },
      langkah: [`Cari faktor kuadrat terbesar dari ${N}: ${N} = ${k * k} × ${s}.`, `Pisahkan: ${akar(k * k)} × ${akar(s)}.`, `${akar(k * k)} = ${k}, jadi <b>${f([k, s])}</b>.`],
      salah: [{ nilai: [k * k, s], belok: 2, jelas: `${k * k} sudah keluar dari akar, tetapi belum diakarkan jadi ${k}.` }, { nilai: [s, k], belok: 2, jelas: 'Tertukar. Yang keluar dari akar adalah bilangan kuadratnya.' }, { nilai: [k, s * k], belok: 1, jelas: `Faktor ${k} masih tertinggal di dalam akar.` }, { nilai: [k + 1, s], belok: 0, jelas: `Cek: ${k + 1} × ${k + 1} × ${s} = ${(k + 1) ** 2 * s}, bukan ${N}.` }] });
  },
  faktorKuadrat(r) {
    let p, q; do { p = r.int(-7, 7); q = r.int(-7, 7); } while (!p || !q || p === q || p + q === 0); if (p < q) [p, q] = [q, p]; const b = p + q, c = p * q, f = ([x, y]) => (x < y ? f([y, x]) : `(x ${suku(x, '')})(x ${suku(y, '')})`);
    return pg(r, { topik: 'Memfaktorkan bentuk kuadrat', tanya: `Faktor dari <b>x² ${suku(b, 'x')} ${suku(c, '')}</b> adalah …`, benar: [p, q], fmt: f, d: { b, c, p, q },
      langkah: [`Cari dua bilangan yang hasil kalinya ${n(c)}.`, `Pilih yang jumlahnya ${n(b)}: yaitu ${n(p)} dan ${n(q)}.`, `Jadi <b>${f([p, q])}</b>.`],
      salah: [{ nilai: [-p, -q], belok: 1, jelas: `Hasil kalinya benar, tetapi jumlahnya ${n(-b)}, bukan ${n(b)}.` }, { nilai: [p, -q], belok: 0, jelas: `Hasil kalinya jadi ${n(-c)}, bukan ${n(c)}.` }, { nilai: [-p, q], belok: 0, jelas: `Hasil kalinya jadi ${n(-c)}, bukan ${n(c)}.` }] });
  },
  kesebangunan(r) {
    const a = r.int(2, 6), b = r.int(2, 9), k = r.pilih([2, 3, 4]); if (a === b) return mtkSMP.kesebangunan(r);
    return pg(r, { topik: 'Kesebangunan', tanya: 'Kedua persegi panjang sebangun. Berapa panjang <b>x</b>?', gambar: gbrSebangun(a, b, k), benar: b * k, fmt: (x) => `${n(x)} cm`, d: { a, b, k },
      langkah: [`Bandingkan sisi yang bersesuaian: ${a * k} ÷ ${a} = ${k}.`, `Semua sisi dikali ${k}.`, `x = ${b} × ${k} = <b>${b * k} cm</b>.`],
      salah: [{ nilai: b + (a * k - a), belok: 0, jelas: `Kamu menambah ${a * k - a} di kedua sisi. Bangun sebangun dikali dengan bilangan yang sama, bukan ditambah.` }, { nilai: b, belok: 1, jelas: `Sisinya belum diperbesar. Kalikan ${k}.` }, { nilai: b * k + a, belok: 2, jelas: 'Perkaliannya meleset.' }, { nilai: a * k, belok: 2, jelas: 'Itu sisi yang bawah. x adalah sisi tegaknya.' }] });
  },
  volumeTabung(r) {
    const j = r.pilih([7, 14]), t = r.int(3, 12), h = 22 / 7 * j * j * t;
    return pg(r, { topik: 'Volume tabung', tanya: `Berapa volume tabung ini? (${'π'} = ${pec(22, 7)})`, gambar: gbrTabung(j, t), benar: Math.round(h), fmt: (x) => `${n(x)} cm³`, d: { j, t },
      langkah: [`Luas alas = π × r² = ${pec(22, 7)} × ${j} × ${j} = ${n(22 / 7 * j * j)} cm².`, `Tinggi tabung ${t} cm.`, `Volume = ${n(22 / 7 * j * j)} × ${t} = <b>${n(Math.round(h))} cm³</b>.`],
      salah: [{ nilai: Math.round(44 / 7 * j * t), belok: 0, jelas: 'Jari-jarinya dikali 2, bukan dikuadratkan. Itu luas selimutnya.' }, { nilai: Math.round(22 / 7 * j * j), belok: 1, jelas: 'Itu baru luas alasnya. Kalikan dengan tinggi.' }, { nilai: Math.round(h * 4), belok: 0, jelas: `Yang dipakai diameternya. Jari-jarinya ${j} cm.` }] });
  },
  luasLingkaran(r) {
    const tujuh = r.peluang(0.6), j = r.pilih(tujuh ? [7, 14, 21, 28] : [10, 20, 30, 40]), dia = r.peluang(0.4), P = tujuh ? pec(22, 7) : '3,14', hit = (x) => Math.round(tujuh ? 22 * x / 7 : 3.14 * x), h = hit(j * j);
    return pg(r, { topik: 'Luas lingkaran', tanya: `${dia ? 'Diameter' : 'Jari-jari'} lingkaran ${dia ? j * 2 : j} cm. Berapa <b>luasnya</b>? (π = ${P})`, benar: h, fmt: (x) => `${n(x)} cm²`, d: { j, tujuh },
      langkah: [dia ? `Jari-jari = setengah diameter = ${j * 2} ÷ 2 = ${j} cm.` : 'Luas lingkaran = π × r × r. Huruf r adalah jari-jari.', `${P} × ${j} × ${j}.`, `Hasilnya <b>${n(h)} cm²</b>.`],
      salah: [{ nilai: hit(2 * j), belok: dia ? 1 : 0, jelas: 'Itu kelilingnya (2 × π × r). Luas memakai r × r.' }, { nilai: h * 4, belok: dia ? 0 : 1, jelas: `Yang dipakai diameternya. Jari-jarinya ${j} cm.` }, { nilai: hit(j), belok: 1, jelas: 'Jari-jarinya baru dikalikan sekali. Seharusnya r × r.' }] });
  },
  untungRugi(r) {
    const p = r.pilih([10, 20, 25, 30, 40]), B = r.int(2, 25) * 20000, u = B * p / 100, untung = r.peluang(0.6), J = untung ? B + u : B - u, kata = untung ? 'untung' : 'rugi', cari = r.pilih(['jual', 'persen']), barang = r.pilih(['tas', 'jam dinding', 'kipas angin', 'sepatu', 'helm']);
    if (cari === 'persen') return pg(r, { topik: 'Untung dan rugi', tanya: `Seorang pedagang membeli ${barang} seharga ${rp(B)}, lalu menjualnya ${rp(J)}. Berapa persen ${kata}nya?`, benar: p, fmt: (x) => `${n(x)}%`, d: { B, J, p, untung, cari },
      langkah: [`Hitung ${kata}nya: selisih ${rp(B)} dan ${rp(J)} adalah ${rp(u)}.`, `Bandingkan dengan harga beli: ${n(u)} ÷ ${n(B)}.`, `Kalikan 100%. Hasilnya <b>${p}%</b>.`],
      salah: [{ nilai: 100 - p, belok: 1, jelas: `${100 - p}% dan ${p}% berjumlah 100%. Yang dibandingkan adalah ${kata}nya.` }, { nilai: Math.round(u / J * 1000) / 10, belok: 1, jelas: 'Kamu membandingkan dengan harga jual. Persentase dihitung dari harga beli.' }, { nilai: 100 + p, belok: 1, jelas: `Itu terlalu besar. Bandingkan ${kata}nya saja dengan harga beli.` }] });
    return pg(r, { topik: 'Untung dan rugi', tanya: `Harga beli ${barang} ${rp(B)}. Pedagang ingin tahu harga jualnya kalau ${kata} ${p}%. Berapa <b>harga jualnya</b>?`, benar: J, fmt: rp, d: { B, J, p, untung, cari },
      langkah: [`Hitung ${kata}nya: ${p}% × ${rp(B)} = ${rp(u)}.`, untung ? 'Untung berarti harga jual lebih tinggi daripada harga beli.' : 'Rugi berarti harga jual lebih rendah daripada harga beli.', `${rp(B)} ${untung ? '+' : '−'} ${rp(u)} = <b>${rp(J)}</b>.`],
      salah: [{ nilai: untung ? B - u : B + u, belok: 1, jelas: `Terbalik. Kalau ${kata}, harga jualnya lebih ${untung ? 'tinggi' : 'rendah'}.` }, { nilai: u, belok: 2, jelas: `Itu besar ${kata}nya, bukan harga jualnya.` }, { nilai: untung ? B + p * 100 : B - p * 100, belok: 0, jelas: `${p}% bukan ${rp(p * 100)}. Hitung ${p} per seratus dari harga beli.` }] });
  },
  translasi(r) {
    let a, b; const x = r.int(-6, 6), y = r.int(-6, 6); do { a = r.int(-5, 5); b = r.int(-5, 5); } while (!a || !b || a === b); const t = (p, q) => `(${n(p)}, ${n(q)})`;
    return pg(r, { topik: 'Translasi (pergeseran)', tanya: `Titik A${t(x, y)} digeser ${Math.abs(a)} satuan ke ${a > 0 ? 'kanan' : 'kiri'} dan ${Math.abs(b)} satuan ke ${b > 0 ? 'atas' : 'bawah'}. Di mana bayangannya?`, benar: t(x + a, y + b), d: { x, y, a, b },
      langkah: [`Kanan dan kiri mengubah x: ${n(x)} ${a > 0 ? '+' : '−'} ${Math.abs(a)} = ${n(x + a)}.`, `Atas dan bawah mengubah y: ${n(y)} ${b > 0 ? '+' : '−'} ${Math.abs(b)} = ${n(y + b)}.`, `Bayangannya <b>${t(x + a, y + b)}</b>.`],
      salah: [{ nilai: t(x - a, y - b), belok: 0, jelas: 'Arahnya terbalik. Kanan dan atas menambah, kiri dan bawah mengurangi.' }, { nilai: t(x + b, y + a), belok: 0, jelas: 'Geserannya tertukar. Kanan-kiri untuk x, atas-bawah untuk y.' }, { nilai: t(x + a, y - b), belok: 1, jelas: `Nilai x sudah tepat. Untuk ke ${b > 0 ? 'atas, y bertambah' : 'bawah, y berkurang'}.` }] });
  },
  pencerminan(r) {
    let x, y; do { x = r.int(-5, 5); y = r.int(-5, 5); } while (!x || !y || Math.abs(x) === Math.abs(y)); const c = r.pilih(['sumbu X', 'sumbu Y', 'garis y = x', 'titik asal O(0, 0)']), t = ([p, q]) => `(${n(p)}, ${n(q)})`;
    const H = { 'sumbu X': [x, -y], 'sumbu Y': [-x, y], 'garis y = x': [y, x], 'titik asal O(0, 0)': [-x, -y] }, K = { 'sumbu X': 'x tetap, y berganti tanda', 'sumbu Y': 'y tetap, x berganti tanda', 'garis y = x': 'x dan y bertukar tempat', 'titik asal O(0, 0)': 'x dan y sama-sama berganti tanda' };
    return pg(r, { topik: 'Pencerminan', tanya: `Titik P${t([x, y])} dicerminkan terhadap <b>${c}</b>. Di mana bayangannya?`, gambar: gbrKoordinat([[x, y]], false), benar: t(H[c]), d: { x, y, c },
      langkah: [`Cerminnya ${c}.`, `Aturannya: ${K[c]}.`, `Jadi ${t([x, y])} menjadi <b>${t(H[c])}</b>.`],
      salah: Object.keys(H).filter((k) => k !== c).map((k) => ({ nilai: t(H[k]), belok: 1, jelas: `Itu hasil pencerminan terhadap ${k}: ${K[k]}.` })) });
  },
};
