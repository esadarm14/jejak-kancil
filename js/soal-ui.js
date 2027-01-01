// Satu soal di layar: menampilkan, membaca jawaban, menandai hasilnya, dan menggambar rute penjelasan.
import { $, $$, aman, n, bacaAngka, teksBaca } from './alat.js';
import { ikon, jejak } from './gambar.js';
import { h } from './ui.js';
import { ucapkan, bisaBicara, diam, bunyi } from './suara.js';
import { suaraNyala } from './simpan.js';
import { bacakan, hentikan } from './suara-guru.js';
import { ucapanSoal, ucapKeping, ucapOpsi } from './soal/ucapan.js';

const polos = (t) => String(t).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const tulis = (q, x) => (q.fmt === 'n' && typeof x === 'number' ? n(x) : String(x));
/** Satuan di depan dan di belakang kotak isian, dibaca dari tulisan kuncinya: "Rp5.000" atau "12 cm²". */
export function satuan(q) { const m = polos(q.kunciTeks).match(/^(Rp)?\s*[−-]?[\d.,]+\s*(.*)$/); return m ? [m[1] || '', m[2] || ''] : ['', '']; }

/** Potongan untuk dibacakan: bagian ber-lang="en" memakai suara Inggris, sisanya suara Indonesia. */
export function bagianUcap(html) {
  const d = document.createElement('div'); d.innerHTML = html; const out = [];
  const tambah = (t, b) => { const l = out[out.length - 1]; if (l && l.b === b) l.t += t; else out.push({ t, b }); };
  const telusur = (e, b) => e.childNodes.forEach((x) => { if (x.nodeType === 3) tambah(aman(x.textContent), b); else if (x.nodeType === 1) { const c = x.lang ? (x.lang.startsWith('en') ? 'en-US' : 'id-ID') : b; if (x.querySelector('[lang]')) telusur(x, c); else tambah(x.outerHTML, c); } });
  telusur(d, 'id-ID');
  return out.map(({ t, b }) => ({ teks: b === 'en-US' ? teksBaca(t.replace(/_{2,}/g, ' ... ')).replace(/ titik titik /g, ', ') : teksBaca(t), bahasa: b })).filter((x) => /[\p{L}\p{N}]/u.test(x.teks));
}

// ---------- Menampilkan ----------
function badan(q) {
  if (q.tipe === 'pg') {
    const t = q.opsi.map((o) => polos(o.teks)), p = Math.max(...t.map((x) => x.length)), kata = Math.max(...t.flatMap((x) => x.split(/\s+/)).map((x) => x.length)), tiga = q.opsi.length === 3;
    const kelas = p > 17 || kata > 11 || (tiga && p > 6) ? 'panjang' : tiga ? 'tiga' : '';
    return `<fieldset class="pilihan ${kelas}"><legend class="tersembunyi">Pilih satu jawaban</legend>${q.opsi.map((o, i) => `<label class="opsi"><input type="radio" name="j" value="${i}"><span>${o.teks}</span></label>`).join('')}</fieldset>`;
  }
  if (q.tipe === 'isian') {
    const [a, b] = satuan(q), tombol = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
    return `<div class="ketik">${a ? `<span>${a}</span>` : ''}<label class="tersembunyi" for="ketikan">Ketik jawabanmu</label><input id="ketikan" name="j" type="text" inputmode="none" autocomplete="off" maxlength="13">${b ? `<span>${b}</span>` : ''}</div>
<div class="papan-angka" role="group" aria-label="Papan angka">${tombol.map((t) => `<button type="button" data-k="${t}">${t}</button>`).join('')}${q.negatif ? '<button type="button" data-k="−" aria-label="minus">−</button>' : '<button type="button" data-k="," aria-label="koma">,</button>'}<button type="button" data-k="hapus" aria-label="Hapus satu angka">${ikon('kembali', 24)}</button></div>`;
  }
  if (q.tipe === 'bs') return `<div class="bs">${q.baris.map((b, i) => `<fieldset data-baris="${i}"><legend class="tersembunyi">Pernyataan ${i + 1}</legend><div class="nyata">${b.teks}</div><div class="duo"><label class="opsi"><input type="radio" name="b${i}" value="1"><span>Benar</span></label><label class="opsi"><input type="radio" name="b${i}" value="0"><span>Salah</span></label></div></fieldset>`).join('')}</div>`;
  return `<div class="susunan${q.rapat ? ' rapat' : ''}"><div class="tempat" role="group" aria-label="Susunanmu"></div><div class="sisa" role="group" aria-label="Kepingan yang belum dipakai"></div><p class="tersembunyi" role="status"></p></div>`;
}
/** Soal lengkap sebagai formulir. idForm dipakai tombol Periksa yang letaknya di luar formulir. */
export function htmlSoal(q, { besar = false, idForm = 'jawab', suara = true, bersuara = false } = {}) {
  const alat = bersuara ? `<div class="alat"><button type="button" class="tb dengar-kancil" data-ulang-ucap>${ikon('suara', 26)}${bersuara.otomatis === false ? 'Dengarkan' : 'Dengar lagi'}</button></div>` : suara && bisaBicara() ? `<div class="alat"><button type="button" class="tb" data-ucap="biasa">${ikon('suara', 20)}Dengarkan</button><button type="button" class="tb" data-ucap="pelan">Pelan-pelan</button></div>` : '';
  return `<form class="soal${besar ? ' besar' : ''}" id="${idForm}" novalidate><div class="tanya" tabindex="-1">${q.tanya}</div>${q.gambar ? `<div class="gambar">${q.gambar}</div>` : ''}${alat}${badan(q)}</form>`;
}

