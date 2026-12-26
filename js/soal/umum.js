// Pembuat soal untuk IPAS, Bahasa Indonesia, Bahasa Inggris, dan Pendidikan Pancasila.
// Datanya ada di data-*.js; resep di sini mengubah data menjadi soal beserta alasan tiap pilihan.
import { pg } from './mesin.js';
import { PASANG, KELOMPOK, PILIH, URUT_KATA } from './data.js';
import { gbrLetak } from './diagram.js';

const besar = (s) => s[0].toUpperCase() + s.slice(1);
const polos = (t) => t.replace(/<[^>]+>/g, '');
const titik = (t) => t.replace(/([.?!])(<\/b>)?\.$/, '$1$2').replace(/([^.?!])$/, '$1.').replace(/([.?!]<\/b>)\.$/, '$1');
const en = (t) => `<span lang="en">${t}</span>`;
const isi = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const SUKU = 'bu-ku bo-la me-ja sa-pi ru-mah pa-yung ku-cing pin-tu lam-pu te-lur se-pa-tu ke-la-pa jen-de-la ma-ta-ha-ri ka-ca-ma-ta pen-sil ke-re-ta pe-la-ngi se-ko-lah ga-jah ba-ju ro-ti ka-pal je-ruk bin-tang ke-lin-ci ce-ma-ra be-la-lang ke-pi-ting ko-mo-do ke-me-ja se-mang-ka pe-pa-ya ge-ro-bak te-le-vi-si'.split(' ');
const ME = [['pukul', 'memukul', 'p'], ['potong', 'memotong', 'p'], ['pakai', 'memakai', 'p'], ['tulis', 'menulis', 't'], ['tanam', 'menanam', 't'], ['tari', 'menari', 't'], ['sapu', 'menyapu', 's'], ['sikat', 'menyikat', 's'], ['sapa', 'menyapa', 's'], ['kirim', 'mengirim', 'k'], ['kunci', 'mengunci', 'k'], ['kejar', 'mengejar', 'k'], ['baca', 'membaca'], ['buat', 'membuat'], ['dorong', 'mendorong'], ['dengar', 'mendengar'], ['goreng', 'menggoreng'], ['gambar', 'menggambar'], ['cuci', 'mencuci'], ['jual', 'menjual'], ['putar', 'memutar', 'p'], ['petik', 'memetik', 'p'], ['tutup', 'menutup', 't'], ['tarik', 'menarik', 't'], ['simpan', 'menyimpan', 's'], ['siram', 'menyiram', 's'], ['kupas', 'mengupas', 'k'], ['kocok', 'mengocok', 'k'], ['jahit', 'menjahit'], ['cari', 'mencari'], ['beli', 'membeli'], ['dukung', 'mendukung'], ['ganti', 'mengganti'], ['gosok', 'menggosok']];
const NASAL = { p: 'mem', b: 'mem', t: 'men', d: 'men', c: 'men', j: 'men', s: 'meny', k: 'meng', g: 'meng' };

