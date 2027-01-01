// Titik masuk: membaca nama rute di alamat (#kelas-3), menampilkan halamannya, dan merawat kepala serta kaki situs.
import { KONFIG, tautanTanya } from './konfig.js';
import { $, aman, rp } from './alat.js';
import { ikon, jejak, kancil } from './gambar.js';
import { diam } from './suara.js';
import { hidupkan } from './hidup.js';
import { sapu } from './gerak.js';
import { semuaSesi, isiSesi } from './sesi.js';
import { beranda, tentang } from './tampil/beranda.js';
import { mulai as mulaiBelajar, gantiKelas, mulaiKelas } from './tampil/mulai.js';
import { berakun, berjualan, pengguna, aksesBerlaku, babTerbuka, ujianTerbuka, perbarui, terimaTautan } from './akun.js';
import { cariBab } from './kurikulum.js';
import { akses, bayar, akun, pengelola, pengunjung, terkunci, aturTautan } from './tampil/akun.js';
import { dialog, pesan } from './ui.js';
import { petaKelas, halamanKelas, halamanTka } from './tampil/kelas.js';
import { halamanBab } from './tampil/bab.js';
import { ringkasan } from './tampil/ringkasan.js';
import { misi, latihan } from './tampil/misi.js';
import { prKancil } from './tampil/pr.js';
import { ujianBab, sumatif, tka } from './tampil/ujian.js';
import { rapor, raporKiriman } from './tampil/rapor.js';
import { daftarTujuan, halamanTujuan, halamanSas } from './tampil/tujuan.js';
import { paspor } from './tampil/paspor.js';
import { album } from './tampil/album.js';
import { galeriLab, halamanLab } from './tampil/lab.js';
import { lembar } from './tampil/lembar.js';
import { pendamping, bantuan, privasi, syarat } from './tampil/info.js';
import { bakso } from './adegan-promo.js';

/** Bab 1 tiap mata pelajaran terbuka untuk semua. Sisanya butuh akses bila situs ini memakai akun. */
const jaga = (f) => (id, ...x) => { const b = cariBab(id); return b && !babTerbuka(b) ? terkunci(b.judul, `#bab-${id}`) : f(id, ...x); };
const jagaUjian = (judul, pulang, f) => (...x) => (ujianTerbuka() ? f(...x) : terkunci(judul, pulang(...x)));
const RUTE = [
  [/^(?:beranda)?$/, beranda], [/^tentang$/, tentang], [/^mulai$/, mulaiBelajar], [/^mulai-kelas$/, gantiKelas], [/^mulai-(\d)$/, (k) => mulaiKelas(+k)], [/^kelas$/, petaKelas], [/^kelas-(\d)$/, (k) => halamanKelas(+k)], [/^mapel-(\d)-([a-z]+)$/, (k, m) => halamanKelas(+k, m)],
  [/^bab-(\d-[a-z]+-\d+)$/, halamanBab], [/^ringkasan-(\d-[a-z]+-\d+)$/, jaga(ringkasan)], [/^misi-(\d-[a-z]+-\d+)-(\d+)$/, jaga((b, n) => misi(b, +n))], [/^latihan$/, latihan],
  [/^pr-(\d-[a-z]+-\d+)$/, jaga(prKancil)], [/^ujian-(\d-[a-z]+-\d+)$/, jaga(ujianBab)], [/^sumatif-(\d)-([a-z]+)-(sts|sas)(?:-([12]))?$/, jagaUjian('Latihan ujian', (k, m) => `#mapel-${k}-${m}`, (k, m, j, s) => sumatif(+k, m, j, +(s || 0)))],
  [/^tka$/, halamanTka], [/^tka-([69])-(mtk|bindo)$/, jagaUjian('Latihan TKA', () => '#tka', (k, m) => tka(+k, m))],
  [/^lab$/, galeriLab], [/^lab-([a-z]+)$/, halamanLab], [/^rapor$/, rapor], [/^rapor-([\w-]+)$/, raporKiriman], [/^tujuan$/, daftarTujuan], [/^tujuan-([a-z-]+)$/, halamanTujuan], [/^siap-sas-([1-9])(?:-([12]))?$/, (k, s) => halamanSas(+k, s ? +s : undefined)], [/^album$/, album], [/^paspor$/, () => paspor()], [/^paspor-(\d)$/, (k) => paspor(+k)], [/^lembar-(\d-[a-z]+-\d+)$/, jaga(lembar)],
  [/^pendamping$/, pendamping], [/^bantuan$/, bantuan], [/^privasi$/, privasi], [/^syarat$/, syarat],
  [/^akses$/, akses], [/^bayar-(1b|6b|12b)$/, bayar], [/^akun$/, akun], [/^pengelola$/, pengelola], [/^pengunjung$/, pengunjung],
];
const hilang = () => ({ judul: 'Halaman tidak ditemukan', html: `<section class="pita buih"><div class="hasil">${kancil('pikir')}<h1>Jejaknya hilang di sini</h1><p>Halaman yang kamu cari tidak ada. Mungkin alamatnya salah ketik.</p><p class="baris"><a class="tb" href="#kelas">Pilih kelas</a><a class="tb kedua" href="#beranda">Ke beranda</a></p></div></section>` });

