// Beranda: satu gambar besar yang menunjukkan gagasannya, lalu satu soal yang langsung bisa dicoba.
import { KONFIG, tautanTanya } from '../konfig.js';
import { $, aman, rp } from '../alat.js';
import { kancil, pulau, ikon } from '../gambar.js';
import { htmlDongeng, pasangDongeng } from '../dongeng.js';
import { htmlPeragaan, pasangPeragaan } from '../peragaan.js';
import { percik, aturGerak, diamSaja, bisaBergerak } from '../gerak.js';
import { KELAS, BAB, JUMLAH_MISI, babKelas, namaMapel } from '../kurikulum.js';
import { ombak, tenang, h as elemen } from '../ui.js';
import { buatSoal, periksa } from '../soal/mesin.js';
import { htmlSoal, pasangSoal, jawaban, tandai, penjelasan } from '../soal-ui.js';
import { bunyi } from '../suara.js';
import { profil } from '../simpan.js';
import { kelasKini, kemajuanBab } from '../maju.js';
import { langkahKini } from './mulai.js';
import { LAB, LAB3, gambarLab, kartuBesar } from '../lab/semua.js';
import { berakun, berjualan, aksesBerlaku } from '../akun.js';
import { cariTujuan } from '../tujuan.js';
import { pilihKelas } from './tujuan.js';
import { pasangBahan } from '../lab/bahan.js';
import { isiLembar } from './lembar.js';
import { STIKER, gambarStiker } from '../stiker.js';

