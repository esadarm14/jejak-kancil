// Lembar latihan untuk dicetak: soal di depan, kunci dan langkahnya di halaman terpisah.
import { KONFIG } from '../konfig.js';
import { $, $$, aman } from '../alat.js';
import { ikon } from '../gambar.js';
import { KELAS, namaMapel, cariBab } from '../kurikulum.js';
import { buatMisi } from '../soal/mesin.js';
import { satuan } from '../soal-ui.js';
import { dalamBingkai, ombak, remah, unduh, pesan } from '../ui.js';

const H = 'ABCD', polos = (t) => String(t).replace(/<[^>]+>/g, '');
function butir(q) {
  const g = q.gambar ? `<div class="g">${q.gambar}</div>` : '';
  if (q.tipe === 'pg') return `<li><div class="t">${q.tanya}</div>${g}<div class="o${Math.max(...q.opsi.map((o) => polos(o.teks).length)) > 16 ? ' panjang' : ''}">${q.opsi.map((o, i) => `<span>${H[i]}. ${o.teks}</span>`).join('')}</div></li>`;
  if (q.tipe === 'isian') { const [a, b] = satuan(q); return `<li><div class="t">${q.tanya}</div>${g}<div>Jawab: ${a} ______________ ${b}</div></li>`; }
  if (q.tipe === 'bs') return `<li><div class="t">Tulis B kalau benar, S kalau salah.</div>${q.baris.map((b) => `<div>(____) ${b.teks}</div>`).join('')}</li>`;
  return `<li><div class="t">${q.tanya}</div><div>${q.acak.map((x) => (q.fmt === 'n' ? x.toLocaleString('id-ID') : aman(x))).join(' / ')}</div><div>Jawab: ______________________________</div></li>`;
}
function kuncinya(q) {
  if (q.tipe === 'bs') return `<li><b>${q.baris.map((b) => (b.benar ? 'B' : 'S')).join(', ')}</b></li>`;
  const j = q.tipe === 'pg' ? `${H[q.opsi.findIndex((o) => o.benar)]}. ${q.kunciTeks}` : q.tipe === 'isian' ? q.kunciTeks : q.urutan.map((x) => (q.fmt === 'n' ? x.toLocaleString('id-ID') : aman(x))).join(q.rapat ? '' : q.fmt === 'n' ? ', ' : ' ');
  return `<li><b>${j}</b><div>${q.langkah.slice(0, 3).join(' ')}</div></li>`;
}
/** Isi lembar sebagai HTML. ringkas = cuplikan kecil untuk beranda. */
export function isiLembar(b, { jumlah, benih, kunci = true, ringkas = false }) {
  const S = buatMisi(b.isi, jumlah, benih, 'campur');
  if (ringkas) return `<div style="font-size:14px;line-height:1.45"><b>${b.judul}</b><div style="display:flex;gap:20px;margin:4px 0 10px;border-bottom:2px solid;padding-bottom:6px"><span>Nama: ____________</span><span>Tanggal: ________</span></div><ol style="display:grid;grid-template-columns:1fr 1fr;gap:12px 18px">${S.map((q, i) => `<li><b>${i + 1}. ${q.tipe === 'bs' ? 'Tulis B kalau benar, S kalau salah.' : q.tanya}</b><br>${q.tipe === 'pg' ? q.opsi.map((o, k) => `<span style="display:inline-block;margin-right:12px">${H[k]}. ${o.teks}</span>`).join('') : q.tipe === 'bs' ? q.baris.slice(0, 2).map((x) => `(__) ${x.teks}`).join('<br>') : 'Jawab: ____________'}</li>`).join('')}</ol></div>`;
  return `<div class="lembar"><div class="kop"><div><h2>${b.judul}</h2><p>${namaMapel(b.mapel, b.kelas)}, ${KELAS[b.kelas].nama}. ${S.length} soal.</p><p>${aman(KONFIG.pemilik || KONFIG.nama)}</p></div><div class="diri"><span>Nama:</span><span>Tanggal:</span></div></div><ol class="butir">${S.map(butir).join('')}</ol>${kunci ? `<div class="kunci"><h2>Kunci jawaban: ${b.judul}</h2><ol class="butir" style="margin-top:14px">${S.map(kuncinya).join('')}</ol></div>` : ''}</div>`;
}
/** Berkas HTML mandiri: aturan tampilan ikut disalin supaya bisa dibuka dan dicetak di mana saja. */
function berkas(b, isi) {
  const aturan = [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules]; } catch { return []; } }).map((r) => r.cssText).filter((t) => !t.startsWith('@font-face')).join('\n');
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${aman(b.judul)}</title><style>${aturan.replace(/<\//g, '<\\/')}\nbody{background:#fff;display:block}main{display:block}.cetak{padding:20px}</style></head><body><main><section class="cetak"><p class="tak-cetak" style="padding:12px 0"><button class="tb" onclick="print()">Cetak</button></p>${isi}</section></main></body></html>`;
}
/** Pilihan jumlah soal yang benar-benar bisa dipenuhi bab ini tanpa soal kembar. */
export const pilihanJumlah = (b) => { const ada = Math.min(...[1, 777, 12345].map((x) => buatMisi(b.isi, 20, x, 'campur').length)); return [10, 15, 20].filter((x) => x === 10 || x <= ada); };
export function lembar(id) {
  const b = cariBab(id); if (!b) return null;
  const O = { jumlah: 10, kunci: true, benih: Math.floor(Math.random() * 2 ** 31) + 1 };
  const html = `<section class="panji tak-cetak" style="background:var(--m)">${remah([[b.judul, `#bab-${id}`], ['Lembar latihan']])}<div><h1>Lembar latihan</h1><p>${b.judul}, ${namaMapel(b.mapel, b.kelas)} ${KELAS[b.kelas].nama}. ${dalamBingkai ? 'Unduh berkasnya, buka di peramban, lalu cetak.' : 'Atur isinya, lalu cetak atau simpan sebagai PDF.'}</p></div></section>
<section class="pita buih cetak">${ombak('var(--buih)')}<div class="baris tak-cetak" style="margin-bottom:22px;align-items:end;gap:18px"><fieldset><legend style="font-weight:700;margin-bottom:6px">Jumlah soal</legend><div class="saring" style="margin:0">${pilihanJumlah(b).map((x) => `<button type="button" data-n="${x}" aria-pressed="${x === O.jumlah}">${x} soal</button>`).join('')}</div></fieldset><fieldset><legend style="font-weight:700;margin-bottom:6px">Kunci jawaban</legend><div class="saring" style="margin:0"><button type="button" data-k="1" aria-pressed="true">Dengan kunci</button><button type="button" data-k="0" aria-pressed="false">Tanpa kunci</button></div></fieldset><button type="button" class="tb kedua" data-acak>${ikon('ulang', 20)}Soal lain</button><button type="button" class="tb" data-cetak>${ikon(dalamBingkai ? 'unduh' : 'cetak', 20)}${dalamBingkai ? 'Unduh lembar' : 'Cetak'}</button></div><div data-lembar style="display:contents"></div></section>`;
  return { judul: `Lembar ${b.judul}`, mapel: b.mapel, html, pasang(el) {
    const wadah = $('[data-lembar]', el), gbr = () => { wadah.innerHTML = isiLembar(b, O); };
    $$('[data-n]', el).forEach((t) => t.addEventListener('click', () => { O.jumlah = Number(t.dataset.n); $$('[data-n]', el).forEach((x) => x.setAttribute('aria-pressed', x === t)); gbr(); }));
    $$('[data-k]', el).forEach((t) => t.addEventListener('click', () => { O.kunci = t.dataset.k === '1'; $$('[data-k]', el).forEach((x) => x.setAttribute('aria-pressed', x === t)); gbr(); }));
    $('[data-acak]', el).addEventListener('click', () => { O.benih = Math.floor(Math.random() * 2 ** 31) + 1; gbr(); pesan('Soalnya sudah diganti.'); });
    $('[data-cetak]', el).addEventListener('click', async () => { if (!dalamBingkai) return window.print(); if (await unduh(`lembar-${id}.html`, berkas(b, wadah.innerHTML), 'text/html')) pesan('Berkas tersimpan. Buka lalu cetak dari sana.'); });
    gbr();
  } };
}
