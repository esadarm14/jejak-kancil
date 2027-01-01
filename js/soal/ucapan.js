// Mengubah soal TK sampai kelas 6 menjadi potongan ucapan. Kalimat tetap direkam utuh, bilangannya disambung dari rekaman bilangan.
// Tanpa DOM, karena dipakai juga oleh alat/naskah-soal.mjs untuk menyusun daftar yang direkam.
import { terbilang } from '../alat.js';
import { sidik } from '../lab/naskah.js';
import { PASANG } from './data.js';

/** Kelas yang soalnya dibacakan Kancil. */
export const KELAS_BERSUARA = 6;
/** Cara membacakan menurut kelas, atau false. semua: pilihannya ikut dibacakan otomatis. selalu: tidak ada tombol untuk mematikannya. */
export const caraSuara = (kelas) => (kelas <= KELAS_BERSUARA ? { semua: kelas <= 3, selalu: kelas <= 1 } : false);
export const PUJIAN = ['Benar! Hebat!', 'Betul sekali!', 'Tepat! Kamu teliti.', 'Benar! Lanjutkan!'];
export const LAIN = { belum: 'Belum tepat.', jawab: 'Jawaban yang benar,', urutan: 'Urutan yang benar,', baris: 'Ada yang belum tepat. Lihat tanda merahnya.', kancil: 'Kata Kancil, jawabannya', periksa: 'Kancil benar, atau ada yang keliru?', cari: 'Betul, ada yang keliru! Di langkah mana Kancil mulai berbelok?', jeli: 'Betul! Terima kasih sudah memeriksa.', lurus: 'Nah, sekarang sudah benar!', penuh: 'Hebat! Semua soal sudah benar.', tamat: 'Misi selesai! Kamu sudah berusaha.' };
const HURUF = { A: 'a', B: 'be', C: 'ce', D: 'de', E: 'é', F: 'ef', G: 'ge', H: 'ha', I: 'i', J: 'jé', K: 'ka', L: 'el', M: 'em', N: 'en', O: 'o', P: 'pé', R: 'er', S: 'es', T: 'té', U: 'u', V: 'fé', W: 'wé', Y: 'yé' };
const TANDA = { '+': 'tambah', '−': 'kurang', '×': 'kali', '÷': 'bagi', '=': 'sama dengan', '>': 'lebih besar dari', '<': 'lebih kecil dari', '%': 'persen', ':': 'banding' };
const SATUAN = { cm: 'sentimeter', m: 'meter', km: 'kilometer', mm: 'milimeter', kg: 'kilogram', g: 'gram', ml: 'mililiter', mL: 'mililiter', L: 'liter', 'km/jam': 'kilometer per jam', 'cm²': 'sentimeter persegi', 'm²': 'meter persegi', 'cm³': 'sentimeter kubik', 'm³': 'meter kubik' };
const SINGKATAN = [[/\s*→\s*/g, ' menjadi '], [/°C/g, ' derajat Celsius'], [/\b(cm|m|km)([²³])/g, (x) => ` ${SATUAN[x] || x}`], [/\bFPB\b/g, 'ef pé bé'], [/\bKPK\b/g, 'ka pé ka'], [/\bUUD\b/g, 'undang-undang dasar'], [/\bBPUPKI\b/g, 'bé pé u pé ka i'], [/\bPPKI\b/g, 'pé pé ka i'], [/\bRI\b/g, 'er i'], [/\bIr\.\s*(?=\p{Lu})/gu, 'Insinyur '], [/\bDrs\.\s*(?=\p{Lu})/gu, 'Doktorandus '], [/\bDr\.\s*(?=\p{Lu})/giu, 'Dokter '], [/\bR\.\s?A\.\s*(?=\p{Lu})/gu, 'Raden Ajeng '], [/\bW\.\s?R\.\s*(?=\p{Lu})/gu, 'Wé Er '], [/\bHz\b/g, 'hertz'], [/\bMr\.\s*(?=\p{Lu})/gu, 'Mister '], [/(^|\s)r(?=\s|$|[,.?])/g, '$1er'], [/\bPLT([ABDSU])\b/g, (_, x) => `pé el té ${{ A: 'a', B: 'bé', D: 'dé', S: 'es', U: 'u' }[x]}`], [/\bKBBI\b/g, 'ka bé bé i'], [/\bPR\b/g, 'pé er'], [/\bSI\b/g, 'es i'], [/\bTNI\b/g, 'té en i'], [/\bDPR\b/g, 'dé pé er'], [/\bWIB\b/g, 'wé i bé'], [/π/g, 'pi'], [/\ba-([ab])-([ab])-([ab])\b/g, 'a, $1, $2, $3'], [/(^|\s)(di|ke|me|be[rl])-(?=\s|$|[,.])/g, '$1awalan $2']];
/** Nama rekaman sebuah potongan. Bahasa Inggris dibedakan karena pengucapannya lain. */
export const idUcap = (p) => sidik(`${p.en ? 'en' : 'id'}:${p.t}`);

