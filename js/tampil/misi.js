// Misi lima soal. Jawaban yang keliru bisa diperbaiki lewat soal serupa sebelum lanjut.
import { KONFIG } from '../konfig.js';
import { $, aman, rp } from '../alat.js';
import { kancil, ikon, barisTimun } from '../gambar.js';
import { cariBab, misiBab } from '../kurikulum.js';
import { capBab, kelasSendiri, kemajuanBab } from '../maju.js';
import { capUntuk } from './paspor.js';
import { buatMisi, buatSoal, periksa } from '../soal/mesin.js';
import { htmlSoal, pasangSoal, jawaban, tandai, penjelasan, dengarJawaban } from '../soal-ui.js';
import { jejakMaju, tenang } from '../ui.js';
import { bunyi, ucapkan } from '../suara.js';
import { bacakan, hentikan, siapkanUcapan } from '../suara-guru.js';
import { LAIN, PUJIAN, caraSuara, inggris, ucapanHasil, ucapanSoal } from '../soal/ucapan.js';
import { percik } from '../gerak.js';
import { kabarStiker } from './album.js';
import { hitung } from '../hitung.js';
import { berjualan, aksesBerlaku } from '../akun.js';
import { data, catatSoal, catatMisi, catatCap, suaraNyala, aturSuara } from '../simpan.js';
import { ambilSesi, simpanSesi, hapusSesi } from '../sesi.js';

const BENAR = ['Tepat!', 'Betul!', 'Benar, jalannya lurus.', 'Mantap!', 'Tepat sekali!'];
const benihBaru = () => Math.floor(Math.random() * 2 ** 31) + 1;
/** Tiga timun bila semua soal akhirnya benar, dua bila paling sedikit tiga, satu karena sudah selesai. */
const hitungTimun = (hasil) => { const b = hasil.filter(Boolean).length; return b >= hasil.length ? 3 : b >= Math.ceil(hasil.length * 0.6) ? 2 : 1; };

/** Setelah misi pertama, orang tua diberi tahu apa gunanya dan berapa harganya. Hanya muncul sekali itu. */
const untukOrangTua = () => `<aside class="untuk-ortu"><h3>Untuk orang tua</h3><p>Jawaban yang keliru tercatat di Rapor, jadi terlihat bagian mana yang perlu diulang.${aksesBerlaku() ? '' : ` ${berjualan ? 'Semua bab terbuka dengan' : 'Sekarang semuanya gratis. Nanti'} ${rp(KONFIG.paket[0].harga)} sebulan untuk satu keluarga.`}</p><p class="baris"><a href="#rapor">Lihat Rapor</a>${aksesBerlaku() ? '' : '<a href="#akses">Lihat penawaran</a>'}</p></aside>`;
/** Mencatat misi yang tamat. Hasilnya kabar cap bila misi ini menamatkan babnya atau membuat capnya jadi emas, selain itu kosong. */
function tamatkan(b, no, timun) {
  const lama = capBab(b); catatMisi(b.id, no, timun); hitung('misi');
  const k = kemajuanBab(b), baru = k.selesai === k.total && catatCap(b.id), c = capBab(b);
  if (!baru && !(lama && !lama.emas && c.emas)) return '';
  return `<div class="cap-baru"><span class="dicap">${capUntuk(b, c)}</span><div><h3>${baru ? 'Cap baru di paspormu' : 'Capnya sekarang emas'}</h3><p>${baru ? `Semua misi ${b.judul} sudah tamat.` : `Semua timun ${b.judul} sudah lengkap.`}</p><p><a href="#paspor-${b.kelas}">Buka paspor</a></p></div></div>`;
}
export function misi(idBab, no) {
  const b = cariBab(idBab), daftar = b && misiBab(b), m = daftar?.[no - 1]; if (!m) return null;
  const lanjut = daftar[no];
  return layar({ kunci: `misi-${idBab}-${no}`, judul: m.judul, sub: b.judul, isi: m.isi, jenis: m.jenis, besar: b.kelas <= 2, bersuara: caraSuara(b.kelas), pulang: `#bab-${idBab}`, mapel: b.mapel,
    perdana: !Object.keys(data().misi).length, selesai: (h) => tamatkan(b, no, hitungTimun(h)), berikut: lanjut ? { teks: `Lanjut: ${lanjut.judul}`, url: `#misi-${idBab}-${no + 1}` } : kelasSendiri(b) ? { teks: 'Lanjut belajar', url: '#mulai' } : { teks: 'Coba ujian bab', url: `#ujian-${idBab}` } });
}
/** Latihan dari rapor: satu topik saja, tidak memberi timun. */
export function latihan() {
  const t = ambilSesi('latihan'); if (!t) return { pindah: 'rapor' };
  return layar({ kunci: 'latihan-jalan', judul: t.judul, sub: 'Latihan ulang', isi: t.isi, jenis: 'topik', besar: t.kelas <= 2, bersuara: caraSuara(t.kelas), pulang: '#rapor', mapel: t.mapel, berikut: { teks: 'Kembali ke rapor', url: '#rapor' } });
}

