// Mengubah soal TK dan kelas 1 menjadi potongan ucapan. Kalimat tetap direkam utuh, bilangannya disambung dari rekaman bilangan.
// Tanpa DOM, karena dipakai juga oleh alat/naskah-soal.mjs untuk menyusun daftar yang direkam.
import { terbilang } from '../alat.js';
import { sidik } from '../lab/naskah.js';
import { PASANG } from './data.js';

/** Kelas yang soalnya dibacakan Kancil. */
export const KELAS_BERSUARA = 1;
export const PUJIAN = ['Benar! Hebat!', 'Betul sekali!', 'Tepat! Kamu teliti.', 'Benar! Lanjutkan!'];
export const LAIN = { belum: 'Belum tepat.', jawab: 'Jawaban yang benar,', urutan: 'Urutan yang benar,', baris: 'Ada yang belum tepat. Lihat tanda merahnya.', kancil: 'Kata Kancil, jawabannya', periksa: 'Kancil benar, atau ada yang keliru?', cari: 'Betul, ada yang keliru! Di langkah mana Kancil mulai berbelok?', jeli: 'Betul! Terima kasih sudah memeriksa.', lurus: 'Nah, sekarang sudah benar!', penuh: 'Hebat! Semua soal sudah benar.', tamat: 'Misi selesai! Kamu sudah berusaha.' };
const HURUF = { A: 'a', B: 'be', C: 'ce', D: 'de', E: 'é', F: 'ef', G: 'ge', H: 'ha', I: 'i', J: 'jé', K: 'ka', L: 'el', M: 'em', N: 'en', O: 'o', P: 'pé', R: 'er', S: 'es', T: 'té', U: 'u', V: 'fé', W: 'wé', Y: 'yé' };
const TANDA = { '+': 'tambah', '−': 'kurang', '=': 'sama dengan', '>': 'lebih besar dari', '<': 'lebih kecil dari' };
export const jam = (t) => { const [j, m] = t.split('.').map(Number); return `pukul ${terbilang(j)}${m ? ` lewat ${terbilang(m)} menit` : ''}`; };
/** Nama rekaman sebuah potongan. Bahasa Inggris dibedakan karena pengucapannya lain. */
export const idUcap = (p) => sidik(`${p.en ? 'en' : 'id'}:${p.t}`);

const bersih = (t) => String(t).replace(/<[^>]*data-baca="([^"]*)"[^>]*>.*?<\/[^>]+>/g, ' $1 ').replace(/<svg.*?<\/svg>/gs, '').replace(/<br\s*\/?>/g, '. ')
  .replace(/<(\w+)[^>]*\blang="en"[^>]*>(.*?)<\/\1>/g, '\u0001$2\u0002').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