/** Teks tanpa tag. data-baca menggantikan isinya, gambar dibuang, dan bagian berbahasa Inggris diapit \u0001 dan \u0002. */
function bersih(html) {
  const tumpuk = [], out = []; let lewat = 0, en = 0;
  for (const x of String(html).split(/(<[^>]+>)/)) {
    if (x[0] !== '<') { if (!lewat) out.push(x); continue; }
    if (/^<br/.test(x)) { if (!lewat) out.push(en ? '\u0002 \u0001' : '. '); continue; }
    if (x[1] === '/') { const a = tumpuk.pop(); if (a?.lewat) lewat--; if (a?.en && !--en && !lewat) out.push('\u0002'); continue; }
    const baca = x.match(/data-baca="([^"]*)"/), a = { lewat: Boolean(baca) || /^<svg/.test(x), en: /\blang="en"/.test(x) };
    if (baca && !lewat) out.push(` ${baca[1]} `); if (a.en && !en++ && !lewat) out.push('\u0001'); if (a.lewat) lewat++;
    if (/\/>$/.test(x)) { if (a.lewat) lewat--; if (a.en) en--; } else tumpuk.push(a);
  }
  return out.join('').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}
/** Kata Inggris yang ditulis tanpa penanda bahasa, misalnya di pilihan jawaban, tetap diucapkan sebagai Inggris. */
const INGGRIS = Object.values(PASANG).filter((s) => s.inggris).flatMap((s) => s.data.map(([a]) => a)).sort((a, b) => b.length - a.length).map((a) => a.replace(/\?/g, '\\?'));
const KATA_INGGRIS = new RegExp(`(^|[^\\p{L}\u0001])(${INGGRIS.join('|')})(?![\\p{L}\u0002])`, 'giu');
const tandaiInggris = (t) => t.split(/(\u0001[^\u0002]*\u0002)/).map((x) => (x[0] === '\u0001' ? x : x.replace(KATA_INGGRIS, '$1\u0001$2\u0002'))).join('');
/** Bilangan cacah sebagai potongan yang dipakai berulang: 4.315 menjadi "empat ribu", "tiga ratus", "lima belas". */
export function bilangan(n) {
  if (n < 100) return [terbilang(n)];
  const out = [], besar = (v, nama) => (v === 1 && nama === 'ribu' ? ['seribu'] : v <= 10 ? [`${terbilang(v)} ${nama}`] : [...bilangan(v), nama]);
  if (n >= 1e6) out.push(...besar(Math.floor(n / 1e6), 'juta')); n %= 1e6; if (n >= 1000) out.push(...besar(Math.floor(n / 1000), 'ribu')); n %= 1000;
  if (n >= 100) out.push(n < 200 ? 'seratus' : `${terbilang(Math.floor(n / 100))} ratus`); n %= 100; if (n) out.push(terbilang(n)); return out;
}
const KATA_BILANGAN = { nol: 0, satu: 1, dua: 2, tiga: 3, empat: 4, lima: 5, enam: 6, tujuh: 7, delapan: 8, sembilan: 9 };
const daftarKata = (t) => t.split(/\s+/).reduce(([jumlah, kini], k) => (k === 'sepuluh' ? [jumlah, kini + 10] : k === 'sebelas' ? [jumlah, kini + 11] : k === 'seratus' ? [jumlah, kini + 100] : k === 'seribu' ? [jumlah + 1000, 0] : k === 'belas' ? [jumlah, kini + 10] : k === 'puluh' ? [jumlah, kini - (kini % 10) + (kini % 10) * 10] : k === 'ratus' ? [jumlah, kini * 100] : k === 'ribu' ? [jumlah + kini * 1000, 0] : [jumlah, kini + KATA_BILANGAN[k]]), [0, 0]).reduce((a, b) => a + b);
const ANGKA = '\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|\\d+(?:,\\d+)?', SAT = 'km/jam|[cm]?m[²³]|[ck]?m|mm|kg|m[lL]|g|L';
// Batas potongan: kata Inggris, jam, rupiah, bilangan, satuan, tanda hitung, lalu sebutan yang dipakai banyak soal.
const DASAR = `\u0001[^\u0002]*\u0002|(?:pukul )?\\b\\d{2}\\.\\d{2}(?!\\d)|Rp ?(?:${ANGKA})|${ANGKA}|(?<=[\\d.…] ?|= |berapa )(?:${SAT})(?![\\p{L}\\d²³/])|[+−×÷=<>%]|(?<=\\d) : (?=\\d)`;
const BATAS = new RegExp(`(${DASAR})`, 'u');
// Soal berpola: satu kalimat dipakai untuk banyak kata, jadi bagian tetapnya dipisah dari katanya.
const BATAS_POLA = new RegExp(`(${DASAR}| (?<=(?:adalah|artinya|cocok untuk|indra untuk|dipakai untuk|bertugas|contohnya) )(?!apa\\?)| (?=(?:termasuk|memakai|berasal dari|berkembang biak dengan|berperan sebagai|paling (?:sesuai|tepat)|terjadi pada|berbanding) ))`, 'u');
const berpola = (q) => q.resep !== 'pilih';
/** Kalimat Inggris, dipotong di titik-titik kosongnya supaya terdengar jeda di situ. */
export const inggris = (t) => t.replace(/(^|\s)[AB]: /g, '$1').split(/_{2,}|…|(?<=[.!?]["”]?)\s+/).map((y) => y.replace(/["“”()]/g, '').replace(/^[\s.,]+|[\s.,:]+$/g, '').toLowerCase().replace(/\bi\b/g, 'I').replace(/\btv\b/g, 'TV')).filter((y) => /[a-z]/i.test(y)).map((y) => ({ t: y, en: true, jeda: 0.35 }));
function satuPotong(x, sebelum) {
  let t = x.replace(/\u00a0/g, ' '), m; if (x[0] !== '\u0001') t = t.replace(/["“”()]/g, ''); t = t.replace(/[\u0001-\u0003]/g, '').trim();
  if (x[0] === '\u0001') return inggris(t);
  if ((m = t.match(/^(?:pukul )?(\d{2})\.(\d{2})$/))) return [{ t: `pukul ${terbilang(+m[1])}` }, ...(+m[2] ? [{ t: `lewat ${terbilang(+m[2])} menit` }] : [])];
  if ((m = t.match(/^(Rp ?)?([\d.]+)(?:,(\d+))?$/))) return [...bilangan(Number(m[2].replace(/\./g, ''))).map((y) => ({ t: y })), ...(m[3] ? [{ t: 'koma' }, ...[...m[3]].map((d) => ({ t: terbilang(+d) }))] : []), ...(m[1] ? [{ t: 'rupiah' }] : [])];
  if (t === '−') return [{ t: !sebelum || /^(?:tambah|kurang|kali|bagi|sama dengan|lebih|negatif)/.test(sebelum) || /\($/.test(x) ? 'negatif' : 'kurang' }];
  if (t === ':' && !/^ : $/.test(x)) return [];
  if (TANDA[t]) return [{ t: TANDA[t] }]; if (SATUAN[t]) return [{ t: SATUAN[t] }];
  t = t.replace(/^[,.;:\s–-]+/, '').replace(/[,;\s–-]+$/, '').replace(/[.:]+$/, ''); return /\p{L}/u.test(t) ? [{ t: t[0].toLowerCase() + t.slice(1) }] : [];
}
/** Potongan ucapan dari satu teks: [{ t, en?, jeda }]. jeda dalam detik, sesudah potongannya. */
export function potong(html, pola = false) {
  const out = []; let s = tandaiInggris(bersih(html)); for (const [a, b] of SINGKATAN) s = s.replace(a, b);
  s = s.replace(/(Lambang bilangan dari )([a-z ]+?)(?= adalah)/, (_, a, b) => a + daftarKata(b)).replace(/\bke-(\d+)/g, (_, a) => (a === '1' ? 'pertama' : `ke${terbilang(+a)}`)).replace(/(\d)\/(\d)/g, '$1 per $2');
  s = s.replace(/\u0001[^\u0002]*\u0002/g, (x) => x.replace(/ /g, '\u00a0').replace(/…/g, '___')).replace(/,\s*…\s+(?=\p{Lu})/gu, '. ');
  for (const k of s.split(/(?<=[.!?:](?:["”\u0002])*) +(?!\d+(?:\.\d{3})*\b(?<=\d : [\d.]+))/).filter(Boolean)) {
    const isi = k.replace(/^Kamu\s*…$/, 'Apa yang kamu lakukan?').replace(/=\s*…/g, '= berapa').replace(/(\d)\s*…\s*(?=\d)/g, '$1 titik titik ').replace(/\s*…\s*(?=\p{L})/gu, ' titik titik ').replace(/,?\s*…/g, ' apa?').replace(/= berapa$/, '= berapa?');
    const P = isi.split(pola ? BATAS_POLA : BATAS).filter((x) => x && /[\p{L}\p{N}+−×÷=<>%:]/u.test(x)), baris = [];
    P.forEach((x, i) => { const y = satuPotong(x, baris.at(-1)?.t); if (y.length) { y.forEach((p) => { p.jeda ||= 0.05; }); if (/,\s*$/.test(x) || /^\s*,/.test(P[i + 1] || '') || (!/\p{L}/u.test(x) && /^[\d.,]+$/.test(P[i + 1] || ''))) y.at(-1).jeda = 0.2; baris.push(...y); } });
    if (!baris.length) continue; const z = baris.at(-1); z.jeda = 0.38; if (!z.en && !/[?!]$/.test(z.t)) z.t += /^berapa /.test(z.t) || z.t === 'berapa' ? '?' : '.';
    out.push(...baris);
  }
  return out;
}
const daftar = (l) => l.flatMap((x) => potong(x)).map((p) => ({ ...p, jeda: 0.28 }));
const satu = (t) => [{ t, jeda: 0.3 }];
/** Soal yang pilihannya kalimat atau bentuk kata Inggris. */
const soalInggris = (q) => ['tobe', 'presentS', 'past', 'sedang', 'lebihDari', 'letak'].includes(q.resep) || ['dialog', 'readShort', 'sentence'].includes(q.p?.set);
/** Ucapan satu pilihan jawaban. */
export function ucapOpsi(q, o) { const t = bersih(o.teks).replace(/[\u0001\u0002]/g, ''); return q.resep === 'hurufAwal' && HURUF[t] ? satu(`huruf ${HURUF[t]}.`) : soalInggris(q) ? inggris(t) : potong(o.teks, berpola(q)); }
/** Ucapan soal: bagian pertama pertanyaannya, lalu tiap pilihan atau pernyataan. ke = nomor pilihan yang disorot. */
export function ucapanSoal(q) {
  const out = [{ ke: -1, p: potong(q.tanya, berpola(q)) }];
  if (q.tipe === 'pg') q.opsi.forEach((o, i) => out.push({ ke: i, p: ucapOpsi(q, o) }));
  if (q.tipe === 'bs') q.baris.forEach((b, i) => out.push({ ke: i, p: potong(b.teks, berpola(q)) }));
  return out.map((b) => ({ ...b, p: b.p.map((x, i) => (i === b.p.length - 1 ? { ...x, jeda: 0.6 } : x)) }));
}
/** Ucapan satu keping susunan, atau null untuk suku kata lepas yang tidak jelas bila dibunyikan sendiri. */
export const ucapKeping = (q, x) => (q.rapat ? null : soalInggris(q) ? inggris(String(x)) : potong(String(x)));
/** Ucapan sesudah jawaban diperiksa. */
export function ucapanHasil(q, h, { serupa = false, ke = 0 } = {}) {
  if (h.benar) return satu(serupa ? LAIN.lurus : PUJIAN[ke % PUJIAN.length]);
  if (q.tipe === 'bs') return satu(LAIN.baris);
  const l = q.langkah, akhir = potong(l[l.length - 1]);
  if (q.resep === 'hurufAwal' || q.resep === 'susunSuku') return [...satu(LAIN.belum), ...(q.resep === 'hurufAwal' ? l.flatMap((x) => potong(x)) : akhir)];
  if (soalInggris(q)) return [...satu(LAIN.belum), ...satu(LAIN.jawab), ...(q.ucap ? inggris(q.ucap) : inggris(bersih(q.kunciTeks).replace(/[\u0001\u0002]/g, '')))];
  const kunci = q.tipe === 'urut' ? [...satu(LAIN.urutan), ...daftar(q.urutan.map((x) => (typeof x === 'number' ? String(x) : x)))] : [...satu(LAIN.jawab), ...potong(q.kunciTeks, berpola(q))];
  return [...satu(LAIN.belum), ...(h.jelas ? potong(h.jelas, berpola(q)) : []), ...kunci];
}
/** Ucapan satu pekerjaan di PR Kancil. */
export const ucapanPR = (q, o) => [...potong(q.tanya, berpola(q)), { t: LAIN.kancil, jeda: 0.05 }, ...ucapOpsi(q, o), ...satu(LAIN.periksa)];
// Kartu tata bahasa Inggris mencampur dua bahasa, jadi kata Inggrisnya ditandai dulu.
const TATA = /(?<![\p{L}-])(I|next to|more beautiful|go(?:es)?|went|eat|ate|buy|bought|see|saw|good|better|bad|worse|study|studies|watch(?:es)?|writ(?:e|ing)|run(?:ning)?|[Hh]e|she|it|[Yy]ou|we|they|is|am|are|[Ww]hat|[Ww]here|[Ww]hen|[Ww]ho|[Ww]hy|how|can|than|in|on|under|behind|taller|faster|more)(?![\p{L}-])/gu;
const AKHIRAN = { s: 'es', es: 'e es', ed: 'e dé', ing: 'ing', er: 'e er' };
const campur = (x) => x.replace(/(^|\s)-(s|es|ed|ing|er)\b/g, (_, a, b) => `${a}akhiran ${AKHIRAN[b]}`).replace(TATA, '<i lang="en">$1</i>');
/** Ucapan satu kartu ringkasan. bing: kartu Bahasa Inggris. */
export function ucapanKartu(k, bing = false) {
  const u = bing ? (x) => potong(campur(x)) : (x) => potong(x), judul = bing && !/^Membandingkan/.test(k.judul) ? inggris(k.judul.replace(/[:,]/g, '')) : u(`${k.judul}.`);
  return [...judul, ...k.inti.flatMap(u), ...(k.ingat ? u(`Ingat: ${k.ingat}`) : [])];
}
