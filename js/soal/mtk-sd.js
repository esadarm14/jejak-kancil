// Pembuat soal Matematika TK sampai kelas 6.
// Tiap resep menerima (r = pengacak, p = ukuran soal) dan menyebut kekeliruan yang khas untuk topiknya.
import { n, rp, pec, terbilang, susun, fpb, kpk, sederhana } from '../alat.js';
import { BENDA, benda, deretBenda } from '../gambar.js';
import { pg, pgTetap } from './mesin.js';
import { gbrPecahan, gbrJam, gbrPersegiPanjang, gbrSegitiga, gbrBalok, gbrBatang, gbrBentuk } from './diagram.js';

const HITUNG = ['timun', 'apel', 'ikan', 'bola', 'balon', 'daun', 'jeruk', 'telur'];
const digit = (x) => String(x).split('').map(Number).reverse();
const KOLOM = ['satuan', 'puluhan', 'ratusan', 'ribuan', 'puluh ribuan'];
const NAMA = ['Sari', 'Bima', 'Rani', 'Dodi', 'Wati', 'Joko', 'Ayu', 'Tono', 'Lala', 'Eko'];
const jamT = (j, m) => `${String(j).padStart(2, '0')}.${String(m).padStart(2, '0')}`;

export const mtkSD = {
  // ---------- TK dan kelas awal ----------
  hitungBenda(r, { min = 1, maks = 10 } = {}) {
    const b = r.pilih(HITUNG), a = r.int(min, maks);
    return pg(r, { topik: 'Membilang benda', tanya: `Ada berapa ${BENDA[b][0]}?`, gambar: deretBenda(b, a), benar: a, d: { a },
      langkah: ['Tunjuk benda satu per satu, dari kiri ke kanan.', `Sebut bilangannya: ${Array.from({ length: a }, (_, i) => i + 1).join(', ')}.`, `Bilangan terakhir yang disebut adalah banyaknya: <b>${a}</b>.`],
      salah: [{ nilai: a - 1 || null, belok: 0, jelas: 'Ada satu benda yang terlewat. Tunjuk sambil menyebut angkanya.' }, { nilai: a + 1, belok: 0, jelas: 'Ada satu benda yang dihitung dua kali. Geser jari pelan-pelan.' }, { nilai: a + 2, belok: 1, jelas: 'Urutan bilangannya melompat. Sebut satu per satu.' }] }, 3);
  },
  bandingBanyak(r, { maks = 9 } = {}) {
    const [x, y] = r.ambil(HITUNG, 2), a = r.int(1, maks); let c = r.int(1, maks); if (c === a) c = a > 1 ? a - 1 : a + 1;
    const lebih = r.peluang(0.6), kiri = lebih ? a > c : a < c;
    return pgTetap({ topik: 'Membandingkan banyak benda', tanya: `Mana yang <b>lebih ${lebih ? 'banyak' : 'sedikit'}</b>?`, gambar: `<span class="dua-kotak"><span>${deretBenda(x, a)}</span><span>${deretBenda(y, c)}</span></span>`, d: { a, c, lebih },
      langkah: [`Hitung ${BENDA[x][0]}: ada ${a}.`, `Hitung ${BENDA[y][0]}: ada ${c}.`, `${Math.max(a, c)} lebih banyak daripada ${Math.min(a, c)}, jadi jawabannya <b>${BENDA[kiri ? x : y][0]}</b>.`],
      opsi: [{ teks: BENDA[x][0], benar: kiri }, { teks: BENDA[y][0], benar: !kiri }].map((o) => (o.benar ? o : { ...o, belok: 2, jelas: `Pertanyaannya "lebih ${lebih ? 'banyak' : 'sedikit'}". ${o.teks[0].toUpperCase() + o.teks.slice(1)} justru lebih ${lebih ? 'sedikit' : 'banyak'}.` })) });
  },
  hurufAwal(r) {
    const daftar = Object.values(BENDA).map((b) => b[0]), kunci = r.pilih(Object.keys(BENDA)), nama = BENDA[kunci][0], h = nama[0].toUpperCase();
    const lain = r.ambil([...new Set(daftar.map((x) => x[0].toUpperCase()))].filter((x) => x !== h), 2), akhir = nama[nama.length - 1].toUpperCase();
    const calon = [...new Set([akhir !== h ? akhir : null, ...lain].filter(Boolean))].slice(0, 2);
    return pg(r, { topik: 'Huruf awal kata', tanya: `Gambar ini <b>${nama}</b>. Huruf depannya apa?`, gambar: benda(kunci, 120), benar: h, pas: true, d: { nama },
      langkah: [`Ucapkan pelan-pelan: "${nama}".`, `Dengarkan bunyi paling depan.`, `Bunyi depannya huruf <b>${h}</b>, seperti pada ${nama}.`],
      salah: calon.map((x) => ({ nilai: x, belok: 1, jelas: x === akhir ? `${x} ada di belakang kata "${nama}". Yang dicari huruf paling depan.` : `Kata "${nama}" tidak diawali bunyi ${x}. Ucapkan lagi pelan-pelan.` })) }, 3);
  },
  bentuk(r) {
    const B = { lingkaran: ['tidak punya sudut', 0], segitiga: ['punya 3 sisi', 3], persegi: ['punya 4 sisi yang sama panjang', 4], 'persegi panjang': ['punya 4 sisi, dua panjang dan dua pendek', 4] };
    const k = r.pilih(Object.keys(B)), lain = r.ambil(Object.keys(B).filter((x) => x !== k), 2);
    return pg(r, { topik: 'Bangun datar', tanya: 'Bangun apakah ini?', gambar: gbrBentuk(k, r.pilih(['#D8402B', '#3B4BA8', '#1F8A4C', '#7B3A86', '#F28C28'])), benar: k, pas: true, d: { k },
      langkah: ['Lihat pinggirnya: lurus atau melengkung?', k === 'lingkaran' ? 'Pinggirnya melengkung, tidak ada sudut.' : `Hitung sisi yang lurus: ada ${B[k][1]}.`, `Bangun yang ${B[k][0]} namanya <b>${k}</b>.`],
      salah: lain.map((x) => ({ nilai: x, belok: 1, jelas: `${x[0].toUpperCase() + x.slice(1)} ${B[x][0]}. Cocokkan dengan gambarnya.` })) }, 3);
  },
  polaGambar(r) {
    const [x, y, z] = r.ambil(HITUNG, 3), [pola, sebut] = r.pilih([[[x, y], 'berselang-seling'], [[x, x, y], 'dua, lalu satu'], [[x, y, y], 'satu, lalu dua'], [[x, y, z], 'tiga benda bergantian']]);
    const m = r.int(5, 7), deret = Array.from({ length: m }, (_, i) => pola[i % pola.length]), b = pola[m % pola.length], nm = (k) => BENDA[k][0];
    const lain = [...new Set([...pola, z, x, y])].filter((k) => k !== b).slice(0, 2);
    return pg(r, { topik: 'Pola gambar', tanya: 'Gambar apa berikutnya?', gambar: `<span class="deret pola" role="img" aria-label="${deret.map(nm).join(', ')}, lalu titik titik">${deret.map((k) => benda(k)).join('')}<span class="kotak-tanya">?</span></span>`, benar: nm(b), pas: true, d: { deret, pola, b },
      langkah: [`Sebut gambarnya dari kiri: ${deret.map(nm).join(', ')}.`, `Bagian yang berulang: <b>${pola.map(nm).join(', ')}</b> (${sebut}).`, `Teruskan bagian itu. Berikutnya <b>${nm(b)}</b>.`],
      salah: lain.map((k) => ({ nilai: nm(k), belok: pola.includes(k) ? 2 : 1, jelas: pola.includes(k) ? `${nm(k)[0].toUpperCase() + nm(k).slice(1)} memang ada di pola, tetapi belum gilirannya.` : `${nm(k)[0].toUpperCase() + nm(k).slice(1)} tidak ada di bagian yang berulang.` })) }, 3);
  },
  cerita(r, { maks = 20 } = {}) {
    const w = r.pilih(NAMA), b = r.pilih(['kelereng', 'permen', 'stiker', 'buku cerita', 'kue', 'mangga']), tambah = r.peluang(0.5), a = r.int(Math.ceil(maks * 0.35), Math.floor(maks * 0.7)), c = r.int(Math.max(2, Math.ceil(maks * 0.1)), Math.floor(maks * 0.3)), h = tambah ? a + c : a - c;
    const [kisah, kunci, tanya] = r.pilih(tambah ? [['Lalu ia diberi', 'diberi', 'sekarang'], ['Ia membeli lagi', 'membeli lagi', 'semuanya']] : [['Ia memberikan kepada adiknya', 'memberikan', 'yang tersisa'], ['Yang hilang', 'hilang', 'yang tersisa']]);
    return pg(r, { topik: 'Soal cerita tambah dan kurang', tanya: `${w} punya ${a} ${b}. ${kisah} ${c} ${b}. Berapa ${b} ${w} ${tanya}?`, benar: h, d: { a, b: c, tambah }, nyata: (x) => `${a} ${tambah ? '+' : '−'} ${c} = ${x}`,
      langkah: [`Tulis yang diketahui: mula-mula ${a}, lalu ${c}.`, `Cari kata kuncinya: "${kunci}". Artinya ${tambah ? 'bertambah' : 'berkurang'}, jadi ${tambah ? 'dijumlahkan' : 'dikurangi'}.`, `${a} ${tambah ? '+' : '−'} ${c} = <b>${h}</b> ${b}.`],
      salah: [{ nilai: tambah ? a - c : a + c, belok: 1, jelas: `Kata "${kunci}" berarti ${tambah ? 'bertambah' : 'berkurang'}. Kamu ${tambah ? 'mengurangi' : 'menjumlahkan'}.` }, { nilai: c, belok: 0, jelas: `${c} itu yang ${tambah ? 'ditambahkan' : 'berkurang'}. Yang ditanya banyaknya ${b} ${tanya}.` }] });
  },
  ceritaKali(r, { bagi = null } = {}) {
    const [wadah, b] = r.pilih([['kotak', 'telur'], ['piring', 'kue'], ['rak', 'buku'], ['keranjang', 'jeruk'], ['meja', 'kursi'], ['kantong', 'kelereng']]), a = r.int(3, 9), c = r.int(3, 9), pisah = bagi ?? r.peluang(0.45), T = a * c, B = b[0].toUpperCase() + b.slice(1);
    return pisah
      ? pg(r, { topik: 'Soal cerita kali dan bagi', tanya: `${T} ${b} dibagi sama rata ke ${a} ${wadah}. Berapa ${b} di tiap ${wadah}?`, benar: c, d: { a, b: c, pisah }, nyata: (x) => `${T} ÷ ${a} = ${x}`,
        langkah: [`Tulis yang diketahui: ada ${T} ${b} dan ${a} ${wadah}.`, 'Kata "dibagi sama rata" berarti pembagian.', `${T} ÷ ${a} = <b>${c}</b>, karena ${a} × ${c} = ${T}.`],
        salah: [{ nilai: T - a, belok: 1, jelas: `Kamu mengurangi ${T} dengan ${a}. Membagi rata berarti dibagi.` }, { nilai: T + a, belok: 1, jelas: `Kamu menjumlahkan ${T} dan ${a}. Membagi rata berarti dibagi.` }, { nilai: c + 1, belok: 2, jelas: `Coba kalikan balik: ${a} × ${c + 1} = ${a * (c + 1)}, bukan ${T}.` }] })
      : pg(r, { topik: 'Soal cerita kali dan bagi', tanya: `Ada ${a} ${wadah}. Tiap ${wadah} berisi ${c} ${b}. Berapa ${b} semuanya?`, benar: T, d: { a, b: c, pisah }, nyata: (x) => `${a} × ${c} = ${x}`,
        langkah: [`Tulis yang diketahui: ${a} ${wadah}, masing-masing ${c} ${b}.`, `${B} yang sama banyak dan berulang berarti perkalian: ${a} kali ${c}.`, `${a} × ${c} = <b>${T}</b> ${b}.`],
        salah: [{ nilai: a + c, belok: 1, jelas: `Kamu menjumlahkan ${a} dan ${c}. Padahal tiap ${wadah} berisi ${c}, jadi dikalikan.` }, { nilai: a * (c - 1), belok: 2, jelas: `Hitungannya kurang satu kali ${a}. Periksa lagi ${a} × ${c}.` }, { nilai: a * (c + 1), belok: 2, jelas: `Hitungannya kelebihan satu kali ${a}. Periksa lagi ${a} × ${c}.` }] });
  },
  ceritaDua(r) {
    const w = r.pilih(NAMA), h = r.int(3, 9) * 1000, k = r.int(2, 6), B = Math.ceil((h * k + r.int(1, 8) * 1000) / 10000) * 10000, s = B - h * k, b = r.pilih(['buku tulis', 'pensil', 'roti', 'pita']);
    if (s <= 0) return mtkSD.ceritaDua(r);
    return pg(r, { topik: 'Soal cerita dua langkah', tanya: `${w} membeli ${k} ${b}. Harga satu ${b} ${rp(h)}. ${w} membayar ${rp(B)}. Berapa kembaliannya?`, benar: s, fmt: rp, d: { h, k, B },
      langkah: [`Hitung dulu harga semuanya: ${k} × ${rp(h)} = ${rp(h * k)}.`, 'Kembalian adalah uang yang dibayar dikurangi harga semuanya.', `${rp(B)} − ${rp(h * k)} = <b>${rp(s)}</b>.`],
      salah: [{ nilai: B - h, belok: 0, jelas: `Kamu baru mengurangi harga satu ${b}. Padahal yang dibeli ${k}.` }, { nilai: h * k, belok: 1, jelas: 'Itu harga semuanya. Yang ditanya kembaliannya.' }, { nilai: s + 1000, belok: 2, jelas: `Pengurangannya meleset ${rp(1000)}. Hitung ulang pelan-pelan.` }] });
  },
  tambahKecil(r, { maks = 10 } = {}) {
    const a = r.int(1, maks - 1), b = r.int(1, maks - a), h = a + b, g = r.pilih(HITUNG);
    const besar = Math.max(a, b), kecil = Math.min(a, b);
    return pg(r, { topik: 'Penjumlahan', tanya: `${a} + ${b} = …`, gambar: h <= 12 ? `<span class="dua-kotak plus"><span>${deretBenda(g, a)}</span><span>${deretBenda(g, b)}</span></span>` : '', benar: h, nyata: (x) => `${a} + ${b} = ${x}`, d: { a, b },
      langkah: [`Mulai dari bilangan yang besar: ${besar}.`, `Maju ${kecil} langkah: ${Array.from({ length: kecil }, (_, i) => besar + i + 1).join(', ')}.`, `Jadi ${a} + ${b} = <b>${h}</b>.`],
      salah: [{ nilai: h - 1, belok: 1, jelas: `Kamu ikut menghitung ${besar} sebagai langkah pertama. Mulai maju dari ${besar + 1}.` }, { nilai: a === b ? h + 2 : Math.abs(a - b), belok: 0, jelas: a === b ? 'Langkah majunya kebanyakan.' : 'Itu hasil pengurangan. Tanda + artinya digabung.' }, { nilai: h + 1, belok: 1, jelas: 'Langkah majunya kelebihan satu.' }] });
  },
  kurangKecil(r, { maks = 10 } = {}) {
    const a = r.int(3, maks), b = r.int(1, a - 1), h = a - b;
    return pg(r, { topik: 'Pengurangan', tanya: `${a} − ${b} = …`, benar: h, nyata: (x) => `${a} − ${b} = ${x}`, d: { a, b },
      langkah: [`Mulai dari ${a}.`, `Mundur ${b} langkah: ${Array.from({ length: b }, (_, i) => a - i - 1).join(', ')}.`, `Berhenti di ${h}, jadi ${a} − ${b} = <b>${h}</b>.`],
      salah: [{ nilai: h + 1, belok: 1, jelas: `Kamu ikut menghitung ${a} sebagai langkah pertama. Mulai mundur dari ${a - 1}.` }, { nilai: a + b, belok: 0, jelas: 'Itu hasil penjumlahan. Tanda − artinya diambil.' }, { nilai: h - 1, belok: 1, jelas: 'Langkah mundurnya kelebihan satu.' }] });
  },
  // ---------- Bilangan ----------
  nilaiTempat(r, { digit: k = 3 } = {}) {
    let a; do { a = r.int(10 ** (k - 1), 10 ** k - 1); } while (new Set(String(a)).size < k || String(a).includes('0'));
    const d = digit(a), i = r.int(k > 2 ? 1 : 0, k - 1), v = d[i] * 10 ** i;
    return pg(r, { topik: 'Nilai tempat', tanya: `Pada bilangan <b>${n(a)}</b>, berapa nilai angka ${d[i]}?`, benar: v, pas: true, d: { a, i },
      langkah: [`Tulis tempat tiap angka: ${[...d].map((x, j) => `${x} ${KOLOM[j]}`).reverse().join(', ')}.`, `Angka ${d[i]} ada di tempat ${KOLOM[i]}.`, `Nilainya ${d[i]} × ${n(10 ** i)} = <b>${n(v)}</b>.`],
      salah: [{ nilai: i ? d[i] : d[i] * 10, belok: 2, jelas: i ? `${d[i]} itu angkanya. Nilainya tergantung tempatnya, yaitu ${KOLOM[i]}.` : 'Angka ini ada di tempat satuan, tidak dikali 10.' }, { nilai: d[i] * 10 ** (i + 1), belok: 1, jelas: `Tempatnya geser satu terlalu ke kiri. Hitung dari kanan: ${KOLOM.slice(0, i + 1).join(', ')}.` }, { nilai: i > 1 ? d[i] * 10 ** (i - 1) : d[i] * 100, belok: 1, jelas: `Tempatnya keliru. Hitung dari kanan: ${KOLOM.slice(0, i + 1).join(', ')}.` }] });
  },
  tulisBilangan(r, { digit: k = 3 } = {}) {
    let a, dd; do { a = r.int(10 ** (k - 1), 10 ** k - 1); dd = digit(a); } while (k > 2 && r.peluang(0.75) && !dd.slice(0, k - 1).includes(0));
    const s = String(a), teks = terbilang(a), tukar = Number(s.slice(0, -2) + s.slice(-1) + s.slice(-2, -1));
    const sambung = Number(dd.map((x, i) => (x ? String(x * 10 ** i) : '')).reverse().join(''));
    return pg(r, { topik: 'Membaca dan menulis bilangan', tanya: `Lambang bilangan dari <b>${teks}</b> adalah …`, benar: a, d: { a },
      langkah: [`Pisahkan menurut tempatnya: ${dd.map((x, i) => `${KOLOM[i]} ${x}`).reverse().join(', ')}.`, dd.includes(0) ? `Tempat yang tidak disebut diisi 0: ${dd.map((x, i) => (x ? '' : KOLOM[i])).filter(Boolean).reverse().join(' dan ')}.` : 'Semua tempat disebut, jadi tidak ada angka 0.', `Tulis berurutan: <b>${n(a)}</b>.`],
      salah: [{ nilai: sambung !== a ? sambung : null, belok: 0, jelas: 'Kamu menulis tiap bagian utuh lalu menyambungnya. Setiap tempat hanya diisi satu angka.' }, { nilai: dd.includes(0) ? Number(s.replace(/0/g, '')) : null, belok: 1, jelas: 'Angka 0 hilang. Tempat yang kosong tetap harus diisi 0.' }, { nilai: tukar, belok: 2, jelas: 'Angka puluhan dan satuannya tertukar.' }, { nilai: Number([...s].reverse().join('')) , belok: 2, jelas: 'Urutannya terbalik. Mulai dari tempat yang paling besar.' }] });
  },
  bandingBilangan(r, { maks: atas, digit: k = atas ? String(atas - 1).length : 3 } = {}) {
    const maks = Math.min(atas || Infinity, 10 ** k - 1);
    const a = r.int(10 ** (k - 1), maks), s = String(a); let b;
    do { b = r.peluang(0.5) ? Number([...s.slice(0, 1), ...r.kocok([...s.slice(1)])].join('')) : r.int(10 ** (k - 1), maks); } while (b === a && (k < 3 || !/^(\d)\1*$/.test(s.slice(1))));
    if (a === b) b = a > 10 ** (k - 1) ? a - 1 : a + 1;
    const t = a > b ? '&gt;' : '&lt;', x = String(a), y = String(b); let i = 0; while (x[i] === y[i]) i++;
    return pgTetap({ topik: 'Membandingkan bilangan', tanya: `Tanda yang tepat: <b>${n(a)} … ${n(b)}</b>`, d: { a, b }, tetapPg: true,
      langkah: ['Banyak angkanya sama, jadi bandingkan dari angka paling kiri.', i ? `${i === 1 ? 'Angka pertama' : `${i} angka pertama`} sama. Lanjut ke ${KOLOM[k - 1 - i]}: ${x[i]} dan ${y[i]}.` : `Angka ${KOLOM[k - 1]}: ${x[0]} dan ${y[0]}.`, `${x[i]} ${x[i] > y[i] ? 'lebih besar dari' : 'lebih kecil dari'} ${y[i]}, jadi <b>${n(a)} ${t} ${n(b)}</b>.`],
      opsi: ['&gt;', '&lt;', '='].map((o) => (o === t ? { teks: o, benar: true } : { teks: o, belok: o === '=' ? 1 : 2, jelas: o === '=' ? 'Angkanya mirip, tetapi letaknya berbeda. Periksa satu per satu dari kiri.' : `Tandanya terbalik. Ujung lancip selalu menghadap bilangan yang kecil.` })) });
  },
  urutBilangan(r, { maks: atas, digit: k = atas ? String(atas - 1).length : 3 } = {}) {
    const maks = Math.min(atas || Infinity, 10 ** k - 1);
    const dasar = r.int(10 ** (k - 1), Math.min(maks, 9 * 10 ** (k - 1))), kum = new Set([dasar]);
    while (kum.size < 4) { const t = Number([String(dasar)[0], ...r.kocok([...String(r.int(10 ** (k - 1), 10 ** k - 1)).slice(1)])].join('')); kum.add(r.peluang(0.6) && t <= maks ? t : r.int(10 ** (k - 1), maks)); }
    const naik = r.peluang(0.6), u = [...kum].sort((x, y) => (naik ? x - y : y - x)); let acak; do { acak = r.kocok(u); } while (acak.every((x, i) => x === u[i]));
    return { tipe: 'urut', topik: 'Mengurutkan bilangan', tanya: `Urutkan dari yang <b>${naik ? 'terkecil' : 'terbesar'}</b>.`, urutan: u, acak, fmt: 'n', d: { u, naik },
      langkah: [`Baca arahnya dulu: dari yang ${naik ? 'terkecil ke terbesar' : 'terbesar ke terkecil'}.`, `Bandingkan dari angka paling kiri. Kalau sama, lanjut ke angka berikutnya.`, `Urutannya: <b>${u.map(n).join(', ')}</b>.`],
      terbalik: `Urutannya terbalik. Yang diminta mulai dari yang ${naik ? 'terkecil' : 'terbesar'}.`, acakan: 'Ada bilangan yang tertukar tempat. Bandingkan lagi dua bilangan yang bersebelahan.' };
  },
  // ---------- Bersusun ----------
  tambahSusun(r, { digit: k = 2 } = {}) {
    let a, b, x, y, s; do { a = r.int(10 ** (k - 1), 10 ** k - 1); b = r.int(10 ** (k - 1), 10 ** k - 1); x = digit(a); y = digit(b); s = x.map((v, i) => v + y[i]); } while (s[0] < 10 || a + b >= 10 ** (k + (k > 2 ? 0 : 1)));
    const cat = {}, langkah = []; let simpan = 0, tanpa = 0, sambung = '';
    for (let i = 0; i < k; i++) {
      const j = x[i] + y[i] + simpan, tulis = j % 10, baru = Math.floor(j / 10), akhir = i === k - 1;
      langkah.push(`${KOLOM[i][0].toUpperCase() + KOLOM[i].slice(1)}: ${x[i]} + ${y[i]}${simpan ? ` + ${simpan}` : ''} = ${j}. ${akhir || !baru ? `Tulis ${akhir ? j : tulis}.` : `Tulis ${tulis}, simpan ${baru}.`}`);
      if (baru && !akhir) cat[i + 1] = baru;
      simpan = baru; tanpa += (akhir ? x[i] + y[i] : (x[i] + y[i]) % 10) * 10 ** i; sambung = (x[i] + y[i]) + sambung;
    }
    langkah.push(`Hasilnya <b>${n(a + b)}</b>.`);
    return pg(r, { topik: 'Penjumlahan bersusun', tanya: `Berapa hasil ${n(a)} + ${n(b)}?`, gambar: susun({ bilangan: [a, b], op: '+', kosong: String(a + b).length }), bahas: susun({ bilangan: [a, b], op: '+', hasil: a + b, catatan: cat }), benar: a + b, nyata: (t) => `${n(a)} + ${n(b)} = ${t}`, d: { a, b }, langkah,
      salah: [{ nilai: tanpa, belok: 1, jelas: 'Angka yang disimpan tertinggal. Setelah menyimpan, tambahkan di tempat berikutnya.' }, { nilai: Number(sambung) < 1e6 ? Number(sambung) : null, belok: 0, jelas: `Kamu menulis ${s[0]} utuh di tempat satuan. Satu tempat hanya muat satu angka, sisanya disimpan.` }, { nilai: a + b - 1, belok: 0, jelas: 'Hitungan satuannya meleset satu.' }, { nilai: a + b + 10, belok: 1, jelas: 'Simpanannya ditambahkan dua kali.' }] });
  },
  kurangSusun(r, { digit: k = 2, tetap = null } = {}) {
    let a, b, x, y; if (tetap) { [a, b] = tetap; x = digit(a); y = digit(b); } else do { a = r.int(2 * 10 ** (k - 1), 10 ** k - 1); b = r.int(10 ** (k - 1), a - 10 ** (k - 2) * 5); x = digit(a); y = digit(b); } while (y.length < k || x[0] >= y[0] || x[k - 1] <= y[k - 1] + (k > 2 ? 0 : 1) || a - b < 6);
    const cat = {}, coret = [], langkah = []; const w = [...x]; let balik = 0, lupa = 0, pertamaPinjam = -1;
    for (let i = 0; i < k; i++) {
      const T = KOLOM[i][0].toUpperCase() + KOLOM[i].slice(1); let kata = '';
      if (w[i] < y[i]) {
        let j = i + 1; while (w[j] === 0) j++;
        if (pertamaPinjam < 0) pertamaPinjam = i;
        kata = `${w[i]} kurang dari ${y[i]}, pinjam 1 dari ${KOLOM[j]}. `;
        w[j]--; cat[j] = w[j]; if (!coret.includes(j)) coret.push(j);
        for (let t = j - 1; t > i; t--) { w[t] = 9; cat[t] = 9; if (!coret.includes(t)) coret.push(t); }
        w[i] += 10; cat[i] = w[i]; if (!coret.includes(i)) coret.push(i);
      } else if (cat[i] != null) kata = `Tadi dipinjam, jadi tinggal ${w[i]}. `;
      langkah.push(`${T}: ${kata}${w[i]} − ${y[i]} = ${w[i] - y[i]}.`);
      balik += Math.abs(x[i] - y[i]) * 10 ** i; lupa += (x[i] < y[i] ? x[i] + 10 - y[i] : x[i] - y[i]) * 10 ** i;
    }
    langkah.push(`Hasilnya <b>${n(a - b)}</b>.`);
    return pg(r, { topik: 'Pengurangan bersusun', tanya: `Berapa hasil ${n(a)} − ${n(b)}?`, gambar: susun({ bilangan: [a, b], op: '−' }), bahas: susun({ bilangan: [a, b], op: '−', hasil: a - b, catatan: cat, coret }), benar: a - b, nyata: (t) => `${n(a)} − ${n(b)} = ${t}`, d: { a, b }, langkah,
      salah: [{ nilai: balik, belok: 0, jelas: `Di tempat satuan kamu menghitung ${y[0]} − ${x[0]}. Yang atas dikurangi yang bawah, tidak boleh dibalik. Kalau kurang, pinjam dulu.` }, { nilai: lupa, belok: 1, jelas: 'Sudah meminjam, tetapi angka yang dipinjami lupa dikurangi 1.' }, { nilai: a + b, belok: 0, jelas: 'Itu hasil penjumlahan. Tandanya −, jadi dikurangi.' }, { nilai: a - b - 10, belok: 1, jelas: 'Pinjamannya dikurangkan dua kali.' }] });
  },
  kaliDasar(r, { min = 2, maks = 10 } = {}) {
    const a = r.int(min, maks), b = r.int(2, 10), h = a * b;
    return pg(r, { topik: 'Perkalian dasar', tanya: `${a} × ${b} = …`, benar: h, nyata: (x) => `${a} × ${b} = ${x}`, d: { a, b },
      langkah: [`${a} × ${b} artinya ada ${a} kelompok, isinya ${b} semua.`, `Jumlahkan berulang: ${Array(a).fill(b).join(' + ')}.`, `Jadi ${a} × ${b} = <b>${h}</b>.`],
      salah: [{ nilai: a + b, belok: 0, jelas: `Itu ${a} + ${b}. Tanda × artinya penjumlahan berulang.` }, { nilai: h - b, belok: 1, jelas: `Baru ${a - 1} kelompok yang dihitung. Kurang satu kelompok lagi.` }, { nilai: h + b, belok: 1, jelas: `Kelebihan satu kelompok. Cukup ${a} kali.` }] });
  },
  bagiDasar(r, { maks = 10 } = {}) {
    const b = r.int(2, maks), h = r.int(2, 10), a = b * h;
    return pg(r, { topik: 'Pembagian dasar', tanya: `${a} ÷ ${b} = …`, benar: h, nyata: (x) => `${a} ÷ ${b} = ${x}`, d: { a, b },
      langkah: [`Cari: ${b} dikali berapa hasilnya ${a}?`, `${b} × ${h} = ${a}.`, `Jadi ${a} ÷ ${b} = <b>${h}</b>.`],
      salah: [{ nilai: a - b, belok: 0, jelas: `Itu ${a} − ${b}. Pembagian berarti dibagi rata, bukan dikurangi sekali.` }, { nilai: h - 1, belok: 1, jelas: `${b} × ${h - 1} baru ${b * (h - 1)}, belum sampai ${a}.` }, { nilai: h + 1, belok: 1, jelas: `${b} × ${h + 1} = ${b * (h + 1)}, sudah lewat dari ${a}.` }] });
  },
  kaliSusun(r, { digit: k = 2 } = {}) {
    let a, b, x; do { a = r.int(10 ** (k - 1) + 1, 10 ** k - 1); b = r.int(3, 9); x = digit(a); } while (x[0] * b < 10 || x.includes(0));
    const cat = {}, langkah = []; let simpan = 0, tanpa = 0, sambung = '';
    x.forEach((v, i) => { const j = v * b + simpan, baru = Math.floor(j / 10), akhir = i === k - 1; langkah.push(`${KOLOM[i][0].toUpperCase() + KOLOM[i].slice(1)}: ${v} × ${b} = ${v * b}${simpan ? `, tambah simpanan ${simpan} jadi ${j}` : ''}. ${akhir || !baru ? `Tulis ${akhir ? j : j % 10}.` : `Tulis ${j % 10}, simpan ${baru}.`}`); if (baru && !akhir) cat[i + 1] = baru; tanpa += (akhir ? v * b : (v * b) % 10) * 10 ** i; sambung = v * b + sambung; simpan = baru; });
    langkah.push(`Hasilnya <b>${n(a * b)}</b>.`);
    const s0 = Math.floor((x[0] * b) / 10), dulu = k === 2 ? (x[1] + s0) * b * 10 + ((x[0] * b) % 10) : null;
    return pg(r, { topik: 'Perkalian bersusun', tanya: `Berapa hasil ${n(a)} × ${b}?`, gambar: susun({ bilangan: [a, b], op: '×', kosong: String(a * b).length }), bahas: susun({ bilangan: [a, b], op: '×', hasil: a * b, catatan: cat }), benar: a * b, nyata: (t) => `${n(a)} × ${b} = ${t}`, d: { a, b }, langkah,
      salah: [{ nilai: tanpa, belok: 1, jelas: 'Angka simpanan lupa ditambahkan setelah mengalikan tempat berikutnya.' }, { nilai: dulu, belok: 1, jelas: 'Simpanannya ditambahkan sebelum dikali. Kalikan dulu, baru tambah simpanan.' }, { nilai: Number(sambung) < 1e6 ? Number(sambung) : null, belok: 0, jelas: `${x[0]} × ${b} = ${x[0] * b} ditulis utuh. Tulis satuannya saja, puluhannya disimpan.` }, { nilai: a * b + b, belok: 0, jelas: 'Perkalian satuannya kelebihan satu kali.' }] });
  },
  kaliDua(r) {
    const a = r.int(12, 48), b = r.int(12, 39), u = b % 10, t = Math.floor(b / 10);
    if (!u || a % 10 === 0) return mtkSD.kaliDua(r);
    return pg(r, { topik: 'Perkalian dua angka', tanya: `Berapa hasil ${a} × ${b}?`, gambar: susun({ bilangan: [a, b], op: '×', kosong: String(a * b).length }), bahas: susun({ bilangan: [a, b], op: '×', tengah: [a * u, a * t + '0'], hasil: a * b }), benar: a * b, nyata: (x) => `${a} × ${b} = ${x}`, d: { a, b },
      langkah: [`Kalikan satuan dulu: ${a} × ${u} = ${n(a * u)}.`, `Kalikan puluhan: ${a} × ${t}0 = ${n(a * t * 10)}. Karena puluhan, ada 0 di belakang.`, `Jumlahkan: ${n(a * u)} + ${n(a * t * 10)} = <b>${n(a * b)}</b>.`],
      salah: [{ nilai: a * u + a * t, belok: 1, jelas: `Angka ${t} pada ${b} bernilai ${t}0, bukan ${t}. Hasil kalinya harus digeser satu tempat.` }, { nilai: a * u, belok: 1, jelas: `Baru dikalikan dengan ${u}. Puluhannya belum dikalikan.` }, { nilai: Math.floor(a / 10) * t * 100 + (a % 10) * u, belok: 0, jelas: 'Hanya puluhan × puluhan dan satuan × satuan. Kalikan silang juga.' }, { nilai: a * b + 10, belok: 2, jelas: 'Penjumlahan terakhirnya meleset 10.' }] });
  },
  porogapit(r, { nol = 0.4 } = {}) {
    let b, h, a; const mau = r.peluang(nol); do { b = r.int(3, 9); h = r.int(101, 199 + r.int(0, 120)); a = b * h; } while (a > 999 || (mau ? String(h)[1] !== '0' : String(h).includes('0')));
    const s = String(a), q = String(h), langkah = []; let sisa = 0;
    [...s].forEach((c, i) => { const v = sisa * 10 + Number(c), k = Math.floor(v / b); langkah.push(`${i ? `Turunkan ${c} jadi ${v}. ` : ''}${v} ÷ ${b} = ${k}${v < b ? ` (${v} kurang dari ${b}, tulis 0)` : ''}, sisa ${v - k * b}.`); sisa = v - k * b; });
    langkah.push(`Hasilnya <b>${h}</b>. Cek: ${h} × ${b} = ${n(a)}.`);
    return pg(r, { topik: 'Pembagian bersusun', tanya: `Berapa hasil ${n(a)} ÷ ${b}?`, gambar: `<span class="poro" role="img" aria-label="${a} dibagi ${b}"><span>${b}</span><b>${a}</b></span>`, benar: h, nyata: (x) => `${n(a)} ÷ ${b} = ${x}`, d: { a, b }, langkah,
      salah: [{ nilai: q.includes('0') ? Number(q.replace('0', '')) : h - 10, belok: 1, jelas: q.includes('0') ? 'Angka 0 di tengah hilang. Kalau belum bisa dibagi, tulis 0 dulu sebelum menurunkan angka berikutnya.' : 'Hasil bagi puluhannya kurang 1. Cek lagi berapa kali muat.' }, { nilai: Number(q + '0'), belok: 3, jelas: 'Kelebihan satu tempat. Banyak angka hasil bagi mengikuti banyak angka yang diturunkan.' }, { nilai: h + 1, belok: 2, jelas: `${h + 1} × ${b} = ${n((h + 1) * b)}, sudah lewat dari ${n(a)}.` }, { nilai: h + 10, belok: 1, jelas: 'Hasil bagi puluhannya kelebihan 1.' }] });
  },
  bagiSisa(r) {
    const b = r.int(3, 9), h = r.int(4, 12), s = r.int(1, b - 1), a = b * h + s, g = r.pilih(['permen', 'kelereng', 'buku', 'kue']);
    return pg(r, { topik: 'Pembagian bersisa', tanya: `${a} ${g} dibagi rata kepada ${b} anak. Berapa ${g} yang <b>tersisa</b>?`, benar: s, d: { a, b },
      langkah: [`Cari hasil kali ${b} yang paling dekat, tetapi tidak lewat dari ${a}: ${b} × ${h} = ${b * h}.`, `Tiap anak mendapat ${h}.`, `Sisanya ${a} − ${b * h} = <b>${s}</b>.`],
      salah: [{ nilai: h, belok: 2, jelas: `${h} adalah bagian tiap anak. Yang ditanyakan sisanya.` }, { nilai: b - s !== s ? b - s : s + b, belok: 0, jelas: 'Kamu menghitung kekurangannya, bukan sisanya.' }, { nilai: s + b, belok: 0, jelas: `Sisa harus kurang dari ${b}. Ini masih bisa dibagi sekali lagi.` }] });
  },
  // ---------- Pecahan ----------
  pecahanGambar(r) {
    const b = r.pilih([3, 4, 5, 6, 8]), a = r.int(1, b - 1), f = ([x, y]) => pec(x, y);
    return pg(r, { topik: 'Mengenal pecahan', tanya: 'Berapa bagian yang diwarnai?', gambar: gbrPecahan(a, b, r.peluang(0.5) ? 'kue' : 'batang'), benar: [a, b], fmt: f, d: { a, b },
      langkah: [`Hitung semua bagian: ada ${b}. Ini penyebut, ditulis di bawah.`, `Hitung yang diwarnai: ada ${a}. Ini pembilang, ditulis di atas.`, `Jadi pecahannya ${pec(a, b)}.`],
      salah: [{ nilai: b - a === a ? [a + 1, b] : [a, b - a], belok: 0, jelas: b - a === a ? 'Hitungan bagian yang diwarnai kelebihan satu.' : `Kamu membandingkan yang diwarnai dengan yang tidak. Bagian bawah adalah semua bagian: ${b}.` }, { nilai: a === b - a ? [a, b + 1] : [b - a, b], belok: 1, jelas: a === b - a ? 'Semua bagian dihitung kelebihan satu.' : 'Itu bagian yang tidak diwarnai.' }, { nilai: [b, a], belok: 2, jelas: 'Pembilang dan penyebutnya terbalik.' }] });
  },
  pecahanSenilai(r) {
    let a, b; do { b = r.int(2, 7); a = r.int(1, b - 1); } while (fpb(a, b) !== 1); const k = r.int(2, 6);
    return pg(r, { topik: 'Pecahan senilai', tanya: `${pec(a, b)} = <span class="pec" data-baca="berapa per ${b * k}"><span>…</span><span>${b * k}</span></span>. Berapa angka yang kosong?`, benar: a * k, d: { a, b, k },
      langkah: [`Penyebutnya dari ${b} menjadi ${b * k}, berarti dikali ${k}.`, `Pembilang juga harus dikali ${k}: ${a} × ${k} = ${a * k}.`, `Jadi ${pec(a, b)} = ${pec(a * k, b * k)}, angka yang kosong <b>${a * k}</b>.`],
      salah: [{ nilai: a, belok: 1, jelas: `Penyebutnya sudah dikali ${k}, pembilangnya belum.` }, { nilai: a + (b * k - b), belok: 0, jelas: `Kamu menambah ${b * k - b} di atas dan di bawah. Pecahan senilai didapat dengan mengalikan, bukan menambah.` }, { nilai: a * k + k, belok: 1, jelas: 'Pengalinya kelebihan satu kali.' }] });
  },
  pecahanBanding(r, { beda = false } = {}) {
    const f = (x) => (typeof x === 'string' ? x : pec(...x)); let p, q;
    if (!beda) { const b1 = r.int(2, 6), b2 = b1 + r.int(1, 4), a = r.int(1, Math.min(3, b1 - 1)); p = [a, b1]; q = [a, b2]; } else do { p = [r.int(1, 5), r.int(3, 8)]; q = [r.int(1, 5), r.int(3, 8)]; } while (p[0] >= p[1] || q[0] >= q[1] || p[1] === q[1] || p[0] === q[0] || p[0] * q[1] <= q[0] * p[1]);
    const m = kpk(p[1], q[1]);
    return pg(r, { topik: 'Membandingkan pecahan', tanya: `Mana yang <b>lebih besar</b>: ${r.peluang(0.5) ? `${f(p)} atau ${f(q)}` : `${f(q)} atau ${f(p)}`}?`, benar: p, fmt: f, pas: true, d: { p, q }, bahas: `<span class="dua-pec">${gbrPecahan(p[0], p[1], 'batang')}${gbrPecahan(q[0], q[1], 'batang')}</span>`,
      langkah: beda ? [`Samakan penyebutnya. KPK dari ${p[1]} dan ${q[1]} adalah ${m}.`, `${f(p)} = ${pec(p[0] * m / p[1], m)} dan ${f(q)} = ${pec(q[0] * m / q[1], m)}.`, `${p[0] * m / p[1]} lebih dari ${q[0] * m / q[1]}, jadi yang lebih besar ${f(p)}.`] : ['Pembilangnya sama, jadi lihat besar tiap potongannya.', `Dibagi ${p[1]} potongannya lebih besar daripada dibagi ${q[1]}.`, `Jadi yang lebih besar ${f(p)}.`],
      salah: [{ nilai: q, belok: beda ? 0 : 1, jelas: beda ? 'Jangan langsung membandingkan angkanya. Samakan dulu penyebutnya.' : `${q[1]} memang lebih besar dari ${p[1]}, tetapi makin banyak pembagi, makin kecil potongannya.` }, { nilai: 'sama besar', belok: 2, jelas: 'Lihat gambar batangnya: panjang warnanya berbeda.' }] }, 3);
  },
  pecahanTambahSama(r, { kurang = false } = {}) {
    const b = r.int(5, 12); let a, c; do { a = r.int(1, b - 2); c = r.int(1, b - 1); } while (kurang ? a <= c : a + c >= b || a === c); if (kurang && a <= c) [a, c] = [c + 1, a];
    const h = kurang ? a - c : a + c, o = kurang ? '−' : '+', f = ([x, y]) => pec(x, y);
    return pg(r, { topik: kurang ? 'Pengurangan pecahan' : 'Penjumlahan pecahan', tanya: `${pec(a, b)} ${o} ${pec(c, b)} = …`, benar: [h, b], fmt: f, nyata: (t) => `${pec(a, b)} ${o} ${pec(c, b)} = ${t}`, d: { a, b, c, o },
      langkah: [`Penyebutnya sudah sama, yaitu ${b}. Penyebut tetap.`, `${kurang ? 'Kurangkan' : 'Jumlahkan'} pembilangnya: ${a} ${o} ${c} = ${h}.`, `Hasilnya ${pec(h, b)}.`],
      salah: [{ nilai: kurang ? [h, 1] : [h, 2 * b], belok: 0, jelas: kurang ? 'Penyebutnya ikut dikurangi. Besar potongannya tidak berubah.' : 'Penyebutnya ikut dijumlah. Besar potongannya tetap sama, jadi penyebut tidak berubah.' }, { nilai: kurang ? [a + c, b] : [Math.abs(a - c), b], belok: 1, jelas: `Tandanya ${o}, periksa lagi operasinya.` }, { nilai: [h + 1, b], belok: 1, jelas: 'Hitungan pembilangnya meleset satu.' }] });
  },
  pecahanTambahBeda(r) {
    let a, b, c, d2; do { b = r.int(2, 6); d2 = r.int(2, 8); a = r.int(1, b - 1); c = r.int(1, d2 - 1); } while (b === d2 || fpb(a, b) > 1 || fpb(c, d2) > 1 || a / b + c / d2 >= 1.4 || kpk(b, d2) > 30);
    const m = kpk(b, d2), x = a * m / b, y = c * m / d2, h = sederhana(x + y, m), f = ([p, q]) => pec(p, q);
    return pg(r, { topik: 'Penjumlahan pecahan beda penyebut', tanya: `${pec(a, b)} + ${pec(c, d2)} = …`, benar: h, fmt: f, nyata: (t) => `${pec(a, b)} + ${pec(c, d2)} = ${t}`, d: { a, b, c, d2 },
      langkah: [`Samakan penyebutnya. KPK dari ${b} dan ${d2} adalah ${m}.`, `${pec(a, b)} = ${pec(x, m)} dan ${pec(c, d2)} = ${pec(y, m)}.`, `Jumlahkan pembilang: ${x} + ${y} = ${x + y}, jadi ${pec(x + y, m)}${h[1] !== m ? ` = ${pec(...h)}` : ''}.`],
      salah: [{ nilai: [a + c, b + d2], belok: 0, jelas: 'Atas ditambah atas, bawah ditambah bawah. Potongannya beda besar, jadi penyebut harus disamakan dulu.' }, { nilai: [a + c, m], belok: 1, jelas: 'Penyebutnya sudah disamakan, tetapi pembilangnya belum ikut dikalikan.' }, { nilai: [x + y + 1, m], belok: 2, jelas: 'Penjumlahan pembilangnya meleset satu.' }, { nilai: [x + y, m * 2], belok: 2, jelas: 'Setelah disamakan, penyebut tidak dijumlahkan lagi.' }] });
  },
  pecahanKali(r) {
    let a, b, c, e; do { b = r.int(2, 7); e = r.int(2, 7); a = r.int(1, b - 1); c = r.int(1, e - 1); } while (fpb(a, b) > 1 || fpb(c, e) > 1 || (a === 1 && c === 1 && r.peluang(0.7)));
    const h = sederhana(a * c, b * e), f = ([p, q]) => pec(p, q);
    return pg(r, { topik: 'Perkalian pecahan', tanya: `${pec(a, b)} × ${pec(c, e)} = …`, benar: h, fmt: f, nyata: (t) => `${pec(a, b)} × ${pec(c, e)} = ${t}`, d: { a, b, c, e },
      langkah: [`Pembilang × pembilang: ${a} × ${c} = ${a * c}.`, `Penyebut × penyebut: ${b} × ${e} = ${b * e}.`, `Hasilnya ${pec(a * c, b * e)}${h[1] !== b * e ? `, disederhanakan jadi ${pec(...h)}` : ''}.`],
      salah: [{ nilai: sederhana(a * e, b * c), belok: 0, jelas: 'Kamu mengalikan silang. Itu cara untuk pembagian.' }, { nilai: [a * c, b + e], belok: 1, jelas: 'Penyebutnya dijumlah. Harusnya dikali.' }, { nilai: [a + c, b * e], belok: 0, jelas: 'Pembilangnya dijumlah. Harusnya dikali.' }, { nilai: sederhana(a * c + 1, b * e), belok: 0, jelas: 'Perkalian pembilangnya meleset.' }] });
  },
  pecahanBagi(r) {
    let a, b, c, e; do { b = r.int(2, 7); e = r.int(2, 7); a = r.int(1, b - 1); c = r.int(1, e - 1); } while (fpb(a, b) > 1 || fpb(c, e) > 1 || a * e === b * c || a * c * a * c === b * e * b * e);
    const h = sederhana(a * e, b * c), f = ([p, q]) => pec(p, q);
    return pg(r, { topik: 'Pembagian pecahan', tanya: `${pec(a, b)} ÷ ${pec(c, e)} = …`, benar: h, fmt: f, nyata: (t) => `${pec(a, b)} ÷ ${pec(c, e)} = ${t}`, d: { a, b, c, e },
      langkah: [`Ubah ÷ menjadi ×, lalu balik pecahan kedua: ${pec(c, e)} jadi ${pec(e, c)}.`, `Kalikan: ${pec(a, b)} × ${pec(e, c)} = ${pec(a * e, b * c)}.`, `Hasil paling sederhana: ${f(h)}.`],
      salah: [{ nilai: sederhana(a * c, b * e), belok: 0, jelas: 'Pecahan kedua belum dibalik, jadi yang dihitung perkalian biasa.' }, { nilai: sederhana(b * c, a * e), belok: 0, jelas: 'Yang dibalik pecahan pertama. Harusnya pecahan kedua.' }, { nilai: sederhana(a + e, b + c), belok: 1, jelas: 'Setelah dibalik, kalikan. Jangan dijumlah.' }, { nilai: sederhana(a * e + 1, b * c), belok: 1, jelas: 'Perkalian pembilangnya meleset.' }] });
  },
  // ---------- Desimal dan persen ----------
  desimalBanding(r) {
    const u = r.int(0, 3), a = r.int(4, 9), b = r.int(1, a - 1) * 10 + r.int(1, 9), x = u + a / 10, y = u + b / 100;
    return pg(r, { tetapPg: true, topik: 'Membandingkan desimal', tanya: `Mana yang <b>lebih besar</b>: ${r.peluang(0.5) ? `${n(x)} atau ${n(y)}` : `${n(y)} atau ${n(x)}`}?`, benar: x, pas: true, d: { x, y },
      langkah: [`Samakan banyak angka di belakang koma: ${n(x)} = ${n(u)},${a}0.`, `Bandingkan ${u},${a}0 dengan ${n(y)}.`, `${a}0 perseratus lebih dari ${b} perseratus, jadi yang lebih besar <b>${n(x)}</b>.`],
      salah: [{ nilai: y, belok: 0, jelas: `${b} memang lebih dari ${a}, tetapi ${a} di sini berarti ${a} persepuluh, sama dengan ${a}0 perseratus.` }, { nilai: 'sama besar', belok: 2, jelas: `${u},${a}0 dan ${n(y)} berbeda.` }] }, 3);
  },
  desimalTambah(r) {
    const a = r.int(11, 79) / 10, b = (r.int(1, 9) * 100 + r.int(1, 9) * 10 + r.int(1, 9)) / 100, h = Math.round((a + b) * 100) / 100;
    const kanan = (Math.round(a * 10) + Math.round(b * 100)) / 100;
    return pg(r, { topik: 'Penjumlahan desimal', tanya: `${n(a)} + ${n(b)} = …`, benar: h, nyata: (t) => `${n(a)} + ${n(b)} = ${t}`, d: { a, b },
      langkah: ['Susun dengan koma lurus di bawah koma.', `Samakan banyak angkanya: ${n(a)} = ${n(a)}0.`, `${n(a)}0 + ${n(b)} = <b>${n(h)}</b>.`],
      salah: [{ nilai: kanan, belok: 0, jelas: 'Angkanya diratakan ke kanan seperti bilangan bulat. Yang harus lurus adalah komanya.' }, { nilai: Math.round((h + 1) * 100) / 100, belok: 2, jelas: 'Simpanannya ditambahkan dua kali.' }, { nilai: Math.round((h - 0.1) * 100) / 100, belok: 2, jelas: 'Hitungan persepuluhannya kurang satu.' }] });
  },
  persenDari(r) {
    const p = r.pilih([10, 20, 25, 50, 75, 30, 40]), N = r.int(2, 20) * 20, h = p * N / 100;
    return pg(r, { topik: 'Persen dari bilangan', tanya: `${p}% dari ${n(N)} = …`, benar: h, nyata: (t) => `${p}% dari ${n(N)} = ${t}`, d: { p, N },
      langkah: [`${p}% artinya ${pec(p, 100)}${fpb(p, 100) > 1 ? ` = ${pec(...sederhana(p, 100))}` : ''}.`, `Kalikan: ${pec(...sederhana(p, 100))} × ${n(N)}.`, `Hasilnya <b>${n(h)}</b>.`],
      salah: [{ nilai: N - p, belok: 0, jelas: `Kamu menghitung ${n(N)} − ${p}. Persen adalah bagian per seratus, bukan dikurangi.` }, { nilai: p === 10 ? N / 100 : N / 10, belok: 1, jelas: p === 10 ? 'Dibagi 100, padahal 10% sama dengan dibagi 10.' : 'Itu 10% saja. Belum dikalikan sampai persen yang diminta.' }, { nilai: N - h !== h ? N - h : h * 2, belok: 2, jelas: N - h !== h ? 'Itu sisanya, bukan bagian yang ditanyakan.' : 'Itu 100%, yaitu seluruhnya. Yang diminta separuhnya.' }] });
  },
  diskon(r) {
    const p = r.pilih([10, 20, 25, 30, 50]), H = r.int(2, 20) * 10000, pot = p * H / 100, barang = r.pilih(['tas', 'sepatu', 'buku cerita', 'topi', 'jaket']);
    return pg(r, { topik: 'Diskon', tanya: `Harga ${barang} ${rp(H)}, diskon ${p}%. Berapa yang harus <b>dibayar</b>?`, benar: H - pot, fmt: rp, d: { p, H },
      langkah: [`Hitung potongannya: ${p}% × ${rp(H)} = ${rp(pot)}.`, 'Diskon mengurangi harga.', `Yang dibayar ${rp(H)} − ${rp(pot)} = <b>${rp(H - pot)}</b>.`],
      salah: [{ nilai: pot !== H - pot ? pot : H - pot / 2, belok: pot !== H - pot ? 2 : 0, jelas: pot !== H - pot ? 'Itu besar potongannya. Harga harus dikurangi potongan itu.' : 'Potongannya baru separuh.' }, { nilai: H + pot, belok: 1, jelas: 'Potongannya malah ditambahkan. Diskon membuat harga turun.' }, { nilai: H - p * 100, belok: 0, jelas: `${p}% bukan ${rp(p * 100)}. Hitung ${p} per seratus dari harganya.` }] });
  },
  // ---------- Bangun dan ukuran ----------
  kelilingPP(r, { maks = 15 } = {}) {
    const l = r.int(2, maks - 3), p = r.int(l + 1, maks), h = 2 * (p + l);
    return pg(r, { topik: 'Keliling persegi panjang', tanya: 'Berapa <b>keliling</b> persegi panjang ini?', gambar: gbrPersegiPanjang(p, l), benar: h, fmt: (x) => `${n(x)} cm`, d: { p, l },
      langkah: ['Keliling = panjang semua sisi kalau dijalani sekali putar.', `Ada 2 sisi panjang dan 2 sisi lebar: 2 × (${p} + ${l}).`, `2 × ${p + l} = <b>${h} cm</b>.`],
      salah: [{ nilai: p * l !== h ? p * l : null, belok: 0, jelas: `${p} × ${l} itu luasnya. Keliling adalah panjang pinggirnya.` }, { nilai: p + l, belok: 1, jelas: 'Baru dua sisi yang dijumlah. Persegi panjang punya empat sisi.' }, { nilai: 2 * p + l, belok: 1, jelas: 'Ada satu sisi lebar yang terlewat.' }] });
  },
  luasPP(r, { maks = 15 } = {}) {
    const l = r.int(3, maks - 3), p = r.int(l + 1, maks), h = p * l;
    return pg(r, { topik: 'Luas persegi panjang', tanya: 'Berapa <b>luas</b> persegi panjang ini?', gambar: gbrPersegiPanjang(p, l), benar: h, fmt: (x) => `${n(x)} cm²`, d: { p, l },
      langkah: ['Luas = banyaknya petak satuan yang menutup bangun.', `Ada ${l} baris, tiap baris berisi ${p} petak.`, `${p} × ${l} = <b>${h} cm²</b>.`],
      salah: [{ nilai: 2 * (p + l) !== h ? 2 * (p + l) : null, belok: 0, jelas: 'Itu kelilingnya. Luas menghitung isi di dalam bangun.' }, { nilai: p + l, belok: 1, jelas: 'Panjang dan lebarnya dijumlah. Untuk luas, keduanya dikalikan.' }, { nilai: h - p, belok: 1, jelas: 'Ada satu baris petak yang belum dihitung.' }] });
  },
  luasSegitiga(r) {
    // Sisi miring hanya ditulis kalau ukurannya bulat, supaya gambarnya bisa dibuktikan dengan Pythagoras.
    const tiga = r.pilih([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [9, 12, 15], [12, 9, 15], [12, 5, 13], [12, 16, 20], [16, 12, 20], [15, 8, 17]]), q = r.int(3, 11);
    const [e, t, s] = r.peluang(0.6) ? tiga : [q, r.int(2, Math.max(3, Math.floor(q * 1.3))), null], a = 2 * e, h = e * t;
    return pg(r, { topik: 'Luas segitiga', tanya: 'Berapa <b>luas</b> segitiga ini?', gambar: gbrSegitiga(a, t, s), benar: h, fmt: (x) => `${n(x)} cm²`, d: { a, t },
      langkah: [`Cari alas dan tingginya: alas ${a} cm, tinggi ${t} cm. Tinggi selalu tegak lurus dengan alas.`, `Luas segitiga = setengah dari alas × tinggi: ½ × ${a} × ${t}.`, `½ × ${a * t} = <b>${h} cm²</b>.`],
      salah: [{ nilai: a * t, belok: 1, jelas: 'Belum dibagi 2. Segitiga adalah setengah dari persegi panjang.' }, s ? { nilai: e * s, belok: 0, jelas: `${s} cm itu sisi miring, bukan tinggi.` } : { nilai: h / 2, belok: 2, jelas: 'Hasilnya dibagi 2 dua kali. Cukup sekali saja.' }, { nilai: a + t, belok: 1, jelas: 'Alas dan tingginya dijumlah. Harusnya dikalikan, lalu dibagi 2.' }] });
  },
  volumeBalok(r) {
    const p = r.int(4, 12), l = r.int(2, 8), t = r.int(2, 9);
    return pg(r, { topik: 'Volume balok', tanya: 'Berapa <b>volume</b> balok ini?', gambar: gbrBalok(p, l, t), benar: p * l * t, fmt: (x) => `${n(x)} cm³`, d: { p, l, t },
      langkah: [`Hitung satu lapis alasnya: ${p} × ${l} = ${p * l}.`, `Lapisannya ada ${t}.`, `${p * l} × ${t} = <b>${n(p * l * t)} cm³</b>.`],
      salah: [{ nilai: p * l, belok: 1, jelas: 'Itu baru luas alasnya, satu lapis. Kalikan dengan tinggi.' }, { nilai: p + l + t, belok: 0, jelas: 'Ketiga ukurannya dijumlah. Volume dihitung dengan mengalikan.' }, { nilai: 2 * (p * l + p * t + l * t), belok: 0, jelas: 'Itu luas permukaannya, yaitu kertas pembungkusnya. Volume adalah isinya.' }, { nilai: p * l * t + p * l, belok: 1, jelas: 'Kelebihan satu lapis.' }] });
  },
  ubahSatuan(r, { jenis = 'panjang' } = {}) {
    const T = { panjang: [['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10]], berat: [['kg', 'g', 1000], ['ton', 'kg', 1000], ['kg', 'ons', 10]], waktu: [['jam', 'menit', 60], ['menit', 'detik', 60], ['hari', 'jam', 24], ['minggu', 'hari', 7]] };
    const [b, k, f] = r.pilih(T[jenis]), a = r.int(2, 9), naik = r.peluang(0.35), h = naik ? a : a * f, awal = naik ? a * f : a, [dari, ke] = naik ? [k, b] : [b, k];
    return pg(r, { topik: `Satuan ${jenis}`, tanya: `${n(awal)} ${dari} = … ${ke}`, benar: h, nyata: (t) => `${n(awal)} ${dari} = ${t} ${ke}`, d: { awal, f, naik },
      langkah: [`Ingat: 1 ${b} = ${n(f)} ${k}.`, naik ? `Dari satuan kecil ke besar, dibagi: ${n(awal)} ÷ ${n(f)}.` : `Dari satuan besar ke kecil, dikali: ${a} × ${n(f)}.`, `Hasilnya <b>${n(h)} ${ke}</b>.`],
      salah: [{ nilai: naik ? awal * f : a * f / 10 === Math.round(a * f / 10) ? a * f / 10 : a + f, belok: naik ? 1 : 0, jelas: naik ? 'Arahnya terbalik. Ke satuan yang lebih besar, bilangannya jadi lebih kecil.' : `1 ${b} = ${n(f)} ${k}. Periksa lagi banyak nolnya atau pengalinya.` }, { nilai: naik ? a * 10 : a * f * 10, belok: 0, jelas: `Pengalinya keliru. 1 ${b} = ${n(f)} ${k}.` }, { nilai: naik ? a + 1 : jenis === 'waktu' ? a * 100 : a * f + a, belok: jenis === 'waktu' && !naik ? 0 : 1, jelas: jenis === 'waktu' && !naik ? `Waktu tidak memakai kelipatan 100. 1 ${b} = ${f} ${k}.` : 'Hitungannya meleset. Ulangi langkah kedua.' }] });
  },
  bacaJam(r, { menit = [0, 30] } = {}) {
    const j = r.int(1, 12), m = r.pilih(menit), lanjut = j % 12 + 1, tukarJ = m / 5 || 12, tukarM = (j % 12) * 5;
    const cara = m ? `Jarum panjang di angka ${m / 5}: ${m / 5} × 5 = ${m} menit.` : 'Jarum panjang di angka 12, berarti tepat 0 menit.';
    return pg(r, { topik: 'Membaca jam', tanya: 'Pukul berapa?', gambar: gbrJam(j, m), benar: jamT(j, m), pas: true, d: { j, m },
      langkah: [`Lihat jarum pendek dulu: ${m ? `sudah lewat angka ${j}, belum sampai ${lanjut}` : `tepat di angka ${j}`}.`, cara, `Jadi pukul <b>${jamT(j, m)}</b>.`],
      salah: [{ nilai: jamT(tukarJ, tukarM), belok: 0, jelas: 'Jarum pendek dan panjangnya tertukar. Jarum pendek menunjukkan jam.' }, { nilai: jamT(lanjut, m), belok: 0, jelas: m ? `Jarum pendek belum sampai angka ${lanjut}, jadi masih jam ${j}.` : `Jarum pendek menunjuk angka ${j}.` }, { nilai: m ? jamT(j, m / 5) : jamT(j, 30), belok: 1, jelas: m ? `Angka ${m / 5} pada jarum panjang berarti ${m} menit, bukan ${m / 5} menit.` : 'Kalau jarum panjang di angka 12, menitnya 0.' }, { nilai: jamT(j === 1 ? 12 : j - 1, m), belok: 0, jelas: 'Jamnya kurang satu.' }] });
  },
  lamaWaktu(r) {
    const j = r.int(6, 14), m = r.pilih([15, 20, 30, 40, 45, 50]), L = r.pilih([35, 40, 45, 50, 55, 70, 80, 90]), t = j * 60 + m + L, j2 = Math.floor(t / 60), m2 = t % 60;
    if (m + L < 60) return mtkSD.lamaWaktu(r);
    const salah100 = m2 - m < 0 ? (j2 - j) * 100 + m2 - m : (j2 - j) * 100 + m2 - m;
    return pg(r, { topik: 'Lama waktu', tanya: `${r.pilih(NAMA)} belajar dari pukul ${jamT(j, m)} sampai ${jamT(j2, m2)}. Berapa menit lamanya?`, benar: L, fmt: (x) => `${x} menit`, d: { t0: j * 60 + m, t1: t },
      langkah: [`Dari ${jamT(j, m)} ke ${jamT(j + 1, 0)}: ${60 - m} menit.`, `Dari ${jamT(j + 1, 0)} ke ${jamT(j2, m2)}: ${t - (j + 1) * 60} menit.`, `Jumlahkan: ${60 - m} + ${t - (j + 1) * 60} = <b>${L} menit</b>.`],
      salah: [{ nilai: salah100, belok: 0, jelas: 'Dihitung seperti bilangan biasa, seolah 1 jam = 100 menit. Padahal 1 jam = 60 menit.' }, { nilai: Math.abs(m2 - m) || null, belok: 0, jelas: 'Hanya menitnya yang dikurangkan. Jamnya juga berubah.' }, { nilai: L + 60, belok: 1, jelas: 'Kelebihan satu jam.' }, { nilai: L - 10, belok: 2, jelas: 'Penjumlahan menitnya kurang 10.' }] });
  },
  uang(r, { maks = 20 } = {}) {
    const h1 = r.int(2, maks / 2) * 500, h2 = r.int(2, maks / 2) * 500, T = h1 + h2, B = [5000, 10000, 20000, 50000, 100000].find((x) => x > T), k = B - T, nm = r.pilih(NAMA);
    return pg(r, { topik: 'Uang dan kembalian', tanya: `${nm} membeli pensil ${rp(h1)} dan buku ${rp(h2)}. ${nm} membayar ${rp(B)}. Berapa <b>kembaliannya</b>?`, benar: k, fmt: rp, d: { h1, h2, B },
      langkah: [`Jumlahkan belanjanya: ${rp(h1)} + ${rp(h2)} = ${rp(T)}.`, 'Kembalian = uang yang dibayar − belanja.', `${rp(B)} − ${rp(T)} = <b>${rp(k)}</b>.`],
      salah: [{ nilai: T, belok: 1, jelas: 'Itu jumlah belanjanya, bukan kembaliannya.' }, { nilai: B - h2, belok: 0, jelas: 'Baru dikurangi harga buku. Harga pensilnya belum.' }, { nilai: B - h1, belok: 0, jelas: 'Baru dikurangi harga pensil. Harga bukunya belum.' }, { nilai: k + 1000, belok: 2, jelas: 'Pengurangannya meleset seribu.' }] });
  },
  // ---------- Bilangan lanjutan ----------
  cariFpb(r) {
    let a, b, f; do { f = r.int(2, 12); a = f * r.int(2, 7); b = f * r.int(2, 7); } while (a === b || fpb(a, b) !== f || a % b === 0 || b % a === 0 || a > 72 || b > 72);
    const faktor = (x) => Array.from({ length: x }, (_, i) => i + 1).filter((i) => x % i === 0), s = faktor(a).filter((x) => b % x === 0);
    return pg(r, { topik: 'FPB', tanya: `FPB dari ${a} dan ${b} adalah …`, benar: f, d: { a, b },
      langkah: [`Faktor ${a}: ${faktor(a).join(', ')}.`, `Faktor ${b}: ${faktor(b).join(', ')}.`, `Faktor yang sama: ${s.join(', ')}. Yang paling besar <b>${f}</b>.`],
      salah: [{ nilai: kpk(a, b), belok: 2, jelas: `${kpk(a, b)} itu KPK-nya. FPB adalah faktor, jadi tidak mungkin lebih besar dari ${Math.min(a, b)}.` }, { nilai: s[s.length - 2] === 1 ? (a % 2 || b % 2 ? 1 : 2) : s[s.length - 2], belok: 2, jelas: 'Itu memang faktor persekutuan, tetapi belum yang terbesar.' }, { nilai: Math.min(a, b), belok: 1, jelas: `${Math.min(a, b)} tidak habis membagi ${Math.max(a, b)}.` }, { nilai: Math.abs(a - b) !== f ? Math.abs(a - b) : f * 2, belok: 0, jelas: 'Itu bukan faktor persekutuan. Tuliskan dulu faktor keduanya.' }] });
  },
  cariKpk(r) {
    let a, b; do { a = r.int(3, 15); b = r.int(3, 15); } while (a === b || a % b === 0 || b % a === 0 || kpk(a, b) > 90 || fpb(a, b) === 1 && r.peluang(0.6));
    const k = kpk(a, b), kel = (x) => Array.from({ length: k / x }, (_, i) => (i + 1) * x);
    return pg(r, { topik: 'KPK', tanya: `KPK dari ${a} dan ${b} adalah …`, benar: k, d: { a, b },
      langkah: [`Kelipatan ${a}: ${kel(a).join(', ')}, …`, `Kelipatan ${b}: ${kel(b).join(', ')}, …`, `Kelipatan sama yang paling kecil: <b>${k}</b>.`],
      salah: [{ nilai: a * b !== k ? a * b : null, belok: 2, jelas: `${a * b} memang kelipatan keduanya, tetapi ada yang lebih kecil.` }, { nilai: fpb(a, b), belok: 0, jelas: 'Itu FPB-nya. KPK adalah kelipatan, jadi tidak mungkin lebih kecil dari kedua bilangan.' }, { nilai: a + b, belok: 0, jelas: 'Kedua bilangannya dijumlah. Tuliskan kelipatannya satu per satu.' }, { nilai: k * 2, belok: 2, jelas: 'Itu kelipatan persekutuan, tetapi bukan yang terkecil.' }] });
  },
  operasiCampur(r) {
    const a = r.int(4, 30), b = r.int(2, 9), c = r.int(2, 9), bentuk = r.int(0, 2);
    if (bentuk === 2) { const s = r.int(2, 9), x = r.int(3, 15), y = r.int(2, 12); return pg(r, { topik: 'Operasi hitung campuran', tanya: `${s} × (${x} + ${y}) = …`, benar: s * (x + y), nyata: (t) => `${s} × (${x} + ${y}) = ${t}`, d: { e: `${s}*(${x}+${y})` }, langkah: [`Kerjakan yang di dalam kurung dulu: ${x} + ${y} = ${x + y}.`, `Baru kalikan: ${s} × ${x + y}.`, `Hasilnya <b>${s * (x + y)}</b>.`], salah: [{ nilai: s * x + y, belok: 0, jelas: `Kurungnya terlewat. ${s} harus mengalikan seluruh isi kurung.` }, { nilai: s + x + y, belok: 1, jelas: 'Semuanya dijumlah, padahal ada tanda ×.' }] }); }
    const m = bentuk === 1, A = m ? b * c + a : a, h = m ? A - b * c : a + b * c, o = m ? '−' : '+';
    return pg(r, { topik: 'Operasi hitung campuran', tanya: `${A} ${o} ${b} × ${c} = …`, benar: h, nyata: (t) => `${A} ${o} ${b} × ${c} = ${t}`, d: { e: `${A}${m ? '-' : '+'}${b}*${c}` },
      langkah: [`Perkalian dikerjakan lebih dulu: ${b} × ${c} = ${b * c}.`, `Baru ${m ? 'kurangi' : 'tambah'}: ${A} ${o} ${b * c}.`, `Hasilnya <b>${h}</b>.`],
      salah: [{ nilai: (m ? A - b : A + b) * c, belok: 0, jelas: 'Dikerjakan dari kiri ke kanan. Perkalian dan pembagian harus didahulukan.' }, { nilai: m ? A - b - c : A + b + c, belok: 0, jelas: 'Tanda × dikerjakan seperti penjumlahan atau pengurangan biasa.' }, { nilai: h + b, belok: 0, jelas: `${b} × ${c} = ${b * c}. Cek lagi perkaliannya.` }] });
  },
  bacaDiagram(r) {
    const jenis = r.pilih([['Buku yang dipinjam', ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']], ['Buah kesukaan siswa', ['Mangga', 'Jeruk', 'Pisang', 'Apel']], ['Cara pergi ke sekolah', ['Jalan', 'Sepeda', 'Motor', 'Angkot']]]);
    const v = r.ambil([4, 6, 8, 10, 12, 14, 16, 18], jenis[1].length), [i, j] = r.ambil(v.map((_, k) => k), 2), [b, k] = v[i] > v[j] ? [i, j] : [j, i], mode = r.int(0, 1);
    const tot = v.reduce((x, y) => x + y, 0);
    return pg(r, mode ? { topik: 'Membaca diagram batang', tanya: `Berapa <b>selisih</b> ${jenis[1][b]} dan ${jenis[1][k]}?`, gambar: gbrBatang(jenis[0], jenis[1], v), benar: v[b] - v[k], d: { h: v[b] - v[k] }, langkah: [`Baca tinggi batang ${jenis[1][b]}: ${v[b]}.`, `Baca tinggi batang ${jenis[1][k]}: ${v[k]}.`, `Selisih = ${v[b]} − ${v[k]} = <b>${v[b] - v[k]}</b>.`], salah: [{ nilai: v[b] + v[k], belok: 2, jelas: 'Itu jumlahnya. Selisih berarti dikurangkan.' }, { nilai: v[b], belok: 2, jelas: `Itu tinggi batang ${jenis[1][b]} saja.` }, { nilai: (v[b] - v[k]) / 2, belok: 0, jelas: 'Satu garis pada diagram bernilai 2, bukan 1.' }] }
      : { topik: 'Membaca diagram batang', tanya: 'Berapa <b>jumlah semuanya</b>?', gambar: gbrBatang(jenis[0], jenis[1], v), benar: tot, d: { h: tot }, langkah: [`Baca tiap batang: ${v.join(', ')}.`, `Jumlahkan: ${v.join(' + ')}.`, `Hasilnya <b>${tot}</b>.`], salah: [{ nilai: Math.max(...v), belok: 1, jelas: 'Itu hanya batang yang tertinggi.' }, { nilai: tot / 2, belok: 0, jelas: 'Satu garis pada diagram bernilai 2, bukan 1.' }, { nilai: tot - v[v.length - 1], belok: 1, jelas: 'Batang terakhir belum ikut dijumlah.' }] });
  },
  rataRata(r) {
    const k = r.pilih([4, 5]), m = r.int(6, 9); let v; do { v = Array.from({ length: k - 1 }, () => r.int(m - 3, m + 2)); v.push(m * k - v.reduce((a, b) => a + b, 0)); } while (v[k - 1] < 3 || v[k - 1] > 10 || new Set(v).size < 3);
    v = r.kocok(v); const t = m * k, u = [...v].sort((a, b) => a - b);
    return pg(r, { topik: 'Rata-rata', tanya: `Nilai ulangan: ${v.join(', ')}. Berapa <b>rata-ratanya</b>?`, benar: m, d: { v },
      langkah: [`Jumlahkan semua nilai: ${v.join(' + ')} = ${t}.`, `Hitung banyaknya data: ${k}.`, `Rata-rata = ${t} ÷ ${k} = <b>${m}</b>.`],
      salah: [{ nilai: t, belok: 2, jelas: `Baru dijumlahkan. Masih harus dibagi banyak data, yaitu ${k}.` }, { nilai: (u[0] + u[k - 1]) / 2 !== m ? (u[0] + u[k - 1]) / 2 : null, belok: 0, jelas: 'Hanya nilai terkecil dan terbesar yang dipakai. Semua nilai harus dijumlahkan.' }, { nilai: v[Math.floor(k / 2)] !== m ? v[Math.floor(k / 2)] : m + 1, belok: 0, jelas: 'Itu bukan rata-rata. Jumlahkan semuanya, lalu bagi banyak data.' }] });
  },
  median(r) {
    let v; do { v = Array.from({ length: 5 }, () => r.int(3, 12)); } while (new Set(v).size < 5 || v[2] === [...v].sort((a, b) => a - b)[2]); const u = [...v].sort((a, b) => a - b);
    return pg(r, { topik: 'Median', tanya: `Data: ${v.join(', ')}. Berapa <b>mediannya</b>?`, benar: u[2], d: { v },
      langkah: [`Urutkan dulu dari yang terkecil: ${u.join(', ')}.`, 'Median adalah data yang tepat di tengah, yaitu data ke-3.', `Mediannya <b>${u[2]}</b>.`],
      salah: [{ nilai: v[2], belok: 0, jelas: 'Kamu mengambil angka tengah dari data yang belum diurutkan.' }, { nilai: u[3], belok: 1, jelas: 'Itu data ke-4. Yang tepat di tengah data ke-3.' }, { nilai: u[4], belok: 1, jelas: 'Itu data terbesar, bukan data tengah.' }] });
  },
  modus(r) {
    const m = r.int(5, 9), lain = r.ambil([3, 4, 5, 6, 7, 8, 9, 10].filter((x) => x !== m), 4), v = r.kocok([m, m, m, lain[0], lain[0], lain[1], lain[2]]);
    return pg(r, { topik: 'Modus', tanya: `Data: ${v.join(', ')}. Berapa <b>modusnya</b>?`, benar: m, pas: true, d: { v },
      langkah: ['Hitung berapa kali tiap angka muncul.', `Angka ${m} muncul 3 kali, paling sering.`, `Modusnya <b>${m}</b>.`],
      salah: [{ nilai: 3, belok: 2, jelas: `3 itu berapa kali ${m} muncul. Modus adalah angkanya.` }, { nilai: lain[0], belok: 1, jelas: `${lain[0]} muncul 2 kali. Ada yang lebih sering.` }, { nilai: Math.max(...v), belok: 0, jelas: 'Itu data terbesar. Modus adalah yang paling sering muncul.' }, { nilai: lain[1], belok: 1, jelas: `${lain[1]} hanya muncul sekali.` }, { nilai: lain[2], belok: 1, jelas: `${lain[2]} hanya muncul sekali.` }].filter((s) => s.nilai !== m) });
  },
  pola(r) {
    const b = r.int(2, 9), a = r.int(1, 12), u = [0, 1, 2, 3].map((i) => a + b * i), h = a + b * 4;
    return pg(r, { topik: 'Pola bilangan', tanya: `${u.join(', ')}, … Bilangan berikutnya?`, benar: h, d: { a, b },
      langkah: [`Cari beda dua bilangan yang bersebelahan: ${u[1]} − ${u[0]} = ${b}.`, `Cek beda lainnya: ${u[3]} − ${u[2]} = ${b}. Bedanya tetap.`, `Tambah ${b} lagi: ${u[3]} + ${b} = <b>${h}</b>.`],
      salah: [{ nilai: u[3] + 1, belok: 0, jelas: 'Kamu hanya menambah satu. Cari dulu bedanya.' }, { nilai: h + b, belok: 2, jelas: 'Melompat satu bilangan terlalu jauh.' }, { nilai: u[3] + a !== h ? u[3] + a : null, belok: 2, jelas: `Ditambah bilangan pertama. Yang ditambahkan adalah bedanya, ${b}.` }] });
  },
  ceritaPecahan(r) {
    const b = r.pilih([3, 4, 5, 6, 8]), a = r.int(1, b - 1), k = r.int(3, 12), N = b * k, pakai = a * k, sisa = N - pakai, cariSisa = r.peluang(0.5), h = cariSisa ? sisa : pakai;
    const [benda, s, kerja] = r.pilih([['Panjang pita Rara', 'cm', 'dipakai untuk hiasan'], ['Bu Tini punya gula', 'kg', 'dijual'], ['Isi tangki air', 'liter', 'dipakai menyiram kebun'], ['Pak Joko panen jagung', 'kg', 'disimpan untuk bibit']]);
    return pg(r, { topik: 'Cerita pecahan', tanya: `${benda} ${n(N)} ${s}. Sebanyak ${pec(a, b)} bagian ${kerja}. Berapa yang <b>${cariSisa ? 'tersisa' : kerja}</b>?`, benar: h, fmt: (x) => `${n(x)} ${s}`, d: { a, b, N, cariSisa },
      langkah: [`Bagi menjadi ${b} bagian sama besar: ${n(N)} ÷ ${b} = ${k}.`, `${a} bagian berarti ${a} × ${k} = ${pakai}. Itu yang ${kerja}.`, cariSisa ? `Sisanya ${n(N)} − ${pakai} = <b>${sisa} ${s}</b>.` : `Jadi yang ${kerja} <b>${pakai} ${s}</b>.`],
      salah: [{ nilai: cariSisa ? pakai : sisa, belok: 2, jelas: cariSisa ? `Itu yang ${kerja}. Yang ditanyakan sisanya.` : 'Itu sisanya. Baca lagi yang ditanyakan.' }, { nilai: k, belok: 1, jelas: `Itu baru satu bagian. Masih harus dihitung ${cariSisa ? b - a : a} bagian.` }, { nilai: N - a, belok: 0, jelas: `${a} di sini banyaknya bagian, bukan ${a} ${s}.` }] });
  },
};