const TANYA = [
  ['Apakah harus membuat akun?', berjualan ? 'Untuk mencoba, tidak. Bab 1 di setiap mata pelajaran dan semua lab bisa langsung dipakai. Akun orang tua diperlukan untuk membuka bab lain dan menyimpan kemajuan.' : 'Tidak. Langsung pilih kelas dan mulai. Nama anak boleh diisi supaya beberapa anak bisa memakai perangkat yang sama tanpa tercampur.'],
  ['Kalau pindah perangkat, apakah kemajuannya ikut?', berakun ? 'Ikut, kalau masuk dengan akun orang tua yang sama di kedua perangkat. Tanpa akun, kemajuannya tetap di perangkat pertama.' : 'Tidak otomatis, karena kemajuan hanya disimpan di perangkat ini. Di halaman Orang tua dan guru ada tombol untuk menyimpan cadangan, lalu memulihkannya di perangkat lain.'],
  ['Apakah soalnya akan habis?', 'Soal matematika dibuat dengan angka baru setiap kali misi dibuka. Soal kosakata, kalimat, dan pengetahuan diambil dari kumpulan yang diacak, jadi sesekali bisa bertemu lagi.'],
  ['Apakah isinya mengikuti buku sekolah tertentu?', 'Tidak mengikuti satu buku tertentu. Babnya disusun per kelas dari topik yang umum diajarkan, jadi urutannya bisa berbeda dengan yang dipakai di sekolah.'],
  ['Anak saya belum lancar membaca. Bagaimana?', 'Dari TK sampai kelas 3, Kancil membacakan soal dan pilihan jawabannya, lalu menjelaskan jawaban yang keliru. Kelas 4 sampai 6 dibacakan soalnya saja, dan pilihannya bisa didengar lewat tombol Dengar lagi.'],
];
/** Contoh rapor untuk orang tua. Angkanya contoh, ditulis jelas sebagai contoh. */
const contohRapor = () => `<small>Contoh tampilan</small>${[['Kurang bersusun', 40, 'mtk'], ['Perkalian dasar', 85, 'mtk'], ['Kata baku', 70, 'bindo']].map(([t, p, m]) => `<div class="topik-baris" data-mapel="${m}"><p><b>${t}</b></p><p>${p}%</p><div class="bilah" style="grid-column:1/-1"><i style="width:${p}%"></i></div></div>`).join('')}`;
const contohUjian = () => `<small>Contoh tampilan</small><div class="baris" style="margin:8px 0 14px"><span class="waktu" style="color:#fff">${ikon('jam', 20)}18:42</span></div><div class="nomor-soal" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<button type="button" tabindex="-1" class="${[0, 1, 2, 4].includes(i) ? 'isi' : i === 3 ? 'ragu' : ''}">${i + 1}</button>`).join('')}</div>`;

/** Empat janji yang tampil di beranda, masing-masing dengan gambar kecil. */
const JANJI = [
  ['porogapit', '<path d="M46 34h58M46 34q12 26-4 58" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><text x="24" y="76" class="t">4</text><text x="76" y="76" class="t">92</text><text x="76" y="26" class="t k">23</text>'],
  ['pecahan', '<circle cx="64" cy="52" r="40" fill="#fff"/><path d="M64 52V12a40 40 0 1 1-40 40z" fill="#FFC62E"/><path d="M64 12v80M24 52h80" stroke="#12323B" stroke-width="4"/>'],
  ['jam', '<circle cx="64" cy="52" r="42" fill="#fff"/><path d="M64 14v7M64 83v7M26 52h7M95 52h7" stroke="#12323B" stroke-width="5" stroke-linecap="round"/><path d="M64 52V26" stroke="#C93A26" stroke-width="7" stroke-linecap="round"/><path d="M64 52l19 11" stroke="#12323B" stroke-width="8" stroke-linecap="round"/><circle cx="64" cy="52" r="6" fill="#12323B"/>'],
  ['negatif', '<path d="M8 64h112" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M24 54v20M64 54v20M104 54v20" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M100 46Q62 4 28 44" fill="none" stroke="#FFC62E" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 12"/><text x="22" y="100" class="t s">−3</text><text x="64" y="100" class="t s">0</text><text x="104" y="100" class="t s">3</text>'],
];
const kartuJanji = () => JANJI.map(([id, g], i) => { const t = cariTujuan(id); return `<a class="ubin w${i + 1}" href="#tujuan-${id}"><svg viewBox="0 0 128 108" aria-hidden="true">${g}</svg><b>${t.judul}</b><span>${KELAS[t.kelas].nama}, ${t.langkah.length + 1} langkah</span></a>`; }).join('');
const ubinKelas = (kini) => KELAS.map((k) => `<a class="ubin-kelas k${k.no}${k.no === kini ? ' kini' : ''}" href="#kelas-${k.no}">${pulau(k.no)}<span class="nama">${k.no ? `<small>Kelas</small> <b>${k.no}</b>` : '<b>TK</b>'}</span><span class="jumlah">${babKelas(k.no).length} bab</span></a>`).join('');
const banding = () => `<div class="banding"><article class="biasa"><h3>Latihan biasa</h3><p class="hitung">72 − 38 = <s>46</s></p><p class="cap-salah">Salah. Jawabannya 34.</p><p class="akhir">Anak tahu salah, tetapi tidak tahu kenapa. Besok terulang lagi.</p></article>
<article class="kancilnya">${kancil('lup')}<h3>Di ${KONFIG.nama}</h3><p class="hitung">72 − 38 = <s>46</s></p><ol><li class="belok"><b>Belokannya di sini.</b> 2 dikurangi 8 belum bisa, lalu angkanya dibalik jadi 8 − 2.</li><li>Pinjam 1 puluhan: 12 − 8 = 4.</li><li>Puluhannya tinggal 6: 6 − 3 = 3. Jadi <b>34</b>.</li></ol><p class="akhir">Anak tahu harus meminjam dulu, lalu mencoba soal serupa.</p></article></div>`;
/** Hemat dihitung dari harga bulanan yang berlaku, bukan dari harga coret buatan. */
const harga = () => { const dasar = KONFIG.paket[0].harga; return `<div class="harga">${KONFIG.paket.map((p, i) => { const h = dasar * p.bulan - p.harga; return `<a class="tiket${i === 1 ? ' utama' : ''}" href="#bayar-${p.id}">${i ? `<span class="label">Hemat ${rp(h)}</span>` : ''}<b>${p.nama}</b><strong>${rp(p.harga)}</strong><span>${i ? `${rp(Math.round(p.harga / p.bulan))} per bulan` : 'Untuk mencoba dulu'}</span></a>`; }).join('')}</div>`; };
const isiPaket = () => `<ul class="termasuk">${[`${BAB.length} bab, TK sampai kelas 9`, `${JUMLAH_MISI} misi latihan`, `${LAB.length} lab dan permainan`, 'Misi harian dan album stiker', 'Latihan STS, SAS, dan TKA', 'Lembar latihan siap cetak', 'Rapor di HP orang tua'].map((x) => `<li>${ikon('centang', 20)}${x}</li>`).join('')}</ul>`;
const gelembung = (k) => `<div class="gelembung" aria-hidden="true">${Array.from({ length: k }, (_, i) => `<i style="left:${(i * 31.7 + 6) % 97}%;--u:${8 + (i * 7) % 18}px;--w:${9 + (i * 3) % 8}s;--d:${-(i * 2.3) % 12}s"></i>`).join('')}</div>`;
const rumput = '<svg class="dasar" viewBox="0 0 1200 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 92Q160 58 330 84T660 78 960 88 1200 70V120H0z" fill="#E9C888"/><path d="M0 104Q200 82 420 102T860 98 1200 92V120H0z" fill="#D7AE66"/>' + [[70, '#1F8A4C'], [120, '#2E9A57'], [1010, '#1F8A4C'], [1090, '#2E9A57'], [560, '#1F8A4C']].map(([x, w]) => `<path d="M${x} 100Q${x - 16} 74 ${x} 54T${x - 2} 12Q${x + 20} 34 ${x + 12} 56T${x + 12} 100z" fill="${w}"/>`).join('') + '<path d="M300 96q4-30-14-40M300 96q-2-40 10-52M300 96q8-24 26-30" stroke="#E8604C" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M800 96l7-16 7 16 17 1-13 11H782l-13-11z" fill="#F28C28"/></svg>';

/** Enam fitur andalan. Gambarnya diambil dari lab dan stiker yang memang ada di dalam aplikasi. */
const ANDALAN = () => [
  ['besar w1', '#coba', kancil('lup'), 'Menunjukkan langkah yang salah', 'Bukan hanya benar atau salah. Kancil menandai di langkah mana jalannya berbelok, lalu memberi soal serupa.'],
  ['w3', '#lab', LAB.find((x) => x.id === 'rantai').gambar, `${LAB.length} lab untuk dicoba sendiri`, 'Dari menjaga warung sampai masuk ke dalam lambung.'],
  ['w2', '#album', `<span class="tiga-stiker">${['harimau', 'penyu', 'pinisi'].map((s) => gambarStiker(s)).join('')}</span>`, 'Misi harian dan stiker', 'Tiga misi kecil sehari, satu stiker baru.'],
  ['w4', '#kelas', `<span class="gelombang">${ikon('suara', 74)}${[1, 2, 3, 4, 5].map((i) => `<i style="--d:${i * 0.14}s"></i>`).join('')}</span>`, 'Soal bisa dibacakan', 'Untuk anak yang belum lancar membaca.'],
  ['w1', '#tujuan', kancil('baca'), 'Siap SAS dan TKA', 'Latihan ujian dengan penghitung waktu.'],
  ['w3', '#rapor', `<span class="mini-rapor">${[45, 82, 68].map((x) => `<i style="--p:${x}%"></i>`).join('')}</span>`, 'Rapor di HP orang tua', 'Terlihat topik mana yang perlu diulang.'],
];
const andalan = () => `<div class="andalan">${ANDALAN().map(([k, u, g, t, d]) => `<a class="${k}" href="${u}"${u === '#coba' ? ' data-ke="coba"' : ''}><div class="gbr" aria-hidden="true">${g}</div><b>${t}</b><span>${d}</span></a>`).join('')}</div>`;
/** Keluhan yang umum di rumah. Ini bukan ulasan pengguna, dan ditulis begitu di halamannya. */
const KELUHAN = [
  ['Sudah diajari kemarin, hari ini lupa lagi.', 'Topik yang sering salah dikumpulkan di Rapor, jadi anak tinggal mengulang bagian itu saja.', '#rapor', 'Lihat Rapor'],
  ['Saya sendiri sudah lupa cara porogapit.', 'Ada langkah lengkapnya, dari perkalian dasar sampai porogapit. Orang tua bisa ikut membaca.', '#tujuan-porogapit', 'Buka langkahnya'],
  ['Disuruh belajar susah, maunya main terus.', 'Mulai dari lab. Menjaga warung atau menyeberangi sungai juga latihan berhitung.', '#lab', 'Pilih lab'],
];
const kataOrangTua = () => `<section class="pita"><div class="kepala"><h2>Pernah berkata begini di rumah?</h2><p>Ini keluhan yang umum, bukan ulasan pengguna.</p></div><div class="keluhan">${KELUHAN.map(([k, j, u, t]) => `<article><p class="ucap">“${k}”</p><p>${j}</p><a href="${u}">${t}</a></article>`).join('')}</div>
${KONFIG.ulasan.length ? `<h3 class="judul-ulasan">Kata orang tua</h3><div class="keluhan ulasan">${KONFIG.ulasan.map((x) => `<article><p class="ucap">“${aman(x.kata)}”</p><p><b>${aman(x.nama)}</b><br>${aman(x.ket)}</p></article>`).join('')}</div>` : ''}${KONFIG.tanya ? `<p class="susul"><a class="tb garis" target="_blank" rel="noopener" href="${tautanTanya(`Halo ${KONFIG.pemilik}, saya mau cerita pengalaman anak saya memakai ${KONFIG.nama}.`)}">Sudah mencoba? Kirim ceritamu</a></p>` : ''}</section>`;

const SEBUT = { ringkasan: 'Ringkasan', lab: 'Lab', misi: 'Misi', pr: 'PR Kancil', ujian: 'Ujian bab' };
/** Pembuka beranda: gambar laut dengan satu tombol besar. */
const pembuka = (kata, kelas = '') => `<section class="pembuka ${kelas}">${htmlDongeng()}<div class="kata">${kata}</div>${bisaBergerak() ? '<button type="button" class="tb-jeda" data-jeda></button>' : ''}</section>`;
function pasangPembuka(el) {
  const jeda = $('[data-jeda]', el), tulisJeda = () => { if (jeda) jeda.innerHTML = `${ikon(diamSaja() ? 'putar' : 'jeda', 20)}<span>${diamSaja() ? 'Putar gerak' : 'Jeda gerak'}</span>`; }; tulisJeda();
  jeda?.addEventListener('click', () => { aturGerak(diamSaja()); tulisJeda(); }); return pasangDongeng($('.pembuka', el));
}
const tombolMulai = (teks) => `<a class="tb mulai" href="#mulai">${ikon('putar', 30)}${teks}</a>`;
/** Anak yang sudah memilih kelas melihat beranda pendek: satu tombol, dan tiga pilihan lain. Yang belum melihat penjelasan lengkapnya. */
export const beranda = () => (kelasKini() === null ? tentang() : berandaAnak());
function berandaAnak() {
  const p = profil(), kelas = kelasKini(), x = langkahKini(kelas), h = x?.henti;
  const kata = `<h1>${p.nama ? `Halo, ${aman(p.nama)}!` : 'Halo! Siap belajar?'}</h1>${x ? `<p class="berikut"><b>${h.jenis === 'ringkasan' || h.jenis === 'ujian' || h.jenis === 'pr' ? SEBUT[h.jenis] : `${SEBUT[h.jenis]}: ${h.judul}`}</b>${namaMapel(x.bab.mapel, kelas)}, ${x.bab.judul}</p><div class="jejak-bab" role="img" aria-label="Langkah ${x.no} dari ${x.total} di bab ini">${x.jejak.map((s, i) => `<i class="${s ? 'sudah' : i === x.no - 1 ? 'kini' : ''}"></i>`).join('')}</div>` : `<p class="berikut"><b>Semua bab ${KELAS[kelas].nama} sudah tamat!</b>Pilih bab mana saja untuk mengulang.</p>`}<div class="baris">${tombolMulai(!x ? 'Pilih bab' : x.jejak.some(Boolean) ? 'Lanjut belajar' : 'Mulai belajar')}</div><p class="kecil"><a href="#mulai-kelas">${KELAS[kelas].nama}. Ganti kelas</a></p>`;
  const html = `${pembuka(kata, 'anak')}<section class="pita putih pilihan-anak">${ombak('#fff')}<h2>Atau pilih sendiri</h2><div class="andalan">${[['w3', '#lab', LAB.find((l) => l.id === 'rantai').gambar, 'Main di lab'], ['w1', `#kelas-${kelas}`, `<span class="pulau-pilih">${pulau(kelas)}</span>`, `Semua bab ${KELAS[kelas].nama}`], ['w2', '#album', `<span class="tiga-stiker">${['harimau', 'penyu', 'pinisi'].map((s) => gambarStiker(s)).join('')}</span>`, 'Album stiker']].map(([w, u, g, t]) => `<a class="${w}" href="${u}"><div class="gbr" aria-hidden="true">${g}</div><b>${t}</b></a>`).join('')}</div><p class="susul"><a class="taut" href="#tentang">Untuk orang tua: kenali ${KONFIG.nama}</a></p></section>`;
  return { judul: KONFIG.nama, anak: true, html, pasang(el) { pasangBahan(); return pasangPembuka(el); } };
}
export function tentang() {
  const kelas = kelasKini(), jual = berjualan && !aksesBerlaku();
  const html = `