const utama = $('main');
// Kepala situs hanya nama dan tombol Masuk. Di halaman lab namanya ikut hilang supaya anak fokus.
$('.situs').innerHTML = `<a class="merek" href="#beranda"><span>${jejak(26)}</span><span>${KONFIG.nama}</span></a>${berakun ? '<a class="masuk" href="#akun"></a>' : ''}`;
$('.kaki').innerHTML = `<p>${KONFIG.pemilik ? `${aman(KONFIG.pemilik)}. ` : ''}${berjualan ? '' : 'Kemajuan belajar tersimpan di perangkat ini.'}${KONFIG.kontak ? ` Hubungi: ${aman(KONFIG.kontak)}.` : ''}${KONFIG.tanya ? ` <a href="${tautanTanya(`Halo ${KONFIG.pemilik}, saya mau tanya tentang ${KONFIG.nama}.`)}" target="_blank" rel="noopener">Tanya lewat WhatsApp</a>` : ''}</p><nav aria-label="Menu bawah"><a href="#mulai">Belajar</a><a href="#rapor">Rapor</a><a href="#pendamping">Orang tua dan guru</a><a href="#bantuan">Bantuan</a><a href="#privasi">Privasi</a>${berakun ? '<a href="#syarat">Syarat</a>' : ''}<a href="#akses">Harga</a><claude-comment></claude-comment><claude-share></claude-share></nav>`;

// Tombol tanya melayang hanya di halaman untuk orang tua, tidak di halaman belajar anak.
const TANYA_DI = /^(|beranda|tentang|akses|bayar.*|pendamping|bantuan)$/, tanya = document.createElement('a');
if (KONFIG.tanya) { Object.assign(tanya, { className: 'tanya-wa', target: '_blank', rel: 'noopener', href: tautanTanya(`Halo ${KONFIG.pemilik}, saya mau tanya tentang ${KONFIG.nama}.`), innerHTML: `${ikon('obrol', 26)}<span>Tanya via WA</span>` }); $('.kaki').append(tanya); }
// Pita kecil yang selalu ada di bawah, kecuali saat anak sedang belajar, di halaman pembayaran, dan untuk yang sudah berlangganan.
const PITA_TIDAK = /^(lab-|misi|latihan|pr-|ujian|sumatif|tka-|ringkasan|lembar|akses|bayar|akun|pengelola|pengunjung|rapor-)/, pita = document.createElement('a');
Object.assign(pita, { className: 'pita-bakso', href: '#akses', innerHTML: `${bakso}<span><b>Seharga semangkuk bakso</b><small>${rp(KONFIG.paket[0].harga)} sebulan${berjualan ? ' untuk semua anak' : ', kini gratis'}</small></span><i>Lihat</i>` }); $('.kaki').append(pita);
// Di beranda, catatannya baru naik setelah gambar pembuka terlewati.
const aturPita = () => { const t = Boolean($('.awal', utama)) && scrollY < innerHeight * 0.5; pita.classList.toggle('turun', t); tanya.classList.toggle('turun', t); }; addEventListener('scroll', aturPita, { passive: true });
const tulisMasuk = () => { const a = $('.masuk'); if (a) a.textContent = pengguna() ? 'Akun' : 'Masuk'; };
document.addEventListener('click', (e) => { if (e.target.closest('[data-lompat]')) { e.preventDefault(); utama.focus(); } });

