// Peta satu bab: ringkasan, lab, misi, PR Kancil, dan ujian sebagai pulau-pulau di jalur jejak.
import { $ } from '../alat.js';
import { kancil, barisTimun, ikon } from '../gambar.js';
import { perahuMapel, pulauHenti, WARNA } from '../adegan.js';
import { KELAS, namaMapel, cariBab, babKelas } from '../kurikulum.js';
import { ombak, pasangJalur, remah } from '../ui.js';
import { hentiBab, kemajuanBab } from '../maju.js';
import { namaLab } from '../lab/semua.js';

const KET = { ringkasan: 'Baca intinya dulu', lab: 'Coba langsung', misi: '5 soal', pr: 'Periksa pekerjaannya', ujian: '10 soal' };
export function halamanBab(id) {
  const b = cariBab(id); if (!b) return null;
  const nama = namaMapel(b.mapel, b.kelas), H = hentiBab(b, namaLab), k = kemajuanBab(b), kini = H.findIndex((x) => !x.selesai);
  const stop = H.map((x, i) => `<a class="henti${i === kini ? ' kini' : ''}" href="${x.url}"><span class="dudukan">${pulauHenti(x.jenis, { angka: x.no, warna: WARNA[b.mapel][0], selesai: x.selesai })}${i === kini ? kancil('halo') : ''}</span><span class="label"><b>${x.judul}</b>${x.jenis === 'misi' && x.selesai ? barisTimun(x.timun, 24) : `<span>${x.jenis === 'ujian' && x.selesai ? `Nilai terbaik ${x.nilai}` : x.selesai ? 'Selesai' : x.jenis === 'misi' ? `Misi ${x.no}, ${KET.misi}` : KET[x.jenis]}</span>`}</span></a>`).join('');
  const lain = babKelas(b.kelas, b.mapel), j = lain.indexOf(b);
  const html = `<section class="panji" style="background:var(--m)">${remah([[KELAS[b.kelas].nama, `#kelas-${b.kelas}`], [nama, `#mapel-${b.kelas}-${b.mapel}`], [`Bab ${b.urut}`]])}<div><h1>${b.judul}</h1><p>${b.ket}</p></div>${perahuMapel(b.mapel)}</section>
<section class="pita laut">${ombak('var(--laut)')}<div class="kepala" style="max-width:none"><h2>${k.selesai === 0 ? 'Mulai dari mana saja' : k.selesai === k.total ? 'Semua misi selesai' : `${k.selesai} dari ${k.total} misi selesai`}</h2><p>${k.selesai === k.total ? 'Ulangi misi untuk melengkapi timunnya, atau lanjut ke bab berikutnya.' : 'Ikuti jejaknya dari ringkasan sampai ujian. Boleh melompat kalau sudah bisa.'}</p></div>
<div class="jalur" data-kol="5" data-lebar="190" data-lewat="${kini < 0 ? H.length : kini + 1}">${stop}</div></section>
<section class="pita putih">${ombak('#fff')}<h2>Lembar cetak dan rapor</h2><div class="sumatif"><a href="#lembar-${b.id}"><h3>Cetak lembar latihan</h3><p>Soal di kertas, kuncinya di halaman terpisah.</p>${ikon('cetak', 28)}</a><a href="#rapor"><h3>Lihat rapor</h3><p>Topik yang sudah kuat dan yang perlu diulang.</p>${ikon('rapor', 28)}</a>${lain[j + 1] ? `<a href="#bab-${lain[j + 1].id}"><h3>Bab berikutnya</h3><p>${lain[j + 1].judul}</p>${ikon('lanjut', 28)}</a>` : `<a href="#mapel-${b.kelas}-${b.mapel}"><h3>Semua bab ${nama}</h3><p>Ini bab terakhir di ${KELAS[b.kelas].nama}.</p>${ikon('peta', 28)}</a>`}</div></section>`;
  return { judul: b.judul, mapel: b.mapel, html, pasang: (el) => pasangJalur($('.jalur', el)) };
}
