// Beranda: satu gambar besar yang menunjukkan gagasannya, lalu satu soal yang langsung bisa dicoba.
import { KONFIG } from '../konfig.js';
import { $, aman, rp } from '../alat.js';
import { kancil, pulau, ikon } from '../gambar.js';
import { htmlDongeng, pasangDongeng } from '../dongeng.js';
import { htmlPeragaan, pasangPeragaan } from '../peragaan.js';
import { percik, aturGerak, diamSaja, bisaBergerak } from '../gerak.js';
import { KELAS, BAB, JUMLAH_MISI, babKelas } from '../kurikulum.js';
import { ombak, pasangJalur, tenang, h as elemen } from '../ui.js';
import { buatSoal, periksa } from '../soal/mesin.js';
import { htmlSoal, pasangSoal, jawaban, tandai, penjelasan } from '../soal-ui.js';
import { bunyi } from '../suara.js';
import { profil } from '../simpan.js';
import { lanjutan, kemajuanBab } from '../maju.js';
import { LAB, kartuLab } from '../lab/semua.js';
import { berakun, aksesBerlaku } from '../akun.js';
import { papanTujuan } from './tujuan.js';
import { isiLembar } from './lembar.js';

const TANYA = [
  ['Apakah harus membuat akun?', berakun ? 'Untuk mencoba, tidak. Bab 1 di setiap mata pelajaran dan semua lab bisa langsung dipakai. Akun orang tua diperlukan untuk membuka bab lain dan menyimpan kemajuan.' : 'Tidak. Langsung pilih kelas dan mulai. Nama anak boleh diisi supaya beberapa anak bisa memakai perangkat yang sama tanpa tercampur.'],
  ['Kalau pindah perangkat, apakah kemajuannya ikut?', berakun ? 'Ikut, kalau masuk dengan akun orang tua yang sama di kedua perangkat. Tanpa akun, kemajuannya tetap di perangkat pertama.' : 'Tidak otomatis, karena kemajuan hanya disimpan di perangkat ini. Di halaman Orang tua dan guru ada tombol untuk menyimpan cadangan, lalu memulihkannya di perangkat lain.'],
  ['Apakah soalnya akan habis?', 'Soal matematika dibuat dengan angka baru setiap kali misi dibuka. Soal kosakata, kalimat, dan pengetahuan diambil dari kumpulan yang diacak, jadi sesekali bisa bertemu lagi.'],
  ['Apakah isinya mengikuti buku sekolah tertentu?', 'Tidak mengikuti satu buku tertentu. Babnya disusun per kelas dari topik yang umum diajarkan, jadi urutannya bisa berbeda dengan yang dipakai di sekolah.'],
  ['Anak saya belum lancar membaca. Bagaimana?', 'Setiap soal punya tombol Dengarkan. Perangkat akan membacakan soalnya, dan ada pilihan Pelan-pelan. Suaranya memakai suara bawaan perangkat.'],
];
/** Contoh rapor untuk orang tua. Angkanya contoh, ditulis jelas sebagai contoh. */
const contohRapor = () => `<small>Contoh tampilan</small>${[['Kurang bersusun', 40, 'mtk'], ['Perkalian dasar', 85, 'mtk'], ['Kata baku', 70, 'bindo']].map(([t, p, m]) => `<div class="topik-baris" data-mapel="${m}"><p><b>${t}</b></p><p>${p}%</p><div class="bilah" style="grid-column:1/-1"><i style="width:${p}%"></i></div></div>`).join('')}`;
const contohUjian = () => `<small>Contoh tampilan</small><div class="baris" style="margin:8px 0 14px"><span class="waktu" style="color:#fff">${ikon('jam', 20)}18:42</span></div><div class="nomor-soal" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<button type="button" tabindex="-1" class="${[0, 1, 2, 4].includes(i) ? 'isi' : i === 3 ? 'ragu' : ''}">${i + 1}</button>`).join('')}</div>`;

export function beranda() {
  const l = lanjutan(), p = profil(), kelas = p.kelas ?? l?.bab.kelas ?? null;
  const utama = l ? `<a class="tb" href="#misi-${l.bab.id}-${l.misi.no}">Lanjut: ${aman(l.bab.judul)}</a><a class="tb garis" href="#bab-${l.bab.id}">Lihat petanya</a>` : `<a class="tb" href="${p.kelas != null ? `#kelas-${p.kelas}` : '#kelas'}">${p.kelas != null ? `Buka ${KELAS[p.kelas].nama}` : 'Pilih kelas'}</a><button type="button" class="tb garis" data-ke="coba">Coba satu soal</button>`;
  const html = `