function layar({ kunci, judul, sub, isi, jenis, besar, bersuara = false, pulang, mapel, selesai, berikut, perdana = false }) {
  let S = ambilSesi(kunci);
  if (!S) S = { benih: benihBaru(), i: 0, hasil: [] };
  const soal = buatMisi(isi, KONFIG.soalPerMisi, S.benih, jenis), N = soal.length;
  const html = `<div class="layar"><h1 class="tersembunyi">${aman(judul)}, ${aman(sub)}</h1><div class="palang"><div class="nama"><a class="bulat" href="${pulang}" aria-label="Keluar dari misi">${ikon('tutup')}</a><span>${aman(judul)}</span></div><div data-jejak></div><div class="kanan">${bersuara?.selalu ? '' : '<button type="button" class="bulat" data-bunyi></button>'}</div></div><div class="tubuh"></div><div class="teman" aria-hidden="true"></div><div class="bawah"></div></div>`;
  return { judul, mapel, fokus: true, fokusSendiri: true, html, pasang(el) {
    const tubuh = $('.tubuh', el), bawah = $('.bawah', el), tb = $('[data-bunyi]', el);
    const bicara = () => bersuara && (bersuara.selalu || suaraNyala());
    const gbrBunyi = () => { if (!tb) return; tb.innerHTML = ikon(suaraNyala() ? 'suara' : 'senyap'); tb.setAttribute('aria-label', suaraNyala() ? 'Matikan bunyi' : 'Nyalakan bunyi'); }; gbrBunyi();
    tb?.addEventListener('click', () => { aturSuara(!suaraNyala()); gbrBunyi(); if (!suaraNyala()) hentikan(); });
    tubuh.addEventListener('click', (e) => { const u = e.target.closest('[data-ucap-en]'); if (u && bersuara) bacakan([{ p: inggris(u.dataset.ucapEn) }]); else if (u) ucapkan(u.dataset.ucapEn, { bahasa: 'en-US' }); });
    const jejaknya = () => { $('[data-jejak]', el).innerHTML = jejakMaju(N, S.i, S.hasil.map((x) => (x === 'baik' ? true : x))); };
    const simpan = () => simpanSesi(kunci, S), teman = (pose) => { $('.teman', el).innerHTML = pose ? kancil(pose) : ''; };

    /** Menampilkan satu soal. serupa = soal pengganti untuk memperbaiki jejak. */
    const tampilkan = (q, serupa = false) => {
      jejaknya(); bawah.className = 'bawah'; teman('pikir');
      tubuh.innerHTML = `${serupa ? '<p class="catatan" style="margin:0 0 14px"><b>Soal serupa.</b> Caranya sama, angkanya atau pertanyaannya berbeda.</p>' : perdana && !S.i ? '<p class="catatan" style="margin:0 0 14px"><b>Jawab saja dulu.</b> Kalau keliru, kita cari letak salahnya.</p>' : ''}${htmlSoal(q, { besar, bersuara })}<div data-hasil></div>`;
      bawah.innerHTML = `${serupa ? '<button type="button" class="tb kedua" data-lewati>Lewati</button>' : ''}<button type="submit" form="jawab" class="tb" disabled>Periksa</button>`;
      const f = $('#jawab', el), p = $('[type=submit]', bawah); pasangSoal(f, q, (ok) => { p.disabled = !ok; }, { bersuara });
      if (bersuara && soal[S.i + 1]) siapkanUcapan(ucapanSoal(soal[S.i + 1]));
      $('[data-lewati]', bawah)?.addEventListener('click', maju);
      f.addEventListener('submit', (e) => {
        e.preventDefault(); const j = jawaban(f, q); if (j === null || f.classList.contains('terkunci')) return;
        const h = periksa(q, j); tandai(f, q, j, h); bunyi[h.benar ? 'benar' : 'salah'](); catatSoal(q, h, j);
        const ke = (S.i + q.benih) % PUJIAN.length; if (bicara()) bacakan([{ p: ucapanHasil(q, h, { serupa, ke }) }], { awal: 0.45 });
        if (serupa) { if (h.benar) S.hasil[S.i] = 'baik'; } else S.hasil[S.i] = h.benar;
        simpan(); jejaknya(); teman(h.benar ? 'sorak' : 'lup'); if (h.benar) percik($('.opsi.ya, .ketik input, .tempat', f) || f);
        const hs = $('[data-hasil]', el); hs.innerHTML = penjelasan(q, h, j) + (q.ucap ? `<p style="margin-top:14px">${dengarJawaban(q, bersuara)}</p>` : '');
        bawah.className = `bawah ${h.benar ? 'benar' : 'salah'}`;
        const kata = h.benar ? bersuara ? (serupa ? LAIN.lurus : PUJIAN[ke]) : (serupa ? 'Jejaknya sudah lurus.' : BENAR[(S.i + q.benih) % BENAR.length]) : q.tipe === 'bs' ? `${h.hasil.filter(Boolean).length} dari ${h.hasil.length} pernyataan tepat.` : 'Belum tepat.';
        bawah.innerHTML = `<span class="kata-hasil" role="status">${kata}</span>${h.benar ? '' : '<button type="button" class="tb kedua" data-serupa>Coba soal serupa</button>'}<button type="button" class="tb" data-maju>${S.i + 1 >= N ? 'Lihat hasil' : 'Lanjut'}</button>`;
        $('[data-serupa]', bawah)?.addEventListener('click', () => { let q2, k = 0; do { q2 = buatSoal(q.resep, q.p, benihBaru(), q.tipe === 'urut' ? 'pg' : q.tipe); } while (q2.tanya + (q2.gambar || '') === q.tanya + (q.gambar || '') && q.tipe !== 'bs' && ++k < 12); tampilkan(q2, true); $('.tanya', tubuh).focus({ preventScroll: true }); window.scrollTo(0, 0); });
        const m = $('[data-maju]', bawah); m.addEventListener('click', maju); m.focus({ preventScroll: true });
        if (!h.benar) (hs.firstElementChild || f).scrollIntoView({ block: q.tipe === 'bs' ? 'nearest' : 'start', behavior: tenang() ? 'auto' : 'smooth' });
      });
    };
    const maju = () => { if (bersuara) hentikan(); S.i++; simpan(); if (S.i >= N) tamat(); else { tampilkan(soal[S.i]); $('.tanya', tubuh).focus({ preventScroll: true }); } window.scrollTo(0, 0); };
    const tamat = () => {
      jejaknya(); teman(''); const t = hitungTimun(S.hasil), l = S.hasil.filter((x) => x === true).length, d = S.hasil.filter((x) => x === 'baik').length, s = N - l - d;
      let kabar = ''; if (!S.tamat) { kabar = (selesai?.(S.hasil) || '') + kabarStiker(); S.tamat = true; hapusSesi(kunci); bunyi.selesai(); }
      const rinci = [l && `${l} soal langsung benar`, d && `${d} soal diperbaiki`, s && `${s} soal masih perlu diulang`].filter(Boolean).join(', ');
      tubuh.innerHTML = `<div class="hasil${kabar ? ' dengan-cap' : ''}${perdana ? ' perdana' : ''}">${kancil(t === 3 || kabar ? 'sorak' : 'halo')}${kabar}<h2 tabindex="-1">${t === 3 ? 'Semua jejak lurus!' : t === 2 ? 'Misi selesai' : 'Sudah sampai di ujung'}</h2>${selesai ? barisTimun(t, 46) : ''}<p>${rinci[0].toUpperCase() + rinci.slice(1)}.${s ? ' Ulangi misinya untuk mendapat timun yang lengkap.' : ''}</p></div>${perdana ? untukOrangTua() : ''}`;
      if (bicara()) bacakan([{ p: [{ t: t === 3 ? LAIN.penuh : LAIN.tamat, jeda: 0.2 }] }], { awal: 0.8 });
      bawah.className = 'bawah'; bawah.innerHTML = `<button type="button" class="tb kedua" data-ulang>${ikon('ulang', 20)}Ulangi</button><a class="tb" href="${berikut.url}">${aman(berikut.teks)}</a>`;
      $('[data-ulang]', bawah).addEventListener('click', () => document.dispatchEvent(new Event('jk:ulang'))); $('h2', tubuh).focus({ preventScroll: true }); if (t === 3 || kabar) percik($('.hasil .kancil', tubuh), 44, 260);
    };
    if (S.i >= N) tamat(); else if (S.hasil[S.i] !== undefined) maju(); else tampilkan(soal[S.i]);
    if (bersuara) return hentikan;
  } };
}
