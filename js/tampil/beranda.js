// Beranda: satu cerita menyelam. Tiap babak punya satu gambar dan satu adegan yang dimulai saat terlihat.
import { KONFIG, tautanTanya } from '../konfig.js';
import { $, aman, rp } from '../alat.js';
import { kancil, pulau, ikon } from '../gambar.js';
import { htmlPeragaan, pasangPeragaan } from '../peragaan.js';
import { percik, aturGerak, diamSaja, bisaBergerak, pantau, saatGerak } from '../gerak.js';
import { KELAS, BAB, JUMLAH_MISI, babKelas, namaMapel } from '../kurikulum.js';
import { tenang, h as elemen } from '../ui.js';
import { buatSoal, periksa } from '../soal/mesin.js';
import { htmlSoal, pasangSoal, jawaban, tandai, penjelasan } from '../soal-ui.js';
import { bunyi } from '../suara.js';
import { profil } from '../simpan.js';
import { kelasKini, kemajuanBab } from '../maju.js';
import { hitung } from '../hitung.js';
import { langkahKini } from './mulai.js';
import { LAB, gambarLab } from '../lab/semua.js';
import { aset, bisaTiga } from '../alat3.js';
import { berakun, berjualan, aksesBerlaku } from '../akun.js';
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

const ubinKelas = (kini) => KELAS.map((k) => `<a class="ubin-kelas k${k.no}${k.no === kini ? ' kini' : ''}" href="#kelas-${k.no}">${pulau(k.no)}<span class="nama">${k.no ? `<small>Kelas</small> <b>${k.no}</b>` : '<b>TK</b>'}</span><span class="jumlah">${babKelas(k.no).length} bab</span></a>`).join('');
/** Hemat dihitung dari harga bulanan yang berlaku, bukan dari harga coret buatan. */
const harga = () => { const dasar = KONFIG.paket[0].harga; return `<div class="harga">${KONFIG.paket.map((p, i) => { const h = dasar * p.bulan - p.harga; return `<a class="tiket${i === 1 ? ' utama' : ''}" href="#bayar-${p.id}">${i ? `<span class="label">Hemat ${rp(h)}</span>` : ''}<b>${p.nama}</b><strong>${rp(p.harga)}</strong><span>${i ? `${rp(Math.round(p.harga / p.bulan))} per bulan` : 'Untuk mencoba dulu'}</span></a>`; }).join('')}</div>`; };
const isiPaket = () => `<ul class="termasuk">${[`${BAB.length} bab, TK sampai kelas 9`, `${JUMLAH_MISI} misi latihan`, `${LAB.length} lab dan permainan`, 'Misi harian dan album stiker', 'Latihan STS, SAS, dan TKA', 'Lembar latihan siap cetak', 'Rapor di HP orang tua'].map((x) => `<li>${ikon('centang', 20)}${x}</li>`).join('')}</ul>`;
/** Keluhan yang umum di rumah. Ini bukan ulasan pengguna, dan ditulis begitu di halamannya. */
const KELUHAN = [
  ['Sudah diajari kemarin, hari ini lupa lagi.', 'Topik yang sering salah dikumpulkan di Rapor, jadi anak tinggal mengulang bagian itu saja.', '#rapor', 'Lihat Rapor'],
  ['Saya sendiri sudah lupa cara porogapit.', 'Ada langkah lengkapnya, dari perkalian dasar sampai porogapit. Orang tua bisa ikut membaca.', '#tujuan-porogapit', 'Buka langkahnya'],
  ['Disuruh belajar susah, maunya main terus.', 'Mulai dari lab. Menjaga warung atau menyeberangi sungai juga latihan berhitung.', '#lab', 'Pilih lab'],
];
const kataOrangTua = () => `<div class="kertas-kecil">${KELUHAN.map(([k, j, u, tt], i) => `<article style="--i:${i}"><p class="ucap">“${k}”</p><p>${j}</p><a href="${u}">${tt}</a></article>`).join('')}</div><p class="keterangan">Ini keluhan yang umum, bukan ulasan pengguna.</p>
${KONFIG.ulasan.length ? `<h3 class="judul-ulasan">Kata orang tua</h3><div class="kertas-kecil">${KONFIG.ulasan.map((x, i) => `<article style="--i:${i}"><p class="ucap">“${aman(x.kata)}”</p><p><b>${aman(x.nama)}</b><br>${aman(x.ket)}</p></article>`).join('')}</div>` : ''}${KONFIG.tanya ? `<p class="susul"><a class="taut" target="_blank" rel="noopener" href="${tautanTanya(`Halo ${KONFIG.pemilik}, saya mau cerita pengalaman anak saya memakai ${KONFIG.nama}.`)}">Sudah mencoba? Kirim ceritamu</a></p>` : ''}`;