let bersihkan = null, pertama = true;
const namaRute = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } };
export function tampil() {
  const nama = namaRute().replace(/[?&].*$/, ''); // Midtrans menempelkan keterangan di belakang alamat saat kembali
  if (/^comment-/.test(nama)) return;
  if (typeof bersihkan === 'function') bersihkan(); bersihkan = null; diam(); tulisMasuk();
  let v = null; for (const [pola, buat] of RUTE) { const c = nama.match(pola); if (c) { v = buat(...c.slice(1)); break; } }
  if (v?.pindah !== undefined) { location.replace('#' + v.pindah); return; }
  v ||= hilang();
  document.title = v.judul === KONFIG.nama ? KONFIG.nama : `${v.judul} · ${KONFIG.nama}`;
  document.body.classList.toggle('fokus', Boolean(v.fokus)); if (v.mapel) utama.dataset.mapel = v.mapel; else delete utama.dataset.mapel;
  document.body.classList.toggle('di-lab', /^lab-/.test(nama)); const promo = !v.fokus && !PITA_TIDAK.test(nama) && !(berjualan && aksesBerlaku()); pita.hidden = !promo; document.body.classList.toggle('berpita', promo);
  tanya.hidden = Boolean(v.anak) || !TANYA_DI.test(nama);
  utama.innerHTML = v.html; window.scrollTo(0, 0);
  const lepasHalaman = v.pasang?.(utama), tidurkan = hidupkan(utama); bersihkan = () => { lepasHalaman?.(); tidurkan(); }; aturPita();
  if (!pertama) sapu();
  if (!pertama) { const j = $('h1', utama); if (j && !v.fokusSendiri) { j.tabIndex = -1; j.focus({ preventScroll: true }); } }
  pertama = false;
}
window.addEventListener('hashchange', tampil);
document.addEventListener('jk:ulang', tampil);

/** Masa akses diperiksa ulang saat situs dibuka. Halaman hanya digambar lagi bila statusnya berubah. */
const segarkan = () => { if (!berakun || !pengguna()) return; const l = aksesBerlaku(); perbarui().then(() => { if (aksesBerlaku() !== l) tampil(); }).catch(() => {}); };
const tautan = terimaTautan((email) => dialog({ judul: 'Masuk ke akun ini?', isi: `<p>Tautan ini untuk akun <b>${aman(email)}</b>. Lanjutkan hanya kalau itu emailmu.</p>`, tombol: [{ teks: 'Ya, ini emailku', nilai: true }, { teks: 'Bukan', nilai: null }] }));
if (tautan?.galat) aturTautan(tautan);
tautan?.jadi?.then((ya) => { if (!ya) return; aturTautan(tautan); pesan('Kamu sudah masuk.'); if (location.hash === '#akun') tampil(); else location.hash = '#akun'; }).catch((e) => pesan(e.message));
const mulai = (d) => { if (d?.sesi) isiSesi(d.sesi); tampil(); if (!tautan) segarkan(); };
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ sesi: semuaSesi() }));
if (hot?.ready) hot.ready(mulai); else mulai(hot?.data ?? {});
// Mode luring hanya untuk versi yang dipasang di server sendiri. Versi satu berkas tidak punya manifest dan tidak membutuhkannya.
if (window.self === window.top && $('link[rel=manifest]') && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch { /* tanpa mode luring pun tetap jalan */ } }