// ---------- Membaca jawaban ----------
/** Jawaban saat ini, atau null bila belum lengkap. */
export function jawaban(form, q) {
  if (q.tipe === 'pg') { const x = $('input[name=j]:checked', form); return x ? Number(x.value) : null; }
  if (q.tipe === 'isian') { const x = bacaAngka($('input[name=j]', form).value); return Number.isNaN(x) ? null : x; }
  if (q.tipe === 'bs') { const l = q.baris.map((_, i) => $(`input[name=b${i}]:checked`, form)?.value); return l.includes(undefined) ? null : l.map((x) => x === '1'); }
  const s = form.susunan || []; return s.length === q.acak.length ? s.map((i) => q.acak[i]) : null;
}
/** Menulis kembali jawaban yang tersimpan (dipakai ujian saat berpindah nomor). */
export function isikan(form, q, j) {
  if (j == null) return;
  if (q.tipe === 'pg') { const x = $(`input[name=j][value="${j}"]`, form); if (x) x.checked = true; }
}
/** Kancil membacakan soal dan pilihannya. Yang sedang dibaca disorot. Pilihan yang diketuk ikut disebutkan. */
function pasangSuara(form, q, cara) {
  const sorot = (ke) => { $$('.disebut', form).forEach((x) => x.classList.remove('disebut')); if (ke >= 0) (q.tipe === 'bs' ? $(`[data-baris="${ke}"]`, form) : $$('.opsi', form)[ke])?.classList.add('disebut'); };
  const B = ucapanSoal(q), baca = (L = B) => bacakan(L, { saat: (k) => sorot(L[k]?.ke ?? -1), selesai: () => sorot(-1) });
  form.addEventListener('click', (e) => { if (e.target.closest('[data-ulang-ucap]')) return baca(); const k = e.target.closest('[data-pasang]'); if (k && !form.classList.contains('terkunci')) { const p = ucapKeping(q, q.acak[k.dataset.pasang]); if (p && cara.semua && (cara.selalu || suaraNyala())) bacakan([{ p }]); else hentikan(); } }, true);
  form.addEventListener('change', (e) => { sorot(-1); if (q.tipe === 'pg' && cara.semua && (cara.selalu || suaraNyala())) bacakan([{ p: ucapOpsi(q, q.opsi[e.target.value]) }]); else hentikan(); });
  form.addEventListener('submit', () => sorot(-1)); if (cara.otomatis !== false && (cara.selalu || suaraNyala())) baca(cara.semua ? B : B.slice(0, 1));
}
export function pasangSoal(form, q, saatUbah = () => {}, { bersuara = false } = {}) {
  if (bersuara) pasangSuara(form, q, bersuara);
  const lapor = () => saatUbah(jawaban(form, q) !== null);
  form.addEventListener('change', () => { bunyi.langkah(); lapor(); });
  form.addEventListener('click', (e) => { const u = e.target.closest('[data-ucap]'); if (u) { const daftar = bagianUcap(q.tanya); if (q.tipe === 'bs') daftar.push(...q.baris.flatMap((b, i) => [{ teks: `Pernyataan ${i + 1}.`, bahasa: 'id-ID' }, ...bagianUcap(b.teks)])); ucapkan(daftar, { pelan: u.dataset.ucap === 'pelan' }); } });
  if (q.tipe === 'isian') {
    const k = $('input[name=j]', form);
    k.addEventListener('input', () => { const bersih = k.value.replace(/[^\d.,−-]/g, ''); if (bersih !== k.value) k.value = bersih; lapor(); });
    $('.papan-angka', form).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || k.disabled) return; const t = b.dataset.k; if (t === 'hapus') k.value = k.value.slice(0, -1); else if (t === '−') k.value = /^[−-]/.test(k.value) ? k.value.slice(1) : '−' + k.value; else if (k.value.length < 13 && !(t === ',' && (!k.value || k.value.includes(',')))) k.value += t; lapor(); });
    if (matchMedia('(pointer: fine)').matches) k.focus({ preventScroll: true });
  }
  if (q.tipe === 'urut') {
    form.susunan = [];
    const gbr = (fokus) => {
      const s = form.susunan, keping = (i, ke) => `<button type="button" class="keping" data-${ke}="${i}">${aman(tulis(q, q.acak[i]))}</button>`;
      $('.tempat', form).innerHTML = s.map((i) => keping(i, 'lepas')).join('') || `<span class="petunjuk">Ketuk kepingan di bawah, mulai dari yang pertama.</span>`;
      $('.sisa', form).innerHTML = q.acak.map((_, i) => (s.includes(i) ? '' : keping(i, 'pasang'))).join('');
      $('[role=status]', form).textContent = s.length ? 'Susunan: ' + s.map((i) => tulis(q, q.acak[i])).join(' ') : '';
      if (fokus) ($('.sisa .keping', form) || $('.tempat .keping:last-child', form))?.focus({ preventScroll: true });
      lapor();
    };
    $('.susunan', form).addEventListener('click', (e) => { const b = e.target.closest('.keping'); if (!b || form.classList.contains('terkunci')) return; if (b.dataset.pasang) form.susunan.push(Number(b.dataset.pasang)); else form.susunan = form.susunan.filter((i) => i !== Number(b.dataset.lepas)); bunyi.langkah(); gbr(e.detail === 0); });
    gbr();
  }
  lapor();
}