/** Lab yang tampil di jendela kapal selam: id, nama, dan kalimatnya. */
const JENDELA = [['gunung', 'Gunung api', 'Lihat magma naik dari dalam Bumi sampai gunungnya meletus.'], ['cerna', 'Pencernaan', 'Ikuti nasi masuk ke lambung, dan lihat cara tubuh mengolahnya.'], ['rumah', 'Rumah adat', 'Keliling rumah adat dari berbagai daerah, lalu masuk melihat isinya.'], ['siklus', 'Siklus air', 'Jadi setetes air: naik ke awan, turun sebagai hujan, kembali ke laut.'], ['globe', 'Globe', 'Putar Bumi dan temukan benua, samudra, dan Indonesia.']];
const ANDALAN = [['suara', '#kelas', 'Soal dibacakan', 'Untuk anak yang belum lancar membaca.'], ['centang', '#rapor', 'Rapor di HP orang tua', 'Terlihat topik mana yang perlu diulang.'], ['cetak', '#pendamping', 'Lembar siap cetak', 'Angkanya selalu baru, kuncinya terpisah.'], ['jam', '#tujuan-porogapit', 'Langkah porogapit', 'Diurutkan dari perkalian dasar.']];
/** Tiga pulau dengan mercusuar yang makin tinggi: STS, SAS, dan TKA. */
const suar = () => `<svg class="laut-suar" viewBox="0 0 1200 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sorot" x1="0" x2="1"><stop stop-color="#FFE7A0" stop-opacity=".85"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/></linearGradient></defs>${[[90, 60], [230, 110], [480, 40], [690, 84], [1010, 46], [1130, 120], [340, 30], [880, 30]].map(([x, y], i) => `<circle class="kerlip" style="--i:${i}" cx="${x}" cy="${y}" r="${1.6 + (i % 3)}" fill="#FFF6D6"/>`).join('')}<path d="M0 344Q150 320 300 344T600 344 900 344 1200 344V440H0z" fill="#1C5C86"/>
${[['STS', 425, 96, '#2E9A57'], ['SAS', 600, 150, '#1F8A7C'], ['TKA', 772, 212, '#2F7FB5']].map(([n, x, t, w], i) => `<g class="pulau-suar" style="--i:${i}"><g transform="translate(${x} 352)"><path d="M-84 8Q-62-26-26-22T34-26 84 8z" fill="${w}"/><path d="M-90 8H90L66 28H-62z" fill="#E9C888"/><path class="sorotan" style="--puncak:${-t - 34}px" d="M0 ${-t - 34}l300-46v92z" fill="url(#sorot)"/><path d="M-17-20L-12 ${-t - 18}h24L17-20z" fill="#FFF6E4"/>${Array.from({ length: Math.round(t / 46) }, (_, k) => { const y = -34 - k * 46, l = 16.4 - (k * 46 + 14) / t * 4.6; return `<path d="M${-l} ${y}h${l * 2}l-.8-20h${-l * 2 + 1.6}z" fill="#E8604C"/>`; }).join('')}<rect x="-17" y="${-t - 24}" width="34" height="7" rx="3" fill="#12323B"/><rect x="-10" y="${-t - 46}" width="20" height="23" rx="4" fill="#FFD65A"/><path d="M-15 ${-t - 45}L0 ${-t - 62} 15 ${-t - 45}z" fill="#C93A26"/><path d="M26-22v-44" stroke="#8A5526" stroke-width="6" stroke-linecap="round"/><rect x="18" y="-86" width="72" height="34" rx="9" fill="#FFF3D1"/><text x="54" y="-62" text-anchor="middle" font-family="Baloo,sans-serif" font-weight="700" font-size="23" fill="#12323B">${n}</text></g></g>`).join('')}
<path class="ombak-suar" d="M-60 372Q40 354 140 372T340 372 540 372 740 372 940 372 1140 372 1340 372V440H-60z" fill="#174C74"/><path class="ombak-suar dua" d="M-60 398Q40 384 140 398T340 398 540 398 740 398 940 398 1140 398 1340 398V440H-60z" fill="#123F66"/></svg>`;
const lautFajar = '<svg class="laut-fajar" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40Q150 20 300 40T600 40 900 40 1200 40V200H0z" fill="#1E7F93"/><path d="M0 78Q150 60 300 78T600 78 900 78 1200 78V200H0z" fill="#12687E"/><path d="M0 124Q150 108 300 124T600 124 900 124 1200 124V200H0z" fill="#0A4F63"/></svg>';
const SEBUT = { ringkasan: 'Ringkasan', lab: 'Lab', misi: 'Misi', pr: 'PR Kancil', ujian: 'Ujian bab' };
/** Tiga sisi pulau di punggung penyu, dan lab yang dibukanya. */
const SISI = [['gunung', 'Gunung api', 'gunung'], ['rumah', 'Rumah adat', 'rumah'], ['candi', 'Candi', 'situs']];
const bolehHidup = () => bisaTiga() && !navigator.connection?.saveData;
/** Pembuka beranda: penyu pembawa pulau. Gambar diamnya tampil dulu, lalu diganti adegan 3D yang pulaunya tumbuh. */
const pembuka = (kata, kelas = '', contoh = '') => `<section class="awal ${kelas}"><div class="berkas" aria-hidden="true"><i></i><i></i><i></i></div><div class="kata">${kata}</div>${contoh}<div class="penyu3" data-penyu><img src="${aset(`gambar/beranda/penyu${bolehHidup() && !diamSaja() ? '-polos' : ''}.webp`)}" alt="Penyu raksasa berenang membawa pulau dengan gunung, Rumah Gadang, candi, dan Kancil" width="1200" height="1080" fetchpriority="high"></div>${kelas ? '' : `<div class="sisi-pulau" data-sisi hidden role="group" aria-label="Lihat sisi pulau">${SISI.map(([id, n]) => `<button type="button" aria-pressed="false" data-id="${id}">${n}</button>`).join('')}<a href="#lab-gunung">Buka labnya</a></div>`}${bisaBergerak() ? '<button type="button" class="tb-jeda" data-jeda></button>' : ''}</section>`;
function pasangPembuka(el) {
  const jeda = $('[data-jeda]', el), tulisJeda = () => { if (jeda) { jeda.innerHTML = ikon(diamSaja() ? 'putar' : 'jeda', 20); jeda.setAttribute('aria-label', diamSaja() ? 'Putar gerak' : 'Jeda gerak'); } }; tulisJeda();
  const awal = $('.awal', el), wadah = $('[data-penyu]', el), gambar = $('img', wadah), sisi = $('[data-sisi]', el); let W = null, pergi = false, jam = 0, lihat = true;
  const pilih = (i) => { const [id, n, lab] = SISI[i]; awal.dataset.rona = id; [...sisi.children].forEach((x, k) => { if (k < SISI.length) x.setAttribute('aria-pressed', k === i); }); const a = $('a', sisi); a.href = `#lab-${lab}`; a.setAttribute('aria-label', `Buka lab ${n}`); W.pandang(id); };
  let ke = -1; const putar = () => { clearTimeout(jam); if (sisi && W && !diamSaja()) jam = setTimeout(() => { if (lihat && W.siap()) { ke = (ke + 1) % SISI.length; pilih(ke); } putar(); }, 4800); };
  const mulai = async () => {
    if (pergi || !bolehHidup()) return;
    try {
      const m = await import('../tiga/penyu.js'); if (pergi) return; W = m.pasangPenyu(wadah); awal.classList.add('hidup3');
      if (sisi) { sisi.hidden = false; sisi.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; clearTimeout(jam); pilih([...sisi.children].indexOf(b)); jam = -1; }); wadah.addEventListener('pointerdown', () => { clearTimeout(jam); }); putar(); }
    } catch { W = null; gambar.src = aset('gambar/beranda/penyu.webp'); }
  };
  const tunda = globalThis.requestIdleCallback ? requestIdleCallback(mulai, { timeout: 1200 }) : setTimeout(mulai, 300);
  const lepas = [pantau(awal, (x) => { lihat = x; }), saatGerak((g) => { tulisJeda(); W?.minta(); if (g) putar(); else clearTimeout(jam); })];
  jeda?.addEventListener('click', () => aturGerak(diamSaja()));
  return () => { pergi = true; (globalThis.cancelIdleCallback || clearTimeout)(tunda); clearTimeout(jam); lepas.forEach((f) => f()); W?.bersih(); };
}
/** Contoh PR di layar pertama: jawaban anak, lalu langkah yang keliru dilingkari. Ketuk untuk mencoba soalnya. */
const contohPr = () => `<button type="button" class="contoh-pr" data-ke="coba">
<svg viewBox="0 0 150 176" role="img" aria-label="Contoh PR: 72 dikurangi 38 dijawab 46, satuannya dilingkari merah."><g font-family="Baloo,sans-serif" font-weight="700" font-size="50" text-anchor="middle" fill="#12323B"><text x="62" y="48">7</text><text x="100" y="48">2</text><text x="62" y="98">3</text><text x="100" y="98">8</text><text x="24" y="98">−</text><path d="M10 112H124" stroke="#12323B" stroke-width="4" stroke-linecap="round"/><g fill="#2F5FC4"><text x="62" y="160">4</text><text x="100" y="160">6</text></g></g><path class="lingkar" pathLength="1" d="M108 6C82 2 76 40 77 88 78 140 84 172 104 171 127 169 128 130 126 82 125 38 122 8 96 10" fill="none" stroke="#C93A26" stroke-width="5" stroke-linecap="round"/></svg>
<span class="sebab"><b>Kelirunya di sini</b><span>2 − 8 dibalik jadi 8 − 2.</span><span class="benar">Pinjam 1 puluhan: <span>12 − 8 = 4.</span> Jadi <b>34</b>.</span><i>Coba soal ini</i></span></button>`;
const tombolMulai = (teks) => `<a class="tb mulai" href="#mulai">${ikon('putar', 30)}${teks}</a>`;
/** Anak yang sudah memilih kelas melihat beranda pendek: satu tombol, dan tiga pilihan lain. Yang belum melihat penjelasan lengkapnya. */
export const beranda = () => (kelasKini() === null ? tentang() : berandaAnak());
function berandaAnak() {
  const p = profil(), kelas = kelasKini(), x = langkahKini(kelas), h = x?.henti;
  const kata = `<h1>${p.nama ? `Halo, ${aman(p.nama)}!` : 'Halo! Siap belajar?'}</h1>${x ? `<p class="berikut"><b>${h.jenis === 'ringkasan' || h.jenis === 'ujian' || h.jenis === 'pr' ? SEBUT[h.jenis] : `${SEBUT[h.jenis]}: ${h.judul}`}</b>${namaMapel(x.bab.mapel, kelas)}, ${x.bab.judul}</p><div class="jejak-bab" role="img" aria-label="Langkah ${x.no} dari ${x.total} di bab ini">${x.jejak.map((s, i) => `<i class="${s ? 'sudah' : i === x.no - 1 ? 'kini' : ''}"></i>`).join('')}</div>` : `<p class="berikut"><b>Semua bab ${KELAS[kelas].nama} sudah tamat!</b>Pilih bab mana saja untuk mengulang.</p>`}<div class="baris">${tombolMulai(!x ? 'Pilih bab' : x.jejak.some(Boolean) ? 'Lanjut belajar' : 'Mulai belajar')}</div><p class="kecil"><a href="#mulai-kelas">${KELAS[kelas].nama}. Ganti kelas</a></p>`;
  const html = `${pembuka(kata, 'anak')}<section class="pilihan-anak"><h2>Atau pilih sendiri</h2><div class="tiga-pilihan">${[['w3', '#lab', gambarLab(LAB.find((l) => l.id === 'rumah')), 'Main di lab'], ['w1', `#kelas-${kelas}`, `<span class="pulau-pilih">${pulau(kelas)}</span>`, `Semua bab ${KELAS[kelas].nama}`], ['w2', '#album', `<span class="tiga-stiker">${['harimau', 'penyu', 'pinisi'].map((s) => gambarStiker(s)).join('')}</span>`, 'Album stiker']].map(([w, u, g, t]) => `<a class="${w}" href="${u}"><div class="gbr" aria-hidden="true">${g}</div><b>${t}</b></a>`).join('')}</div><p class="susul"><a class="taut" href="#tentang">Untuk orang tua: kenali ${KONFIG.nama}</a></p></section>`;
  return { judul: KONFIG.nama, anak: true, html, pasang(el) { return pasangPembuka(el); } };
}
export function tentang() {
  const kelas = kelasKini(), jual = berjualan && !aksesBerlaku();
  const html = `${pembuka(`<h1>PR salah terus?<br>Temukan <mark>letak salahnya</mark></h1><p>Bukan cuma benar atau salah. Anak melihat langkah yang keliru, lalu mencoba soal serupa.</p><div class="baris">${tombolMulai('Mulai belajar')}</div><p class="janji">${ikon('centang', 20)}${berjualan ? 'Bab 1 gratis, tanpa akun.' : 'Gratis, tanpa akun.'} TK sampai kelas 9.</p>`, '', contohPr())}
<div class="selami">
<section class="babak" id="coba" data-adegan><div class="kepala"><h2>Salahkan saja dulu</h2><p>Pilih jawaban yang keliru, lalu lihat di langkah mana jalannya berbelok.</p></div><div class="papan-soal"><div class="meja" data-meja></div><div class="papan-demo" data-demo></div></div></section>
<section class="babak jendela-lab" data-adegan data-jendela><div class="bulatan">${JENDELA.map(([id], i) => `<img src="${aset(`gambar/lab/${id}.webp`)}" alt="" width="960" height="640" loading="lazy"${i ? '' : ' class="kini"'}>`).join('')}</div><div class="kepala"><h2>Pelajarannya bisa diselami</h2><p data-ket>${JENDELA[0][2]}</p><div class="pilih-lab" role="group" aria-label="Contoh lab">${JENDELA.map(([, n], i) => `<button type="button" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="baris"><a class="tb" data-buka href="#lab-${JENDELA[0][0]}">Buka lab ini</a><a class="taut" href="#lab">Lihat ${LAB.length} lab</a></div></div></section>
<section class="babak" data-adegan><div class="kepala"><h2>Anakmu kelas berapa?</h2><p>${berjualan ? 'Bab 1 di setiap mata pelajaran gratis.' : 'Ketuk kelasnya, langsung mulai.'}</p></div><div class="petak-kelas">${ubinKelas(kelas)}</div></section>
<section class="babak"><div class="kepala"><h2>Paham dulu, baru latihan</h2><p>Setiap bab punya jalur yang sama, jadi anak tidak bingung mulai dari mana.</p></div>${htmlPeragaan()}</section>
<section class="babak tali-stiker" data-adegan><div class="kepala"><h2>Tiga misi sehari, satu stiker baru</h2><p>Misinya kecil dan bisa selesai dalam sekali duduk. ${STIKER.length} stiker menunggu.</p></div><a class="tali" href="#album" aria-label="Buka album stiker">${['penyu', 'harimau', 'gurita', 'pinisi', 'orangutan', 'kuda-laut'].map((s, i) => `<span style="--i:${i}">${gambarStiker(s)}</span>`).join('')}</a></section>
<section class="babak suar" data-adegan><div class="kepala"><h2>Ujiannya makin jauh, lampunya makin terang</h2><p>Latihan STS, SAS, dan TKA dengan penghitung waktu. Terlihat mana yang sudah siap.</p><a class="tb" href="#tujuan">Siapkan ujian</a></div>${suar()}</section>
<section class="babak orang-tua" data-adegan><div class="kepala"><h2>Orang tua tahu, tanpa harus menunggui</h2></div><div class="dua-kolom"><div class="tumpuk-kertas" aria-hidden="true" inert><div class="lembaran belakang">${isiLembar(BAB.find((x) => x.kelas === 3 && x.mapel === 'mtk' && x.isi.some(([r]) => r === 'kurangSusun')) || BAB[20], { jumlah: 4, benih: 11, kunci: false, ringkas: true })}</div><div class="lembaran depan">${contohRapor()}</div></div>
<ul class="andalan-baris">${ANDALAN.map(([ik, u, n, d], i) => `<li style="--i:${i}"><a href="${u}">${ikon(ik, 26)}<span><b>${n}</b>${d}</span></a></li>`).join('')}</ul></div>
<h3 class="tengah-kiri">Pernah berkata begini di rumah?</h3>${kataOrangTua()}</section>
<section class="babak" data-adegan><div class="dua-kolom harga-tanya"><div><div class="kepala"><h2>${jual ? 'Satu akses untuk semua anak di rumah' : berjualan ? 'Semua kelas sudah terbuka' : 'Sekarang semuanya terbuka, gratis'}</h2><p>${jual ? 'Kakak dan adik memakai satu akun, tanpa biaya tambahan per anak.' : berjualan ? 'Aksesmu aktif. Lanjutkan dari kelas mana saja.' : 'Tidak perlu akun dan tidak perlu membayar.'}</p></div>${isiPaket()}${jual ? harga() : ''}<p class="susul">${jual ? `<a class="tb" href="#bayar-6b">Ambil 6 bulan</a><a class="taut" href="#kelas">Coba Bab 1 gratis dulu</a>` : ''}</p></div>
<div class="tanya-malam"><h2>Yang sering ditanyakan</h2>${TANYA.map(([t, j]) => `<details class="tanya-jawab"><summary>${t}</summary><p>${j}</p></details>`).join('')}</div></div></section>
<section class="babak fajar" data-adegan><div class="kepala"><h2>Kancil sudah siap berlayar. Giliran anakmu!</h2>${tombolMulai('Mulai belajar')}</div><div class="rakit" aria-hidden="true"><img src="${aset('gambar/beranda/rakit.webp')}" alt="" width="900" height="1000" loading="lazy"></div>${lautFajar}</section></div>`;
  return { judul: KONFIG.nama, html, pasang(el) {
    el.querySelectorAll('[data-ke=coba]').forEach((x) => x.addEventListener('click', (e) => { e.preventDefault(); $('#coba', el).scrollIntoView({ behavior: tenang() ? 'auto' : 'smooth' }); }));
    hitung('buka'); el.querySelectorAll('.tb.mulai, .ubin-kelas').forEach((x) => x.addEventListener('click', () => { hitung('mulai'); }));
    pasangDemo($('[data-demo]', el), $('[data-meja]', el));
    const lepas = [pasangPembuka(el), pasangPeragaan($('.peragaan', el)), pasangJendela($('[data-jendela]', el)), pasangAdegan(el)]; return () => lepas.forEach((f) => f());
  } };
}
/** Tiap babak menunggu sampai terlihat, baru adegannya dimulai satu kali. */
function pasangAdegan(el) {
  const B = [...el.querySelectorAll('[data-adegan]')]; if (diamSaja() || !globalThis.IntersectionObserver) return () => {};
  B.forEach((b) => b.classList.add('tunggu')); const buka = (b) => { b.classList.remove('tunggu'); o.unobserve(b); };
  const o = new IntersectionObserver((e) => e.forEach((x) => { if (x.isIntersecting || x.boundingClientRect.bottom < 0) buka(x.target); }), { rootMargin: '0px 0px -28% 0px' }); B.forEach((b) => o.observe(b));
  const s = saatGerak((g) => { if (!g) B.forEach(buka); }); return () => { o.disconnect(); s(); };
}
/** Jendela kapal selam: bulatannya membuka sesuai guliran, lalu isinya berganti sendiri sampai disentuh. */
function pasangJendela(el) {
  const g = [...el.querySelectorAll('.bulatan img')], t = [...el.querySelectorAll('.pilih-lab button')]; let kini = 0, jam = 0, lihat = false, otomatis = true, antre = 0;
  const buka = (i) => { kini = i; g.forEach((x, k) => x.classList.toggle('kini', k === i)); t.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); $('[data-ket]', el).textContent = JENDELA[i][2]; $('[data-buka]', el).href = `#lab-${JENDELA[i][0]}`; atur(); };
  const atur = () => { clearTimeout(jam); if (lihat && otomatis && !diamSaja()) jam = setTimeout(() => buka((kini + 1) % g.length), 4200); };
  t.forEach((x, i) => x.addEventListener('click', () => { otomatis = false; buka(i); }));
  const ukur = () => { antre = 0; const r = $('.bulatan', el).getBoundingClientRect(), k = diamSaja() ? 1 : Math.max(0, Math.min(1, (innerHeight - r.top) / (Math.min(r.height, innerHeight) * 0.95))); el.style.setProperty('--buka', k.toFixed(3)); }, gulir = () => { antre ||= requestAnimationFrame(ukur); };
  addEventListener('scroll', gulir, { passive: true }); addEventListener('resize', gulir); ukur();
  const lepas = [pantau(el, (x) => { lihat = x; atur(); }), saatGerak(() => { ukur(); atur(); })];
  return () => { clearTimeout(jam); cancelAnimationFrame(antre); removeEventListener('scroll', gulir); removeEventListener('resize', gulir); lepas.forEach((f) => f()); };
}
/** Jalur sepuluh pulau. kini = kelas yang sedang dipakai. */
export function jalurKelas(kini) {
  const isi = KELAS.map((k) => { const b = babKelas(k.no), s = b.reduce((a, x) => a + kemajuanBab(x).selesai, 0); return `<a class="henti${k.no === kini ? ' kini-kelas' : ''}" href="#kelas-${k.no}"><span class="dudukan"><span class="pijak">${pulau(k.no)}</span>${k.no === kini ? kancil('halo') : ''}</span><span class="label"><b>${k.nama}</b><span>${s ? `${s} misi selesai` : `${b.length} bab`}</span></span></a>`; }).join('');
  return `<div class="jalur" data-kol="5" data-lebar="170" data-lewat="${kini == null ? 0 : kini + 1}">${isi}</div>`;
}
/** Meja balok di samping soal: puluhan dan satuan yang jatuh ke tempatnya, lalu satu puluhan pecah saat jawabannya diperiksa. */
const BATANG = (x, i, k = '') => `<g class="jatuh ${k}" style="--i:${i}"><g transform="translate(${x} 70)"><rect width="26" height="170" rx="6" fill="#5B6BD6"/><path d="M3 17h20${'m-20 17h20'.repeat(8)}" stroke="#A9B4F5" stroke-width="2.500"/><path d="M5 6v158" stroke="#8E9BF0" stroke-width="3" stroke-linecap="round"/></g></g>`;
const DADU = (i, n, k) => `<g class="${k}" style="--i:${n}"><g transform="translate(${372 + (i % 4) * 34} ${212 - Math.floor(i / 4) * 34})"><rect width="28" height="28" rx="6" fill="#FFC62E"/><path d="M0 21h28v1q0 6-6 6H6q-6 0-6-6z" fill="#D79A00"/></g></g>`;
const mejaBalok = (a, b) => { const p = Math.floor(a / 10), s = a % 10, lebar = Math.min(38, 290 / p); return `<svg viewBox="0 0 540 330" role="img" aria-label="${a} disusun dari ${p} puluhan dan ${s} satuan">${Array.from({ length: p }, (_, i) => BATANG(44 + i * lebar, i, i === p - 1 ? 'pinjam' : '')).join('')}${Array.from({ length: s }, (_, i) => DADU(i, p + i, 'jatuh')).join('')}${Array.from({ length: 10 }, (_, i) => DADU(s + i, i, 'pecahan')).join('')}
<g class="tulis awal-tulis"><text x="180" y="286">${p} puluhan</text><text x="436" y="286">${s} satuan</text></g><g class="tulis akhir-tulis"><text x="180" y="286">${p - 1} puluhan</text><text x="436" y="286">${s + 10} satuan</text><text x="270" y="320" class="kunci">Pinjam 1 puluhan. Sekarang ${s + 10} − ${b % 10} bisa dihitung.</text></g></svg>${kancil('pikir')}`; };
/** Satu soal hidup di beranda. Tidak dicatat di rapor. */
function pasangDemo(el, meja) {
  const buat = (q) => {
    const [a, b] = (q.tanya || q.t || JSON.stringify(q)).match(/(\d+)\s*[−-]\s*(\d+)/).slice(1).map(Number); meja.classList.remove('dipinjam'); meja.innerHTML = mejaBalok(a, b);
    el.innerHTML = htmlSoal(q, { idForm: 'demo' }) + `<div class="baris"><button class="tb" type="submit" form="demo" disabled>Periksa</button></div><div aria-live="polite" data-hasil></div>`;
    const f = $('#demo', el), t = $('[type=submit]', el); pasangSoal(f, q, (ok) => { t.disabled = !ok; });
    f.addEventListener('submit', (e) => { e.preventDefault(); const j = jawaban(f, q); if (j === null || f.classList.contains('terkunci')) return; const h = periksa(q, j); tandai(f, q, j, h); bunyi[h.benar ? 'benar' : 'salah'](); if (h.benar) percik($('.opsi.ya', f)); meja.classList.add('dipinjam'); $('.kancil', meja)?.replaceWith(elemen(kancil(h.benar ? 'sorak' : 'lup')));
      const hs = $('[data-hasil]', el); hs.innerHTML = `${h.benar ? '<div class="catatan"><b>Tepat!</b> Coba salahkan soal berikutnya, dan lihat rutenya.</div>' : ''}${penjelasan(q, h, j)}`; if (h.benar) $('details', hs)?.setAttribute('open', '');
      t.parentElement.innerHTML = '<button class="tb" type="button" data-lagi>Coba soal serupa</button>';
      $('[data-lagi]', el).addEventListener('click', () => { buat(buatSoal('kurangSusun', { digit: 2 }, undefined)); $('.tanya', el).focus({ preventScroll: true }); }); });
  };
  buat(buatSoal('kurangSusun', { tetap: [72, 38] }, 7));
}