<section class="pembuka">${htmlDongeng()}<div class="kata"><h1>Jawaban salah? Kita cari belokannya.</h1><p>Latihan soal untuk TK sampai kelas 9. Setiap jawaban yang keliru ditelusuri sampai ketemu langkah yang salah belok.</p><div class="baris">${utama}</div></div>${bisaBergerak() ? '<button type="button" class="tb-jeda" data-jeda></button>' : ''}</section>
<section class="pita buih coba" id="coba">${ombak('var(--buih)')}<div class="kepala"><h2>Coba jawab satu soal</h2><p>Pilih jawaban yang menurutmu benar. Kalau keliru, lihat di mana jalannya mulai berbeda.</p>${kancil('pikir')}</div><div data-demo></div></section>
<section class="pita putih">${ombak('#fff')}<div class="kepala"><h2>Ada yang mendesak?</h2><p>Pilih tujuannya. Langkahnya sudah kami urutkan dari dasarnya.</p></div>${papanTujuan()}</section>
<section class="pita buih">${ombak('var(--buih)')}<div class="kepala"><h2>Satu bab, empat perhentian</h2></div>${htmlPeragaan()}</section>
<section class="pita laut peta">${ombak('var(--laut)')}<div class="kepala"><h2>Pilih pulau kelasmu</h2><p>Jalurnya dari TK sampai kelas 9.</p></div>${jalurKelas(kelas)}
<div class="angka-besar"><div><b>${BAB.length}</b> bab</div><div><b>${JUMLAH_MISI}</b> misi</div><div><b>${LAB.length}</b> lab</div></div></section>
<section class="pita buih">${ombak('var(--buih)')}<div class="kepala"><h2>Lab untuk mencoba langsung</h2><p>Setiap lab punya beberapa tantangan kecil, dan boleh juga dimainkan bebas.</p></div><div class="galeri-lab">${['blok', 'jam', 'listrik', 'bumi'].map((id) => LAB.find((x) => x.id === id)).filter(Boolean).map(kartuLab).join('')}</div><p style="margin-top:24px"><a class="tb kedua" href="#lab">Lihat semua lab</a></p></section>
<section class="pita dalam malam">${langitMalam()}${ombak('var(--laut-dalam)')}<div class="kepala"><h2>Untuk orang tua dan guru</h2></div><div class="guru">
<article><div class="contoh" aria-hidden="true" inert>${isiLembar(BAB.find((x) => x.kelas === 3 && x.mapel === 'mtk' && x.isi.some(([r]) => r === 'kurangSusun')) || BAB[20], { jumlah: 4, benih: 11, kunci: false, ringkas: true })}</div><h3>Lembar latihan siap cetak</h3><p>Pilih bab dan jumlah soal. Angkanya selalu baru, dan kuncinya ada di halaman terpisah.</p></article>
<article><div class="contoh" aria-hidden="true" inert>${contohUjian()}</div><h3>Latihan STS, SAS, dan TKA</h3><p>Soal gabungan per semester, dan <a href="#tka">latihan TKA</a> untuk kelas 6 dan 9. Ada penghitung waktu, nomor yang bisa dilompati, dan tanda ragu-ragu.</p></article>
<article><div class="contoh" aria-hidden="true" inert>${contohRapor()}</div><h3>Rapor terbuka di HP orang tua</h3><p>Anak menekan satu tombol, orang tua menerima tautannya di WhatsApp. Terlihat topik yang sering keliru dan di langkah ke berapa. <a href="#rapor">Buka rapor</a></p></article></div><p style="margin-top:30px"><a class="tb" href="#pendamping">Buka halaman orang tua dan guru</a></p></section>
${berakun && !aksesBerlaku() ? `<section class="pita buih">${ombak('var(--buih)')}<div class="kepala"><h2>Akses Keluarga</h2><p>Bab 1 di setiap mata pelajaran gratis. Buka semuanya untuk satu keluarga.</p></div><div class="daftar-paket">${KONFIG.paket.map((p) => `<a class="paket" href="#akses"><b>${p.nama}</b><strong>${rp(p.harga)}</strong><span>${p.bulan > 1 ? `Sekitar ${rp(Math.round(p.harga / p.bulan))} per bulan` : 'Untuk mencoba sebulan'}</span></a>`).join('')}</div></section>` : ''}<section class="pita putih">${ombak('#fff')}<div class="kepala"><h2>Yang sering ditanyakan</h2></div><div>${TANYA.map(([t, j]) => `<details class="tanya-jawab"><summary>${t}</summary><p>${j}</p></details>`).join('')}</div></section>`;
  return { judul: KONFIG.nama, html, pasang(el) {
    $('[data-ke=coba]', el)?.addEventListener('click', () => $('#coba', el).scrollIntoView({ behavior: tenang() ? 'auto' : 'smooth' }));
    const jeda = $('[data-jeda]', el), tulisJeda = () => { if (jeda) jeda.innerHTML = `${ikon(diamSaja() ? 'putar' : 'jeda', 20)}<span>${diamSaja() ? 'Putar gerak' : 'Jeda gerak'}</span>`; }; tulisJeda();
    jeda?.addEventListener('click', () => { aturGerak(diamSaja()); tulisJeda(); });
    pasangDemo($('[data-demo]', el));
    const lepas = [pasangDongeng($('.pembuka', el)), pasangPeragaan($('.peragaan', el)), pasangJalur($('.peta .jalur', el))]; return () => lepas.forEach((f) => f());
  } };
}
const langitMalam = () => `<div class="gemintang" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<i style="left:${(i * 37.7) % 100}%;top:${(i * 23.3) % 36}%;--u:${2 + (i % 3)}px;--d:${-(i * 0.71) % 5}s"></i>`).join('')}<b class="bulan"></b><span class="bintang-jatuh"></span></div>`;
/** Jalur sepuluh pulau. kini = kelas yang sedang dipakai. */
export function jalurKelas(kini) {
  const isi = KELAS.map((k) => { const b = babKelas(k.no), s = b.reduce((a, x) => a + kemajuanBab(x).selesai, 0); return `<a class="henti${k.no === kini ? ' kini-kelas' : ''}" href="#kelas-${k.no}"><span class="dudukan"><span class="pijak">${pulau(k.no)}</span>${k.no === kini ? kancil('halo') : ''}</span><span class="label"><b>${k.nama}</b><span>${s ? `${s} misi selesai` : `${b.length} bab`}</span></span></a>`; }).join('');
  return `<div class="jalur" data-kol="5" data-lebar="170" data-lewat="${kini == null ? 0 : kini + 1}">${isi}</div>`;
}
const gambarKancil = (pose) => elemen(kancil(pose));
/** Satu soal hidup di beranda. Tidak dicatat di rapor. */
function pasangDemo(el) {
  const buat = (q) => {
    el.innerHTML = htmlSoal(q, { idForm: 'demo' }) + `<div class="baris" style="margin-top:16px"><button class="tb" type="submit" form="demo" disabled>Periksa</button></div><div aria-live="polite" data-hasil></div>`;
    const f = $('#demo', el), t = $('[type=submit]', el); const k = $('#coba .kepala .kancil'); if (k && !k.classList.contains('pose-pikir')) k.replaceWith(gambarKancil('pikir')); pasangSoal(f, q, (ok) => { t.disabled = !ok; });
    f.addEventListener('submit', (e) => { e.preventDefault(); const j = jawaban(f, q); if (j === null || f.classList.contains('terkunci')) return; const h = periksa(q, j); tandai(f, q, j, h); bunyi[h.benar ? 'benar' : 'salah'](); if (h.benar) percik($('.opsi.ya', f)); $('#coba .kepala .kancil')?.replaceWith(gambarKancil(h.benar ? 'sorak' : 'lup'));
      const hs = $('[data-hasil]', el); hs.innerHTML = `${h.benar ? `<div class="catatan"><b>Tepat!</b> Sekarang coba pilih jawaban yang salah di soal berikutnya, dan lihat rutenya.</div>` : ''}${penjelasan(q, h, j)}`; if (h.benar) $('details', hs)?.setAttribute('open', '');
      t.parentElement.innerHTML = `<button class="tb" type="button" data-lagi>Coba soal serupa</button><a class="tb kedua" href="#kelas">Pilih kelas</a>`;
      $('[data-lagi]', el).addEventListener('click', () => { buat(buatSoal('kurangSusun', { digit: 2 }, undefined)); $('.tanya', el).focus({ preventScroll: true }); }); });
  };
  buat(buatSoal('kurangSusun', { tetap: [72, 38] }, 7));
}