// ---------- Menandai hasil ----------
const tanda = (benar, teks) => `<span class="tanda">${ikon(benar ? 'centang' : 'tutup', 26)}<span class="tersembunyi">${teks}</span></span>`;
export function tandai(form, q, jawab, hasil) {
  form.classList.add('terkunci'); diam();
  if (q.tipe === 'pg') $$('.opsi', form).forEach((o, i) => { if (q.opsi[i].benar) { o.classList.add('ya'); o.insertAdjacentHTML('beforeend', tanda(true, 'jawaban benar')); } else if (i === jawab) { o.classList.add('tidak'); o.insertAdjacentHTML('beforeend', tanda(false, 'jawabanmu, belum tepat')); } });
  if (q.tipe === 'isian') $('input[name=j]', form).classList.add(hasil.benar ? 'ya' : 'tidak');
  if (q.tipe === 'bs') $$('fieldset[data-baris]', form).forEach((f, i) => { const ok = hasil.hasil[i], b = q.baris[i], op = $$('.opsi', f), pilih = jawab[i] ? 0 : 1; op[pilih].classList.add(ok ? 'ya' : 'tidak'); f.append(h(`<p class="jelas">${ok ? `<b>Tepat.</b>` : `<b>Belum tepat, ini ${b.benar ? 'benar' : 'salah'}.</b>`} ${ok && b.benar ? '' : b.jelas}</p>`)); });
  if (q.tipe === 'urut') $('.tempat', form).classList.add(hasil.benar ? 'ya' : 'tidak');
  $$('input', form).forEach((x) => { x.disabled = true; }); $$('.keping', form).forEach((x) => { x.disabled = true; });
}

