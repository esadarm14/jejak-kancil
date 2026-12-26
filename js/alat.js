// Alat kecil yang dipakai di mana-mana: format angka, pecahan, terbilang, hitung bersusun, dan pengacak berbenih.

export const aman = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Angka gaya Indonesia: titik untuk ribuan, koma untuk desimal, minus asli. */
export function n(x) {
  if (typeof x !== 'number') return String(x);
  const bulat = Math.round(x * 1e6) / 1e6;
  const [u, d] = Math.abs(bulat).toString().split('.');
  const ribuan = u.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (bulat < 0 ? '−' : '') + ribuan + (d ? ',' + d : '');
}
export const rp = (x) => 'Rp' + n(x);

/** Membaca ketikan anak: "1.250", "3,5", "-4", "−4". Kembali NaN bila bukan angka. */
export function bacaAngka(s) {
  const t = String(s).trim().replace(/\s|Rp/gi, '').replace(/[−–]/g, '-').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}

export const fpb = (a, b) => (b ? fpb(b, a % b) : Math.abs(a));
export const kpk = (a, b) => Math.abs(a * b) / fpb(a, b);
export const sederhana = (a, b) => { const f = fpb(a, b) || 1; return [a / f, b / f]; };

/** Pecahan bertumpuk yang juga bisa dibacakan. */
export const pec = (a, b) => b === 1 ? n(a) : `<span class="pec" data-baca="${a} per ${b}" role="img" aria-label="${a} per ${b}"><span>${n(a)}</span><span>${n(b)}</span></span>`;
export const pangkat = (a, p) => `${a}<sup data-baca=" pangkat ${p}">${p}</sup>`;
export const akar = (x) => `<span class="akar" data-baca="akar ${x}" role="img" aria-label="akar ${x}"><span>${x}</span></span>`;

const SATUAN = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
export function terbilang(x) {
  const f = (v) => {
    if (v < 12) return SATUAN[v];
    if (v < 20) return f(v - 10) + ' belas';
    if (v < 100) return f(Math.floor(v / 10)) + ' puluh' + (v % 10 ? ' ' + f(v % 10) : '');
    if (v < 200) return 'seratus' + (v % 100 ? ' ' + f(v % 100) : '');
    if (v < 1000) return f(Math.floor(v / 100)) + ' ratus' + (v % 100 ? ' ' + f(v % 100) : '');
    if (v < 2000) return 'seribu' + (v % 1000 ? ' ' + f(v % 1000) : '');
    if (v < 1e6) return f(Math.floor(v / 1000)) + ' ribu' + (v % 1000 ? ' ' + f(v % 1000) : '');
    return f(Math.floor(v / 1e6)) + ' juta' + (v % 1e6 ? ' ' + f(v % 1e6) : '');
  };
  return (x < 0 ? 'negatif ' : '') + f(Math.abs(x));
}

/** Pengacak berbenih (mulberry32): benih sama, soal sama. Dipakai juga oleh uji otomatis. */
export class Acak {
  constructor(benih = (Math.random() * 2 ** 32) >>> 0) { this.benih = benih >>> 0; this.s = this.benih; }
  angka() { this.s = (this.s + 0x6d2b79f5) | 0; let t = Math.imul(this.s ^ (this.s >>> 15), 1 | this.s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; }
  int(a, b) { return a + Math.floor(this.angka() * (b - a + 1)); }
  pilih(l) { return l[this.int(0, l.length - 1)]; }
  peluang(p) { return this.angka() < p; }
  kocok(l) { const x = [...l]; for (let i = x.length - 1; i > 0; i--) { const j = this.int(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; }
  ambil(l, k) { return this.kocok(l).slice(0, k); }
}

/**
 * Hitung bersusun sebagai kisi angka.
 * bilangan: baris-baris angka; op: tanda; hasil: angka atau null (kotak kosong);
 * kosong: banyak kotak "?" bila hasil belum diisi; catatan: {kolomDariKanan: teks} untuk simpan/pinjam; coret: kolom angka atas yang dicoret.
 */
export function susun({ bilangan, op, hasil = null, catatan = {}, coret = [], sorot = null, tengah = null, kosong = 0 }) {
  const baris = bilangan.map(String), h = hasil == null ? null : String(hasil);
  const kol = Math.max(...baris.map((s) => s.length), h ? h.length : kosong, ...(tengah || []).map((s) => String(s).length)) + 1;
  const sel = (isi, kelas = '') => `<span class="${kelas}">${isi}</span>`;
  const isiBaris = (s, kelas, tanda = '') => Array.from({ length: kol }, (_, i) => {
    const d = kol - 1 - i, c = s[s.length - 1 - d] ?? '';
    if (i === 0 && tanda) return sel(tanda, 's-op');
    return sel(c === ' ' ? '' : c, `${kelas}${sorot === d ? ' s-sorot' : ''}${kelas === 's-atas' && coret.includes(d) && c ? ' s-coret' : ''}`);
  }).join('');
  const ada = Object.keys(catatan).length > 0;
  let out = ada ? Array.from({ length: kol }, (_, i) => sel(catatan[kol - 1 - i] ?? '', 's-cat')).join('') : '';
  baris.forEach((s, i) => { out += isiBaris(s, i ? 's-bawah' : 's-atas', i === baris.length - 1 ? op : ''); });
  out += '<span class="s-garis"></span>';
  if (tengah) { tengah.forEach((s, i) => { out += isiBaris(String(s), 's-tengah', i === tengah.length - 1 && tengah.length > 1 ? '+' : ''); }); out += '<span class="s-garis"></span>'; }
  const lebarTanya = kosong || Math.max(...baris.map((s) => s.length));
  out += h == null ? isiBaris('?'.repeat(lebarTanya), 's-tanya') : isiBaris(h, 's-hasil');
  const label = `${baris.join(` ${op} `)}${h == null ? '' : ` = ${h}`}`;
  return `<span class="susun" style="--kol:${kol}" role="img" aria-label="${label}" data-baca="${label}">${out}</span>`;
}

/** Teks polos untuk dibacakan: pecahan, pangkat, dan simbol diucapkan dengan benar. */
export function teksBaca(html) {
  const d = document.createElement('div'); d.innerHTML = html;
  d.querySelectorAll('[data-baca]').forEach((e) => { e.replaceWith(' ' + e.dataset.baca + ' '); });
  d.querySelectorAll('svg,[aria-hidden]').forEach((e) => e.remove()); d.querySelectorAll('br').forEach((e) => e.replaceWith('. '));
  return d.textContent.replace(/−/g, ' kurang ').replace(/×/g, ' kali ').replace(/÷/g, ' bagi ').replace(/(\d) : (?=\d)/g, '$1 banding ').replace(/ \+ /g, ' tambah ').replace(/ = \?/g, ' sama dengan berapa')
    .replace(/ = /g, ' sama dengan ').replace(/(\d)\.(\d{3})/g, '$1$2').replace(/[_…]+/g, ' titik titik ').replace(/\s+/g, ' ').trim();
}
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
