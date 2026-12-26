// Halaman tujuan mendesak: daftar, rencana satu tujuan, dan kesiapan SAS satu kelas.
import { ikon, kancil } from '../gambar.js';
import { KELAS, namaMapel } from '../kurikulum.js';
import { ombak, remah } from '../ui.js';
import { profil } from '../simpan.js';
import { TUJUAN, LULUS, cariTujuan, langkahTujuan, siapSas, semesterKini } from '../tujuan.js';

export const pilihKelas = () => { const k = profil().kelas; return `<ul class="pilih-sas">${KELAS.filter((x) => x.no > 0).map((x) => `<li><a href="#siap-sas-${x.no}"${x.no === k ? ' class="kini"' : ''} aria-label="Siap SAS ${x.nama}">${x.no}</a></li>`).join('')}</ul>`; };
/** Dipakai di beranda dan halaman daftar tujuan. */
export const papanTujuan = (h = 'h3') => `<div class="mendesak"><div class="sas"><${h}>Siap SAS</${h}><p>Latihan akhir semester untuk tiap mata pelajaran, dengan penghitung waktu. Terlihat mana yang sudah siap dan mana yang belum.</p><p><b>Anakmu kelas berapa?</b></p>${pilihKelas()}</div><ul class="janji">${TUJUAN.map((t) => `<li><a href="#tujuan-${t.id}"><b>${t.judul}</b><span>${KELAS[t.kelas].nama}, ${t.langkah.length + 1} langkah</span>${ikon('lanjut', 24)}</a></li>`).join('')}</ul></div>`;
const ukuran = `Tandanya siap: nilai ${LULUS} ke atas. Ini ukuran latihan di sini, bukan jaminan nilai di sekolah.`;

export const daftarTujuan = () => ({ judul: 'Tujuan mendesak', html: `<section class="panji"><div><h1>Ada yang mendesak?</h1><p>Pilih tujuannya. Langkahnya sudah kami urutkan dari dasarnya.</p></div></section><section class="pita putih">${ombak('#fff')}${papanTujuan('h2')}<p class="redup" style="margin-top:24px">${ukuran}</p></section>` });

export function halamanTujuan(id) {
  const t = cariTujuan(id); if (!t) return null;
  const L = langkahTujuan(t), berikut = L.find((x) => !x.selesai);
  return { judul: t.judul, mapel: 'mtk', html: `<section class="panji">${remah([['Beranda', '#beranda'], ['Tujuan mendesak', '#tujuan'], [t.judul]])}<div><h1>${t.judul}</h1><p>${t.untuk}</p></div>${kancil(berikut ? 'halo' : 'sorak').replace('<svg ', '<svg style="width:120px;margin:-8px 0 -46px" ')}</section>
<section class="pita putih">${ombak('#fff')}<h2>${berikut ? `${L.filter((x) => x.selesai).length} dari ${L.length} langkah selesai` : 'Semua langkah selesai'}</h2><ol class="rencana">${L.map((x, i) => `<li class="${x.selesai ? 'beres' : x === berikut ? 'kini' : ''}"><span class="no" aria-hidden="true">${x.selesai ? ikon('centang', 22) : i + 1}</span><div><a href="${x.url}"><b>${x.judul}</b></a><span>${x.bab.judul}, ${KELAS[x.bab.kelas].nama}${x.ujian ? (x.nilai === null ? `. Selesai kalau nilainya ${LULUS} ke atas` : `. Nilai terakhir ${x.nilai}${x.selesai ? '' : `, targetnya ${LULUS}`}`) : ''}${x.selesai ? '<span class="tersembunyi">, sudah selesai</span>' : ''}</span></div></li>`).join('')}</ol>
<p class="baris" style="margin-top:26px">${berikut ? `<a class="tb" href="${berikut.url}">${berikut === L[0] ? 'Mulai langkah pertama' : 'Lanjut langkah berikutnya'}</a>` : '<a class="tb" href="#rapor">Kirim rapornya ke orang tua</a>'}<a class="tb kedua" href="#tujuan">Tujuan lain</a></p><p class="redup" style="margin-top:18px">${ukuran}</p></section>` };
}

export function halamanSas(kelas, sem = semesterKini()) {
  const L = siapSas(kelas, sem), siap = L.filter((x) => x.siap).length, berikut = L.find((x) => !x.siap);
  return { judul: `Siap SAS ${KELAS[kelas].nama}`, html: `<section class="panji">${remah([['Beranda', '#beranda'], ['Tujuan mendesak', '#tujuan'], ['Siap SAS']])}<div><h1>Siap SAS ${KELAS[kelas].nama}</h1><p>Kerjakan satu per satu. Yang nilainya di bawah ${LULUS} diulang lagi dengan soal baru.</p></div></section>
<section class="pita putih">${ombak('#fff')}<div class="kepala-sas"><h2>${siap} dari ${L.length} mata pelajaran siap</h2><div class="baris" role="group" aria-label="Semester">${[1, 2].map((s) => `<a class="tb kecil${s === sem ? '' : ' kedua'}" href="#siap-sas-${kelas}-${s}"${s === sem ? ' aria-current="true"' : ''}>Semester ${s}</a>`).join('')}</div></div>
<div class="sumatif">${L.map((x) => `<a data-mapel="${x.mapel}" href="${x.url}"><h3>${namaMapel(x.mapel, kelas)}</h3><p>${x.siap ? `<b>Siap.</b> Nilai terakhir ${x.nilai}` : x.nilai === null ? 'Belum dicoba' : `Nilai terakhir ${x.nilai}, perlu diulang`}</p><p class="redup">${x.bab.map((b) => b.judul).join(', ')}</p>${ikon(x.siap ? 'centang' : 'lanjut', 28)}</a>`).join('')}</div>
<p class="baris" style="margin-top:26px">${berikut ? `<a class="tb" href="${berikut.url}">Latihan ${namaMapel(berikut.mapel, kelas)}</a>` : ''}<a class="tb kedua" href="#rapor">Lihat rapor</a></p><p class="redup" style="margin-top:18px">Urutan bab di sekolah bisa berbeda, jadi cocokkan topiknya dulu. ${ukuran}</p></section>` };
}