// ---------- Rute penjelasan ----------
const kunciTampil = (q) => (q.tipe === 'urut' ? q.urutan.map((x) => aman(tulis(q, x))).join(q.rapat ? '' : q.fmt === 'n' ? ', ' : ' ') : q.kunciTeks);
export const jawabTampil = (q, jawab) => (jawab == null ? 'belum dijawab' : q.tipe === 'pg' ? q.opsi[jawab].teks : q.tipe === 'isian' ? satuan(q)[0] + n(jawab) + (satuan(q)[1] ? ' ' + satuan(q)[1] : '') : q.tipe === 'urut' ? jawab.map((x) => aman(tulis(q, x))).join(q.rapat ? '' : q.fmt === 'n' ? ', ' : ' ') : '');
/** Langkah-langkah sebagai jalan. hasil.belok = nomor langkah tempat jawaban keliru bercabang. */
export function rute(q, hasil, jawab, siapa = '') {
  if (!q.langkah?.length || q.tipe === 'bs') return '';
  const akhir = q.langkah.length - 1, b = hasil.benar || !Number.isInteger(hasil.belok) ? -1 : Math.min(hasil.belok, akhir), tahu = hasil.benar || b >= 0;
  const li = q.langkah.map((t, i) => {
    const sampai = i === akhir && b !== akhir, kelas = sampai ? 'sampai' : i === b ? 'belok' : b >= 0 && i > b ? 'belum' : '';
    const tandanya = sampai ? ikon('bendera', 22) : i === b ? ikon('tutup', 24) : tahu && (b < 0 || i < b) ? ikon('centang', 24) : jejak(22);
    return `<li class="${kelas}"><span class="titik">${tandanya}</span><div class="teks">${t}</div>${i === b ? `<div class="cabang"><b>Di sini ${siapa || 'kamu'} berbelok</b>${hasil.jelas}<br><span class="buntu">${ikon('tutup', 18)}<span>${siapa ? `Jawaban ${siapa}` : 'Jawabanmu'}: ${jawabTampil(q, jawab)}</span></span></div>` : ''}</li>`;
  });
  if (b === akhir) li.push(`<li class="sampai"><span class="titik">${ikon('bendera', 22)}</span><div class="teks">Jawaban yang benar: ${kunciTampil(q)}</div></li>`);
  return `${q.bahas ? `<div class="bahas">${q.bahas}</div>` : ''}<ol class="rute">${li.join('')}</ol>`;
}
const URUT = ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima', 'keenam'];
export function penjelasan(q, hasil, jawab, { gerak = true } = {}) {
  if (q.tipe === 'bs') return '';
  if (hasil.benar) return `<details class="penjelasan"><summary class="taut">Lihat langkahnya</summary>${rute(q, hasil, jawab)}</details>`;
  const tahu = Number.isInteger(hasil.belok);
  return `<section class="penjelasan${gerak ? ' gerak' : ''}" aria-label="Penjelasan"><h2>Kita cari letak salahnya</h2><p>${tahu ? `Dari jawabanmu, kelirunya tampak di langkah ${URUT[Math.min(hasil.belok, q.langkah.length - 1)] || hasil.belok + 1}.` : hasil.jelas}</p>${rute(q, hasil, jawab)}</section>`;
}
/** Tombol untuk mendengar kalimat Inggris yang lengkap; hanya setelah dijawab karena memuat kuncinya. */
export const dengarJawaban = (q, rekaman) => (q.ucap && (rekaman || bisaBicara()) ? `<button type="button" class="tb kecil kedua" data-ucap-en="${aman(q.ucap)}">${ikon('suara', 20)}Dengarkan ucapannya</button>` : '');
