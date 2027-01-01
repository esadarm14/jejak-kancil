// Memilih kelas, lalu memilih mata pelajaran dan bab.
import { KONFIG } from '../konfig.js';
import { $, $$ } from '../alat.js';
import { pulau, ikon } from '../gambar.js';
import { perahuMapel } from '../adegan.js';
import { KELAS, namaMapel, mapelKelas, babKelas, misiBab, babSumatif, babTka } from '../kurikulum.js';
import { ombak, pasangJalur, remah } from '../ui.js';
import { LAB, deretIps } from '../lab/semua.js';
import { profil, data } from '../simpan.js';
import { kemajuanBab, lanjutan } from '../maju.js';
import { berjualan, babTerbuka } from '../akun.js';
import { jalurKelas } from './beranda.js';
import { ajakanHarian, panelHarian, pasangHarian } from './album.js';
import { STIKER } from '../stiker.js';

export function petaKelas() {
  return { judul: 'Pilih kelas', html: `<section class="pita laut peta"><div class="kepala"><h1>Kamu kelas berapa?</h1><p>Ketuk pulaunya. Boleh juga mampir ke kelas lain untuk mengulang.</p><p style="margin-top:14px">${ajakanHarian()}</p></div>${jalurKelas(profil().kelas)}</section><section class="pita putih">${ombak('#fff')}${panelHarian()}<h2 style="margin-top:48px">Selain bab</h2><ul class="pintas">${[['#tujuan', 'bendera', 'Tujuan mendesak', 'Siap SAS, paham porogapit, dan lainnya'], ['#lab', 'main', 'Lab dan permainan', `${LAB.length} simulasi untuk dimainkan`], ['#album', 'bintang', 'Album stiker', `${STIKER.length} stiker untuk dikumpulkan`], ['#tka', 'jam', 'Latihan TKA', 'Kelas 6 dan kelas 9'], ['#paspor', 'peta', 'Paspor', 'Cap dari bab yang sudah tamat']].map(([u, g, t, k]) => `<li><a href="${u}">${ikon(g, 28)}<span><b>${t}</b><span>${k}</span></span></a></li>`).join('')}</ul></section>`, pasang: (el) => { pasangHarian(el); return pasangJalur($('.jalur', el)); } };
}
const kartuBab = (b) => { const k = kemajuanBab(b); return `<a class="kartu-bab" href="#bab-${b.id}"><h3>${b.judul}</h3>${!berjualan ? '' : b.urut === 1 ? '<span class="cap-gratis">Gratis</span>' : babTerbuka(b) ? '' : `<span class="cap-kunci">${ikon('gembok', 16)}Akses Keluarga</span>`}<p>${b.ket}</p><div class="kaki-kartu">${k.selesai ? `<div class="bilah" role="img" aria-label="${k.persen} persen selesai"><i style="width:${k.persen}%"></i></div>` : ''}<span>${k.selesai ? `${k.selesai} dari ${k.total} misi` : `${k.total} misi`}</span></div></a>`; };
function isiMapel(kelas, m) {
  const b = babKelas(kelas, m), nama = namaMapel(m, kelas), U = data().ujian;
  const nilai = (id, lain) => (U[id]?.length ? `Nilai terbaik ${Math.max(...U[id].map((x) => x.nilai))}` : lain);
  const kartu = [1, 2].flatMap((sem) => [['sts', 'Tengah semester'], ['sas', 'Akhir semester']].map(([j, t]) => { const l = babSumatif(kelas, m, j, sem); return l.length ? `<a href="#sumatif-${kelas}-${m}-${j}-${sem}"><h3>${t} ${sem} (${j.toUpperCase()})</h3><p>${nilai(`s-${kelas}-${m}-${j}-${sem}`, l.map((x) => x.judul).join(', '))}</p>${ikon('lanjut', 28)}</a>` : ''; }));
  if (babTka(kelas, m).length) kartu.push(`<a href="#tka-${kelas}-${m}"><h3>Latihan TKA</h3><p>${nilai(`t-${kelas}-${m}`, `Soal campuran ${KELAS[kelas - 2].nama} sampai ${KELAS[kelas].nama}`)}</p>${ikon('lanjut', 28)}</a>`);
  const tes = kartu.some(Boolean) ? `<h2 style="margin-top:44px">Latihan ujian ${nama}</h2><p style="margin-top:8px">Urutan bab di sekolah bisa berbeda. Cocokkan topiknya sebelum mulai.</p><div class="sumatif">${kartu.join('')}</div>` : '';
  return `<h2 class="tersembunyi">Bab ${nama}</h2><div class="daftar-bab">${b.map(kartuBab).join('')}</div>${tes}`;
}
export function halamanKelas(kelas, mapel) {
  const K = KELAS[kelas], M = mapelKelas(kelas); if (mapel && !M.includes(mapel)) return null;
  const l = lanjutan(), m = mapel || (l?.bab.kelas === kelas ? l.bab.mapel : M[0]), banyak = babKelas(kelas);
  const html = `<section class="panji">${remah([['Pilih kelas', '#kelas'], [K.nama]])}<div><h1>${K.nama}</h1><p>${M.length} mata pelajaran, ${banyak.length} bab, ${banyak.reduce((a, b) => a + misiBab(b).length, 0)} misi.</p></div>${pulau(kelas)}</section>
<section class="pita putih">${ombak('#fff')}<div class="armada" role="tablist" aria-label="Mata pelajaran" style="--n:${M.length}">${M.map((x) => `<button type="button" role="tab" id="tab-${x}" data-mapel="${x}" aria-controls="isi-mapel" aria-selected="${x === m}" tabindex="${x === m ? 0 : -1}">${perahuMapel(x)}<b>${namaMapel(x, kelas)}</b><small>${babKelas(kelas, x).length} bab</small></button>`).join('')}</div>
<div id="isi-mapel" role="tabpanel" aria-labelledby="tab-${m}" data-mapel="${m}">${isiMapel(kelas, m)}</div>${[1, 2].includes(kelas) ? `<h2 style="margin-top:52px">Lab IPS</h2><p style="margin-top:8px">Jelajahi Bumi, Indonesia, bentang alam, dan cuaca bersama Kancil.</p>${deretIps()}` : ''}</section>`;
  return { judul: `${K.nama}${mapel ? ` · ${namaMapel(m, kelas)}` : ''}`, html, pasang(el) {
    const tab = $$('[role=tab]', el), panel = $('#isi-mapel', el);
    const pilih = (t, fokus) => { tab.forEach((x) => { const y = x === t; x.setAttribute('aria-selected', y); x.tabIndex = y ? 0 : -1; }); const x = t.dataset.mapel; panel.dataset.mapel = x; panel.setAttribute('aria-labelledby', t.id); panel.innerHTML = isiMapel(kelas, x); t.scrollIntoView({ block: 'nearest', inline: 'center' }); if (fokus) t.focus(); try { history.replaceState(null, '', `#mapel-${kelas}-${x}`); } catch { /* alamat tidak wajib ikut */ } };
    tab.forEach((t, i) => { t.addEventListener('click', () => pilih(t)); t.addEventListener('keydown', (e) => { const g = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (g) { e.preventDefault(); pilih(tab[(i + g + tab.length) % tab.length], true); } }); });
    const a = $('[aria-selected=true]', el); if (a && a.parentElement.scrollWidth > a.parentElement.clientWidth) a.parentElement.scrollLeft = a.offsetLeft - 24;
  } };
}

export function halamanTka() {
  const U = data().ujian;
  return { judul: 'Latihan TKA', html: `<section class="panji"><div><h1>Latihan TKA</h1><p>Untuk kelas 6 dan kelas 9. Soalnya buatan kami, bukan soal resmi.</p></div></section><section class="pita putih">${ombak('#fff')}${[6, 9].map((k) => `<h2${k === 9 ? ' style="margin-top:44px"' : ''}>${KELAS[k].nama}</h2><div class="sumatif">${['mtk', 'bindo'].map((m) => { const u = U[`t-${k}-${m}`]; return `<a data-mapel="${m}" href="#tka-${k}-${m}"><h3>${namaMapel(m, k)}</h3><p>${u?.length ? `Nilai terbaik ${Math.max(...u.map((x) => x.nilai))}` : `${KONFIG.soalTka} soal, ${KONFIG.menitTka} menit atau santai`}</p>${ikon('lanjut', 28)}</a>`; }).join('')}</div>`).join('')}</section>` };
}
