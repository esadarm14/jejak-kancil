// Titik masuk: membaca nama rute di alamat (#kelas-3), menampilkan halamannya, dan merawat kepala serta kaki situs.
import { KONFIG } from './konfig.js';
import { $, $$, aman } from './alat.js';
import { ikon, jejak, kancil } from './gambar.js';
import { profil, saatBerubah } from './simpan.js';
import { diam } from './suara.js';
import { hidupkan } from './hidup.js';
import { sapu } from './gerak.js';
import { semuaSesi, isiSesi } from './sesi.js';
import { beranda } from './tampil/beranda.js';
import { petaKelas, halamanKelas } from './tampil/kelas.js';
import { halamanBab } from './tampil/bab.js';
import { ringkasan } from './tampil/ringkasan.js';
import { misi, latihan } from './tampil/misi.js';
import { prKancil } from './tampil/pr.js';
import { ujianBab, sumatif } from './tampil/ujian.js';
import { rapor } from './tampil/rapor.js';
import { paspor } from './tampil/paspor.js';
import { galeriLab, halamanLab } from './tampil/lab.js';
import { lembar } from './tampil/lembar.js';
import { pendamping, bantuan, privasi } from './tampil/info.js';
import { bukaProfil } from './tampil/profil.js';

const RUTE = [
  [/^(?:beranda)?$/, beranda], [/^kelas$/, petaKelas], [/^kelas-(\d)$/, (k) => halamanKelas(+k)], [/^mapel-(\d)-([a-z]+)$/, (k, m) => halamanKelas(+k, m)],
  [/^bab-(\d-[a-z]+-\d+)$/, halamanBab], [/^ringkasan-(\d-[a-z]+-\d+)$/, ringkasan], [/^misi-(\d-[a-z]+-\d+)-(\d+)$/, (b, n) => misi(b, +n)], [/^latihan$/, latihan],
  [/^pr-(\d-[a-z]+-\d+)$/, prKancil], [/^ujian-(\d-[a-z]+-\d+)$/, ujianBab], [/^sumatif-(\d)-([a-z]+)-(sts|sas)$/, (k, m, j) => sumatif(+k, m, j)],
  [/^lab$/, galeriLab], [/^lab-([a-z]+)$/, halamanLab], [/^rapor$/, rapor], [/^paspor$/, () => paspor()], [/^paspor-(\d)$/, (k) => paspor(+k)], [/^lembar-(\d-[a-z]+-\d+)$/, lembar],
  [/^pendamping$/, pendamping], [/^bantuan$/, bantuan], [/^privasi$/, privasi],
];
const hilang = () => ({ judul: 'Halaman tidak ditemukan', html: `<section class="pita buih"><div class="hasil">${kancil('pikir')}<h1>Jejaknya hilang di sini</h1><p>Halaman yang kamu cari tidak ada. Mungkin alamatnya salah ketik.</p><p class="baris"><a class="tb" href="#kelas">Pilih kelas</a><a class="tb kedua" href="#beranda">Ke beranda</a></p></div></section>` });

const utama = $('main'), NAV = [['kelas', 'Pilih kelas', /^(kelas|mapel|bab|ringkasan|lembar)/], ['lab', 'Lab', /^lab/], ['paspor', 'Paspor', /^paspor/], ['rapor', 'Rapor', /^rapor/], ['pendamping', 'Orang tua dan guru', /^pendamping/]];
$('.situs').innerHTML = `<a class="merek" href="#beranda"><span>${jejak(26)}</span><span>${KONFIG.nama}</span></a><nav id="nav" aria-label="Menu utama">${NAV.map(([u, t]) => `<a href="#${u}">${t}</a>`).join('')}</nav><button class="siapa" type="button"></button><button class="tombol-menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="Buka menu">${ikon('menu', 26)}</button>`;
$('.kaki').innerHTML = `<p>${KONFIG.pemilik ? `${aman(KONFIG.pemilik)}. ` : ''}Kemajuan belajar disimpan di perangkat ini saja.${KONFIG.kontak ? ` Hubungi: ${aman(KONFIG.kontak)}.` : ''}${KONFIG.whatsapp ? ` <a href="https://wa.me/${KONFIG.whatsapp.replace(/\D/g, '').replace(/^0/, '62')}" target="_blank" rel="noopener">WhatsApp ${aman(KONFIG.whatsapp.replace(/(\d{4})(?=\d)/g, '$1-'))}</a>` : ''}</p><nav aria-label="Menu bawah"><a href="#bantuan">Bantuan</a><a href="#privasi">Privasi</a><a href="#pendamping">Orang tua dan guru</a><claude-comment></claude-comment><claude-share></claude-share></nav>`;