export const umum = {
  pasangan(r, { set, balik = false }) {
    const S = PASANG[set], [a, b, u] = r.pilih(S.data), arah = balik && S.balik && r.peluang(0.5);
    const lain = r.kocok(S.data.filter((x) => x[1] !== b && x[0] !== a)), pakai = [], ada = new Set([arah ? a : b]);
    for (const x of lain) { const t = arah ? x[0] : x[1]; if (!ada.has(t) && pakai.length < 3) { ada.add(t); pakai.push(x); } }
    const o = { a, b, u: u || '', A: besar(a), B: besar(b) };
    const warna = arah && S.warna ? `<span class="contoh-warna" style="background:${S.warna[S.data.findIndex((x) => x[0] === a)]}"></span>` : undefined;
    return pg(r, { topik: S.topik, tanya: isi(arah ? S.balik : S.tanya, o), benar: arah ? a : b, pas: true, gambar: warna, nyata: (t) => (S.inggris ? (arah ? `Bahasa Inggrisnya ${b} adalah ${t}` : `${a} artinya ${t}`) : polos(isi(arah ? S.balik : S.tanya, o)).replace('…', t)), ucap: S.inggris ? a : undefined, d: { set },
      langkah: S.langkah.map((l) => titik(isi(l, o))), salah: pakai.map((x) => ({ nilai: arah ? x[0] : x[1], belok: 1, jelas: titik(isi(S.salah, { a: x[0], b: x[1], A: besar(x[0]), B: besar(x[1]) })) })) });
  },
  kelompok(r, { set, balik = true }) {
    const S = KELOMPOK[set], nama = Object.keys(S.grup), g = r.pilih(nama), [x, alasan] = r.pilih(S.grup[g].isi), ket = S.grup[g].ket;
    const sebut = (t) => (S.kutip ? `"${t}"` : besar(t)), akhir = (t) => (/[.?!]$/.test(t) ? '' : '.');
    if (balik && nama.length > 2 && r.peluang(0.45)) {
      const lain = r.ambil(nama.filter((k) => k !== g), 3);
      return pg(r, { topik: S.topik, tanya: isi(S.balik, { x, X: besar(x) }), benar: g, pas: true, d: { set, x, g }, nyata: (t) => polos(isi(S.balik, { x, X: besar(x) })).replace('…', t),
        langkah: [S.mulai || 'Ingat ciri tiap kelompok.', `${besar(g)}: ${ket}.`, `${sebut(x)} ${alasan}. Jadi jawabannya <b>${g}</b>.`],
        salah: lain.map((k) => ({ nilai: k, belok: 1, jelas: `${besar(k)}: ${S.grup[k].ket}. Itu tidak cocok untuk "${x.replace(/[.?!]$/, '')}".` })) });
    }
    const lain = r.kocok(nama.filter((k) => k !== g).flatMap((k) => S.grup[k].isi.map((i) => [i[0], k, i[1]]))).slice(0, 3);
    return pg(r, { topik: S.topik, tanya: isi(S.tanya, { g, G: besar(g) }), benar: x, pas: true, d: { set, x, g }, cukup: true, nyata: (t) => polos(isi(S.balik, { x: t, X: besar(t) })).replace('…', g),
      langkah: [`${besar(g)}: ${ket}.`, 'Periksa tiap pilihan dengan ciri itu.', `${sebut(x)} ${alasan}. Jawabannya <b>${x}</b>${akhir(x)}`],
      salah: lain.map(([t, k, al]) => ({ nilai: t, belok: 1, jelas: isi(S.salah, { T: sebut(t), k, al: al.replace(/^(adalah|karena) /, '') }) })) });
  },
  pilih(r, { set }) {
    const S = PILIH[set], q = r.pilih(S.isi);
    return pg(r, { topik: S.topik, tanya: S.inggris ? en(q.t) : q.t, benar: q.b, pas: true, d: { set }, langkah: q.l, salah: r.kocok(q.s).map(([nilai, jelas, belok]) => ({ nilai, jelas, belok: belok ?? 1 })) });
  },
  urutKata(r, { set }) {
    const S = URUT_KATA[set], q = r.pilih(S.isi), kata = q.k; let acak; do { acak = r.kocok(kata); } while (acak.every((x, i) => x === kata[i]));
    return { tipe: 'urut', topik: S.topik, tanya: S.tanya, urutan: kata, acak, d: { set }, ucap: S.inggris ? kata.join(' ') : undefined, langkah: [...q.l, `${S.akhir || 'Kalimatnya'}: <b>${kata.join(S.antara || ' ')}${S.antara ? '' : '.'}</b>`], terbalik: 'Urutannya terbalik. Mulai dari kata yang berada paling depan.', acakan: S.acakan };
  },
  // ---------- Bahasa Indonesia ----------
  sukuKata(r) {
    const s = r.pilih(SUKU), p = s.split('-'), k = p.join('');
    return pg(r, { topik: 'Suku kata', tanya: `Kata <b>${k}</b> terdiri dari berapa suku kata?`, benar: p.length, d: { s },
      langkah: [`Ucapkan sambil bertepuk: ${p.join(' – ')}.`, `Hitung tepukannya: ${p.length} kali.`, `Jadi "${k}" punya <b>${p.length}</b> suku kata.`],
      salah: [{ nilai: k.length, belok: 1, jelas: `${k.length} itu banyak hurufnya. Suku kata dihitung dari bunyinya.` }, { nilai: p.length + 1, belok: 0, jelas: 'Tepukannya kelebihan satu. Ucapkan lagi pelan-pelan.' }, { nilai: p.length - 1, belok: 0, jelas: 'Ada satu bunyi yang terlewat. Ucapkan lagi pelan-pelan.' }] });
  },
  susunSuku(r) {
    const p = r.pilih(SUKU.filter((x) => x.split('-').length >= 3)).split('-'); let acak; do { acak = r.kocok(p); } while (acak.join() === p.join());
    return { tipe: 'urut', topik: 'Menyusun suku kata', tanya: 'Susun jadi kata yang benar.', urutan: p, acak, rapat: true, d: { p }, langkah: ['Ucapkan tiap suku kata.', 'Coba gabungkan sampai terdengar seperti kata yang kamu kenal.', `Jadinya <b>${p.join('')}</b>.`], terbalik: 'Urutannya terbalik. Coba baca dari suku kata yang lain dulu.', acakan: 'Belum menjadi kata. Ucapkan keras-keras hasil susunanmu.' };
  },
  kataBaku(r) {
    const D = PASANG.baku.data, [salah, benar] = r.pilih(D), lain = r.ambil(D.filter((x) => x[1] !== benar), 3);
    return pg(r, { topik: 'Kata baku', tanya: 'Mana yang penulisannya <b>baku</b>?', benar, pas: true, d: { benar }, langkah: ['Kata baku adalah kata yang ditulis sesuai KBBI.', 'Periksa tiap pilihan, jangan mengikuti cara pengucapan sehari-hari.', `Yang baku <b>${benar}</b>, bukan "${salah}".`], salah: lain.map(([s, b]) => ({ nilai: s, belok: 1, jelas: `"${s}" tidak baku. Yang baku "${b}".` })) });
  },
  imbuhanMe(r) {
    const [d, j, luluh] = r.pilih(ME), h = d[0], N = NASAL[h];
    const tak = N === 'meny' ? 'men' + d : N + d, sisa = luluh ? ['me' + d, tak] : ['me' + d, N + d.slice(1)], aneh = ['meng', 'men', 'mem'].map((a) => a + d).find((x) => x !== j && !sisa.includes(x));
    return pg(r, { topik: 'Imbuhan me-', tanya: `me- + <b>${d}</b> = …`, benar: j, pas: true, d: { d },
      langkah: [`Lihat huruf pertama kata dasarnya: ${h}.`, luluh ? `Huruf ${h} luluh (hilang) kalau diberi awalan me-. Ingat: k, p, t, s luluh.` : `Huruf ${h} tidak luluh. Yang luluh hanya k, p, t, dan s.`, `Jadi <b>${j}</b>.`],
      salah: [{ nilai: sisa[1], belok: 1, jelas: luluh ? `Huruf ${h} masih ada. Seharusnya luluh.` : `Huruf ${h} ikut hilang, padahal tidak luluh.` }, { nilai: sisa[0], belok: 1, jelas: 'Awalan me- di sini mendapat bunyi sengau: mem-, men-, meny-, atau meng-.' }, { nilai: aneh, belok: 0, jelas: `Bunyi sengaunya tidak cocok dengan huruf ${h}.` }] });
  },
  // ---------- Bahasa Inggris ----------
  tobe(r) {
    const S = { am: ['I'], is: ['She', 'He', 'My brother', 'The cat', 'Rina', 'It', 'Our teacher'], are: ['You', 'We', 'They', 'My parents', 'The students', 'Budi and Sinta'] }, k = r.pilih(['am', 'is', 'is', 'are', 'are']), s = r.pilih(S[k]);
    const ekor = r.pilih(k === 'are' ? ['happy', 'in the garden', 'very tired', 'ready to go'] : s === 'The cat' || s === 'It' ? ['very small', 'under the table', 'cute'] : ['happy', 'at school', 'very tired', 'in the kitchen']);
    const K = { am: 'hanya untuk I', is: 'untuk satu orang atau benda (he, she, it)', are: 'untuk you, we, they, atau lebih dari satu' };
    return pg(r, { topik: 'To be: am, is, are', tanya: en(`${s} ___ ${ekor}.`), benar: k, pas: true, ucap: `${s} ${k} ${ekor}`, d: { s },
      langkah: [`Lihat subjeknya: <b>${s}</b>.`, k === 'am' ? 'I selalu berpasangan dengan am.' : k === 'is' ? `${s} hanya satu, sama dengan ${/teacher/.test(s) ? 'he atau she' : /She|Rina/.test(s) ? 'she' : /He|brother/.test(s) ? 'he' : 'it'}.` : `${s} ${s === 'You' ? 'selalu memakai are' : 'lebih dari satu, sama dengan they atau we'}.`, `Jadi: ${s} <b>${k}</b> ${ekor}.`],
      salah: ['am', 'is', 'are'].filter((x) => x !== k).map((x) => ({ nilai: x, belok: 1, jelas: `"${x}" ${K[x]}.` })) }, 3);
  },
  presentS(r) {
    const V = [['play', 'plays', 'football after school', 'plaies'], ['go', 'goes', 'to school by bike', 'gos'], ['watch', 'watches', 'TV in the evening', 'watchs'], ['study', 'studies', 'English every day', 'studys'], ['eat', 'eats', 'rice every morning', 'eates'], ['read', 'reads', 'a book every night', 'reades'], ['wash', 'washes', 'the dishes', 'washs'], ['drink', 'drinks', 'milk every day', 'drinkes'], ['help', 'helps', 'at home every Sunday', 'helpes'], ['cook', 'cooks', 'dinner every day', 'cookes']];
    const [v, vs, e, x] = r.pilih(V), satu = r.peluang(0.65), s = r.pilih(satu ? ['She', 'He', 'My sister', 'Doni', 'My father'] : ['I', 'We', 'They', 'You', 'My friends']);
    return pg(r, { topik: 'Simple present', tanya: en(`${s} ___ ${e}.`), benar: satu ? vs : v, pas: true, ucap: `${s} ${satu ? vs : v} ${e}`, d: { s, v },
      langkah: [`Subjeknya <b>${s}</b>, ${satu ? 'satu orang (he atau she)' : 'termasuk kelompok I, you, we, they'}.`, satu ? 'Untuk he, she, it: kata kerja ditambah -s atau -es.' : 'Untuk I, you, we, they: kata kerja tidak berubah.', `Jadi: ${s} <b>${satu ? vs : v}</b> ${e}.`],
      salah: [{ nilai: satu ? v : vs, belok: 1, jelas: satu ? `Untuk ${s}, kata kerjanya harus ditambah -s atau -es.` : `Akhiran -s hanya untuk he, she, it.` }, { nilai: x, belok: 1, jelas: `Ejaannya bukan begitu. Bentuk yang benar: ${vs}.` }, { nilai: v.replace(/e$/, '') + 'ing', belok: 1, jelas: 'Bentuk -ing butuh am, is, atau are di depannya.' }] });
  },
  past(r) {
    const V = [['go', 'went', 'to the beach', 'goed', 'goes'], ['eat', 'ate', 'fried rice', 'eated', 'eats'], ['buy', 'bought', 'a new bag', 'buyed', 'buys'], ['see', 'saw', 'an elephant', 'seed', 'sees'], ['write', 'wrote', 'a letter', 'writed', 'writes'], ['make', 'made', 'a kite', 'maked', 'makes'], ['take', 'took', 'a photo', 'taked', 'takes'], ['drink', 'drank', 'coconut water', 'drinked', 'drinks'], ['play', 'played', 'chess', 'playd', 'plays'], ['visit', 'visited', 'my grandmother', 'visitted', 'visits'], ['study', 'studied', 'math', 'studyed', 'studies'], ['watch', 'watched', 'a film', 'watchd', 'watches'], ['wear', 'wore', 'a blue shirt', 'weared', 'wears'], ['swim', 'swam', 'in the river', 'swimmed', 'swims'], ['sing', 'sang', 'a new song', 'singed', 'sings'], ['find', 'found', 'a small shell', 'finded', 'finds'], ['ride', 'rode', 'a horse', 'rided', 'rides'], ['cook', 'cooked', 'noodles', 'cookd', 'cooks'], ['clean', 'cleaned', 'my room', 'cleand', 'cleans'], ['stop', 'stopped', 'at the library', 'stoped', 'stops'], ['carry', 'carried', 'a heavy box', 'carryed', 'carries']];
    const [v, p, e, x, vs] = r.pilih(V), w = r.pilih(['yesterday', 'last week', 'last Sunday', 'two days ago']), atur = p.endsWith('ed');
    return pg(r, { topik: 'Simple past', tanya: en(`I ___ ${e} ${w}.`), benar: p, pas: true, ucap: `I ${p} ${e} ${w}`, d: { v },
      langkah: [`Cari petunjuk waktunya: <b>${w}</b>. Artinya sudah lewat.`, atur ? `${v} termasuk kata kerja beraturan: diberi akhiran -ed.` : `${v} termasuk kata kerja tak beraturan, bentuk lampaunya harus dihafal: ${p}.`, `Jadi: I <b>${p}</b> ${e} ${w}.`],
      salah: [{ nilai: x, belok: 1, jelas: atur ? `Akhiran -ed sudah tepat, tetapi ejaannya belum. Yang benar ${p}.` : `${v} tidak memakai akhiran -ed. Bentuk lampaunya ${p}.` }, { nilai: v, belok: 0, jelas: `Itu bentuk sekarang. ${besar(w)} menunjukkan waktu lampau.` }, { nilai: vs, belok: 0, jelas: 'Akhiran -s untuk kebiasaan sekarang dengan he, she, it.' }] });
  },
  lebihDari(r) {
    const A = [['tall', 'taller', 'more tall', 'tallest'], ['big', 'bigger', 'biger', 'biggest'], ['happy', 'happier', 'happyer', 'happiest'], ['small', 'smaller', 'more small', 'smallest'], ['hot', 'hotter', 'hoter', 'hottest'], ['easy', 'easier', 'easyer', 'easiest'], ['fast', 'faster', 'more fast', 'fastest'], ['expensive', 'more expensive', 'expensiver', 'most expensive'], ['beautiful', 'more beautiful', 'beautifuler', 'most beautiful'], ['good', 'better', 'gooder', 'best']];
    const [a, b, x, s] = r.pilih(A), K = { tall: ['Andi', 'Beni'], big: ['An elephant', 'a horse'], happy: ['Lia', 'Dewi'], small: ['A cat', 'a cow'], hot: ['Surabaya', 'Bandung'], easy: ['This question', 'that one'], fast: ['A car', 'a bike'], expensive: ['A phone', 'a book'], beautiful: ['This garden', 'that one'], good: ['My score', 'my old score'] }[a];
    const jenis = a === 'good' ? 'good berubah menjadi better' : b.startsWith('more') ? 'Kata sifat yang panjang memakai more di depannya' : /gg|tt/.test(b) ? 'Huruf terakhirnya digandakan, lalu ditambah -er' : b.endsWith('ier') ? 'Huruf y berubah menjadi i, lalu ditambah -er' : 'Kata sifat yang pendek ditambah -er';
    return pg(r, { topik: 'Membandingkan dengan than', tanya: en(`${K[0]} is ___ than ${K[1]}. (${a})`), benar: b, pas: true, ucap: `${K[0]} is ${b} than ${K[1]}`, d: { a },
      langkah: ['Ada kata <b>than</b>, berarti membandingkan dua hal.', `${jenis}.`, `Jadi: ${K[0]} is <b>${b}</b> than ${K[1]}.`],
      salah: [{ nilai: x, belok: 1, jelas: `${jenis}. Jadi bukan "${x}".` }, { nilai: s, belok: 0, jelas: `"${s}" berarti paling. Dipakai untuk tiga atau lebih, bukan dengan than.` }, { nilai: a, belok: 0, jelas: 'Kata sifatnya belum diubah. Karena ada than, pakai bentuk perbandingan.' }] });
  },
  sedang(r) {
    const V = [['sleep', 'sleeping', 'on the sofa', 'sleepping'], ['run', 'running', 'in the park', 'runing'], ['swim', 'swimming', 'in the pool', 'swiming'], ['write', 'writing', 'a letter', 'writeing'], ['ride', 'riding', 'a bike', 'rideing'], ['cook', 'cooking', 'fried noodles', 'cookking'], ['read', 'reading', 'a comic', 'readding'], ['sit', 'sitting', 'under the tree', 'siting'], ['play', 'playing', 'the guitar', 'plaing'], ['make', 'making', 'a paper boat', 'makeing']];
    const [v, g, e, x] = r.pilih(V), [s, b] = r.pilih([['She', 'is'], ['He', 'is'], ['They', 'are'], ['We', 'are'], ['My brother', 'is'], ['The children', 'are'], ['I', 'am']]), k = r.pilih(['Look!', 'Listen!', 'Right now,']), sk = k.endsWith(',') && s !== 'I' ? s[0].toLowerCase() + s.slice(1) : s, salahB = b === 'is' ? 'are' : 'is';
    const jenis = /(.)\1ing$/.test(g) && !/ee/.test(v) ? 'Huruf terakhirnya digandakan, lalu ditambah -ing' : v.endsWith('e') ? 'Huruf e di belakang dihilangkan, lalu ditambah -ing' : 'Kata kerja langsung ditambah -ing';
    return pg(r, { topik: 'Present continuous', tanya: en(`${k} ${sk} ___ ${e}. (${v})`), benar: `${b} ${g}`, pas: true, ucap: `${k} ${sk} ${b} ${g} ${e}`, d: { s, v },
      langkah: [`Kata <b>${k}</b> menunjukkan hal yang sedang terjadi.`, `Rumusnya am, is, atau are + kata kerja -ing. Untuk ${s} dipakai ${b}.`, `${jenis}: <b>${b} ${g}</b>.`],
      salah: [{ nilai: `${b} ${x}`, belok: 2, jelas: `Ejaannya belum tepat. ${jenis}.` }, { nilai: `${salahB} ${g}`, belok: 1, jelas: `Untuk ${s} dipakai ${b}, bukan ${salahB}.` }, { nilai: g, belok: 1, jelas: `Bentuk -ing harus didahului am, is, atau are.` }] });
  },
  pasif(r) {
    const V = [['write', 'written', 'The letter', 'Rina', 'wrote', 1], ['make', 'made', 'This cake', 'my aunt', 'maked', 1], ['eat', 'eaten', 'The bananas', 'the monkey', 'ate', 0], ['build', 'built', 'These houses', 'the workers', 'builded', 0], ['clean', 'cleaned', 'The classroom', 'the students', 'cleaning', 1], ['read', 'read', 'The books', 'many people', 'reading', 0], ['buy', 'bought', 'The tickets', 'my father', 'buyed', 0], ['draw', 'drawn', 'This picture', 'Dimas', 'drew', 1]];
    const [v, v3, s, o, x, satu] = r.pilih(V), dulu = r.peluang(0.6), w = dulu ? r.pilih(['yesterday', 'last week', 'two days ago']) : 'every day', b = dulu ? (satu ? 'was' : 'were') : satu ? 'is' : 'are', tukar = { was: 'were', were: 'was', is: 'are', are: 'is' }[b];
    return pg(r, { topik: 'Passive voice', tanya: en(`${s} ___ by ${o} ${w}. (${v})`), benar: `${b} ${v3}`, pas: true, ucap: `${s} ${b} ${v3} by ${o} ${w}`, d: { v },
      langkah: [`Ada <b>by ${o}</b>, berarti subjeknya dikenai pekerjaan (kalimat pasif).`, `Petunjuk waktunya "${w}" dan subjeknya ${satu ? 'tunggal' : 'jamak'}, jadi memakai <b>${b}</b>.`, `Tambahkan kata kerja bentuk ketiga: ${v} → ${v3}. Jadi <b>${b} ${v3}</b>.`],
      salah: [{ nilai: `${tukar} ${v3}`, belok: 1, jelas: `${s} ${satu ? 'tunggal' : 'jamak'}, jadi memakai ${b}, bukan ${tukar}.` }, { nilai: `${b} ${x}`, belok: 2, jelas: `Setelah ${b} dipakai kata kerja bentuk ketiga, yaitu ${v3}.` }, { nilai: dulu && v3 !== v ? `${v3 === 'read' ? 'reads' : { written: 'wrote', eaten: 'ate', drawn: 'drew' }[v3] || v3}` : `${v}s`, belok: 0, jelas: `Itu bentuk aktif. Di sini "${s.toLowerCase()}" dikenai pekerjaan, bukan melakukannya.` }] });
  },
  letak(r) {
    const D = ['bola', 'apel', 'topi', 'kunci', 'telur', 'sepatu'], N = { bola: 'ball', apel: 'apple', topi: 'hat', kunci: 'key', telur: 'egg', sepatu: 'shoe' }, A = { in: 'di dalam', on: 'di atas', under: 'di bawah', 'next to': 'di samping', behind: 'di belakang' };
    const b = r.pilih(D), k = r.pilih(Object.keys(A)), lain = r.ambil(Object.keys(A).filter((x) => x !== k), 3);
    return pg(r, { topik: 'Prepositions of place', tanya: en(`The ${N[b]} is ___ the ${k === 'under' || k === 'on' ? 'table' : 'box'}.`), gambar: gbrLetak(b, k), benar: k, pas: true, ucap: `The ${N[b]} is ${k} the ${k === 'under' || k === 'on' ? 'table' : 'box'}`, d: { b, k },
      langkah: [`Cari bendanya: <b>${N[b]}</b> artinya ${{ bola: 'bola', apel: 'apel', topi: 'topi', kunci: 'kunci', telur: 'telur', sepatu: 'sepatu' }[b]}.`, `Lihat letaknya: ${A[k]} ${k === 'under' || k === 'on' ? 'meja' : 'kotak'}.`, `Bahasa Inggrisnya "${A[k]}" adalah <b>${k}</b>.`],
      salah: lain.map((x) => ({ nilai: x, belok: 2, jelas: `"${x}" artinya ${A[x]}. Di gambar, bendanya ${A[k]}.` })) });
  },
};