${pembuka(`<h1>PR anak salah terus? Kita cari <mark>letak salahnya.</mark></h1><p>Latihan soal TK sampai kelas 9 yang menunjukkan langkah mana yang keliru, bukan cuma nilai merah.</p><div class="baris">${tombolMulai('Mulai belajar')}<button type="button" class="tb garis" data-ke="coba">Coba satu soal dulu</button></div>`)}
<div class="selam">${ombak('#0B7484')}${gelembung(14)}
<section class="pita coba" id="coba"><div class="kepala"><h2>Jawab satu soal. Coba salahkan juga!</h2><p>Pilih jawaban yang keliru, lalu lihat Kancil menunjukkan di langkah mana jalannya berbelok.</p>${kancil('pikir')}</div><div class="papan-demo" data-demo></div></section>
<section class="pita"><div class="kepala"><h2>Lab yang bisa dimasuki</h2><p>Masuk ke dalam lambung, putar globe keliling dunia, atau jelajahi 38 provinsi Indonesia. Semuanya 3D dan bersuara.</p></div><div class="deret-besar">${['cerna', 'globe', 'peta', 'darah', 'bentang', 'cuaca'].map((id) => kartuBesar(LAB3.find((x) => x.id === id))).join('')}</div><div class="deret-lab">${['warung', 'batu', 'rantai', 'listrik'].map((id) => LAB.find((x) => x.id === id)).filter(Boolean).map((x) => `<a data-mapel="${x.mapel}" href="#lab-${x.id}"><div class="tajuk">${gambarLab(x)}</div><b>${x.judul}</b></a>`).join('')}</div><p class="susul"><a class="tb garis" href="#lab">Lihat ${LAB.length} lab</a></p></section>
<section class="pita"><div class="kepala"><h2>Fitur andalan</h2><p>Enam hal yang bisa langsung dicoba hari ini.</p></div>${andalan()}</section>
<section class="pita"><div class="kepala"><h2>Nilai merah tidak menjelaskan apa-apa</h2><p>Jawaban salahnya sama. Yang didapat anak berbeda.</p></div>${banding()}</section>
<section class="pita"><div class="kepala"><h2>Minggu ini butuh yang mana?</h2><p>Langkahnya sudah kami urutkan dari dasarnya. Anak tinggal mengikuti.</p></div><div class="papan-janji"><div class="siap">${kancil('baca')}<h3>Siap SAS</h3><p>Latihan akhir semester tiap mata pelajaran. Terlihat mana yang sudah siap dan mana yang belum.</p><p><b>Anakmu kelas berapa?</b></p>${pilihKelas()}</div>${kartuJanji()}</div><p class="susul"><a class="tb garis" href="#tujuan">Lihat tujuan lain</a></p></section>
<section class="pita"><div class="kepala"><h2>Mau mulai dari kelas berapa?</h2><p>${berjualan ? 'Bab 1 di setiap mata pelajaran gratis.' : 'Pilih kelasnya, langsung mulai.'}</p></div><div class="petak-kelas">${ubinKelas(kelas)}</div></section>
<section class="pita"><div class="kepala"><h2>Paham dulu, baru latihan</h2><p>Setiap bab punya jalur yang sama, jadi anak tidak bingung mulai dari mana.</p></div><div class="papan-putih">${htmlPeragaan()}</div></section>