const tombolMenu = $('.tombol-menu'), nav = $('#nav');
const tutupMenu = () => { nav.classList.remove('buka'); tombolMenu.setAttribute('aria-expanded', 'false'); };
tombolMenu.addEventListener('click', () => { const b = nav.classList.toggle('buka'); tombolMenu.setAttribute('aria-expanded', String(b)); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('buka')) { tutupMenu(); tombolMenu.focus(); } });
document.addEventListener('click', (e) => { if (!e.target.closest('.situs')) tutupMenu(); if (e.target.closest('[data-lompat]')) { e.preventDefault(); utama.focus(); } });
const gambarSiapa = () => { const p = profil(); $('.siapa').innerHTML = `<span class="muka">${kancil('halo')}</span><span>${p.nama ? aman(p.nama) : 'Isi nama'}</span>`; $('.siapa').setAttribute('aria-label', p.nama ? `Profil: ${p.nama}. Ganti atau tambah profil` : 'Isi nama dan kelas'); };
$('.siapa').addEventListener('click', async () => { if (await bukaProfil()) tampil(); });
saatBerubah(gambarSiapa); gambarSiapa();

let bersihkan = null, pertama = true;
const namaRute = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } };
export function tampil() {
  const nama = namaRute();
  if (/^comment-/.test(nama)) return;
  if (typeof bersihkan === 'function') bersihkan(); bersihkan = null; diam(); tutupMenu();
  let v = null; for (const [pola, buat] of RUTE) { const c = nama.match(pola); if (c) { v = buat(...c.slice(1)); break; } }
  if (v?.pindah !== undefined) { location.replace('#' + v.pindah); return; }
  v ||= hilang();
  document.title = v.judul === KONFIG.nama ? KONFIG.nama : `${v.judul} · ${KONFIG.nama}`;
  document.body.classList.toggle('fokus', Boolean(v.fokus)); if (v.mapel) utama.dataset.mapel = v.mapel; else delete utama.dataset.mapel;
  $$('a', nav).forEach((a, i) => { if (NAV[i][2].test(nama)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  utama.innerHTML = v.html; window.scrollTo(0, 0);
  const lepasHalaman = v.pasang?.(utama), tidurkan = hidupkan(utama); bersihkan = () => { lepasHalaman?.(); tidurkan(); };
  if (!pertama) sapu();
  if (!pertama) { const j = $('h1', utama); if (j && !v.fokusSendiri) { j.tabIndex = -1; j.focus({ preventScroll: true }); } }
  pertama = false;
}
window.addEventListener('hashchange', tampil);
document.addEventListener('jk:ulang', tampil);

const mulai = (d) => { if (d?.sesi) isiSesi(d.sesi); tampil(); };
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ sesi: semuaSesi() }));
if (hot?.ready) hot.ready(mulai); else mulai(hot?.data ?? {});
// Mode luring hanya untuk versi yang dipasang di server sendiri. Versi satu berkas tidak punya manifest dan tidak membutuhkannya.
if (window.self === window.top && $('link[rel=manifest]') && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch { /* tanpa mode luring pun tetap jalan */ } }