/** Kata Inggris yang ditulis tanpa penanda bahasa, misalnya di pilihan jawaban, tetap diucapkan sebagai Inggris. */
const INGGRIS = [PASANG.warna, PASANG.angka, PASANG.sapaan].flatMap((s) => s.data.map(([a]) => a)).sort((a, b) => b.length - a.length).map((a) => a.replace(/\?/g, '\\?'));
const KATA_INGGRIS = new RegExp(`(^|[^\\p{L}\u0001])(${INGGRIS.join('|')})(?![\\p{L}\u0002])`, 'giu');
const tandaiInggris = (t) => t.split(/(\u0001[^\u0002]*\u0002)/).map((x) => (x[0] === '\u0001' ? x : x.replace(KATA_INGGRIS, '$1\u0001$2\u0002'))).join('');
/** Potongan ucapan dari satu teks: [{ t, en?, jeda }]. jeda dalam detik, sesudah potongannya. */
export function potong(html) {
  const out = [], K = tandaiInggris(bersih(html)).split(/(?<=[.!?:](?:["”])?)\s+/).filter(Boolean);
  for (const k of K) {
    const isi = k.replace(/^Kamu\s*…$/, 'Apa yang kamu lakukan?').replace(/=\s*…/g, '= berapa?').replace(/(\d)\s*…\s*(?=\d)/g, '$1 titik titik ').replace(/\s*…/g, ' apa?');
    const P = isi.split(/(\u0001[^\u0002]*\u0002|\d{2}\.\d{2}|\d+|[+−=<>]| (?<=(?:adalah|artinya) )(?!apa\?))/).filter((x) => x !== undefined && /[\p{L}\p{N}+−=<>]/u.test(x));
    P.forEach((x, i) => {
      const akhir = i === P.length - 1; let en = x[0] === '\u0001', t = x.replace(/[\u0001\u0002"“”()]/g, '').trim();
      if (/^\d{2}\.\d{2}$/.test(t)) t = jam(t); else if (/^\d+$/.test(t)) t = terbilang(Number(t)); else if (TANDA[t]) t = TANDA[t]; else t = t.replace(/^[,.;:\s]+/, '').replace(/[,;\s]+$/, '');
      t = t.replace(/[.:]+$/, ''); if (!/[\p{L}]/u.test(t)) return;
      if (en) t = t.toLowerCase(); else { t = t[0].toLowerCase() + t.slice(1); if (akhir && !/[?!]$/.test(t)) t += '.'; }
      out.push({ t, ...(en ? { en: true } : {}), jeda: akhir ? 0.38 : 0.05 });
    });
  }
  return out;
}
const daftar = (l) => l.flatMap((x) => potong(x)).map((p) => ({ ...p, jeda: 0.28 }));
const satu = (t) => [{ t, jeda: 0.3 }];
/** Ucapan satu pilihan jawaban. */
export function ucapOpsi(q, o) { const t = bersih(o.teks).replace(/[\u0001\u0002]/g, ''); return q.resep === 'hurufAwal' && HURUF[t] ? satu(`huruf ${HURUF[t]}.`) : potong(o.teks); }
/** Ucapan soal: bagian pertama pertanyaannya, lalu tiap pilihan atau pernyataan. ke = nomor pilihan yang disorot. */
export function ucapanSoal(q) {
  const out = [{ ke: -1, p: potong(q.tanya) }];
  if (q.tipe === 'pg') q.opsi.forEach((o, i) => out.push({ ke: i, p: ucapOpsi(q, o) }));
  if (q.tipe === 'bs') q.baris.forEach((b, i) => out.push({ ke: i, p: potong(b.teks) }));
  return out.map((b) => ({ ...b, p: b.p.map((x, i) => (i === b.p.length - 1 ? { ...x, jeda: 0.6 } : x)) }));
}
/** Ucapan satu keping susunan, atau null untuk suku kata lepas yang tidak jelas bila dibunyikan sendiri. */
export const ucapKeping = (q, x) => (q.rapat ? null : potong(String(x)));
/** Ucapan sesudah jawaban diperiksa. */
export function ucapanHasil(q, h, { serupa = false, ke = 0 } = {}) {
  if (h.benar) return satu(serupa ? LAIN.lurus : PUJIAN[ke % PUJIAN.length]);
  if (q.tipe === 'bs') return satu(LAIN.baris);
  const l = q.langkah, akhir = potong(l[l.length - 1]);
  if (q.resep === 'hurufAwal' || q.resep === 'susunSuku') return [...satu(LAIN.belum), ...(q.resep === 'hurufAwal' ? l.flatMap(potong) : akhir)];
  const kunci = q.tipe === 'urut' ? [...satu(LAIN.urutan), ...daftar(q.urutan.map(String))] : [...satu(LAIN.jawab), ...potong(q.kunciTeks)];
  return [...satu(LAIN.belum), ...(h.jelas ? potong(h.jelas) : []), ...kunci];
}
/** Ucapan satu pekerjaan di PR Kancil. */
export const ucapanPR = (q, o) => [...potong(q.tanya), { t: LAIN.kancil, jeda: 0.05 }, ...ucapOpsi(q, o), ...satu(LAIN.periksa)];
/** Ucapan satu kartu ringkasan. */
export const ucapanKartu = (k) => [...potong(`${k.judul}.`), ...k.inti.flatMap(potong), ...(k.ingat ? potong(`Ingat: ${k.ingat}`) : [])];