<section class="pita"><div class="kepala"><h2>Tiga misi sehari, satu stiker baru</h2><p>Misinya kecil dan bisa selesai dalam sekali duduk. Stikernya tidak ada yang kembar dan tidak bisa dibeli.</p></div><a class="pamer-stiker" href="#album"><span class="deret-stiker">${['penyu', 'harimau', 'gurita', 'hantu', 'pinisi', 'orangutan', 'kuda-laut', 'kancil'].map((s) => gambarStiker(s)).join('')}</span><b>Buka album, ${STIKER.length} stiker menunggu</b></a></section>
<section class="pita"><div class="kepala"><h2>Orang tua tahu, tanpa harus menunggui</h2></div><div class="guru">
<article class="w1"><div class="contoh" aria-hidden="true" inert>${contohRapor()}</div><h3>Rapor di HP orang tua</h3><p>Anak menekan satu tombol, tautannya masuk ke WhatsApp. Terlihat topik yang perlu diulang.</p></article>
<article class="w2"><div class="contoh" aria-hidden="true" inert>${contohUjian()}</div><h3>Latihan STS, SAS, dan TKA</h3><p>Ada penghitung waktu, nomor yang bisa dilompati, dan tanda ragu-ragu.</p></article>
<article class="w3"><div class="contoh" aria-hidden="true" inert>${isiLembar(BAB.find((x) => x.kelas === 3 && x.mapel === 'mtk' && x.isi.some(([r]) => r === 'kurangSusun')) || BAB[20], { jumlah: 4, benih: 11, kunci: false, ringkas: true })}</div><h3>Lembar latihan siap cetak</h3><p>Angkanya selalu baru, dan kuncinya di halaman terpisah.</p></article></div></section>
${kataOrangTua()}
<section class="pita tawaran-akhir"><div class="kepala"><h2>${jual ? 'Satu akses untuk semua anak di rumah' : berjualan ? 'Semua kelas sudah terbuka' : 'Sekarang semuanya terbuka, gratis'}</h2><p>${jual ? 'Kakak dan adik memakai satu akun, tanpa biaya tambahan per anak.' : berjualan ? 'Aksesmu aktif. Lanjutkan dari kelas mana saja.' : 'Tidak perlu akun dan tidak perlu membayar. Pilih kelas, lalu mulai.'}</p></div>${isiPaket()}${jual ? harga() : ''}<p class="susul">${jual ? `<a class="tb besar" href="#bayar-6b">Ambil 6 bulan</a><a class="tb garis" href="#kelas">Coba Bab 1 gratis dulu</a>` : `<a class="tb besar" href="#mulai">Mulai belajar</a>`}</p></section>
<section class="pita"><div class="papan-putih tanya"><h2>Yang sering ditanyakan</h2>${TANYA.map(([t, j]) => `<details class="tanya-jawab"><summary>${t}</summary><p>${j}</p></details>`).join('')}</div></section>${rumput}</div>`;
  return { judul: KONFIG.nama, html, pasang(el) {
    el.querySelectorAll('[data-ke=coba]').forEach((x) => x.addEventListener('click', (e) => { e.preventDefault(); $('#coba', el).scrollIntoView({ behavior: tenang() ? 'auto' : 'smooth' }); }));
    pasangBahan(); pasangDemo($('[data-demo]', el));
    const lepas = [pasangPembuka(el), pasangPeragaan($('.peragaan', el))]; return () => lepas.forEach((f) => f());
  } };
}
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
