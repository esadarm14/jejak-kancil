// Memilih kelas, lalu memilih mata pelajaran dan bab.
import { $, $$ } from '../alat.js';
import { pulau, ikon } from '../gambar.js';
import { perahuMapel } from '../adegan.js';
import { KELAS, namaMapel, mapelKelas, babKelas, misiBab } from '../kurikulum.js';
import { ombak, pasangJalur, remah } from '../ui.js';
import { profil, data } from '../simpan.js';
import { kemajuanBab, lanjutan } from '../maju.js';
import { jalurKelas } from './beranda.js';

export function petaKelas() {
  return { judul: 'Pilih kelas', html: `<section class="pita laut peta"><div class="kepala"><h1>Kamu kelas berapa?</h1><p>Ketuk pulaunya. Boleh juga mampir ke kelas lain untuk mengulang.</p></div>${jalurKelas(profil().kelas)}</section>`, pasang: (el) => pasangJalur($('.jalur', el)) };
}
const kartuBab = (b) => { const k = kemajuanBab(b); return `<a class="kartu-bab" href="#bab-${b.id}"><h3>${b.judul}</h3><p>${b.ket}</p><div class="kaki-kartu">${k.selesai ? `<div class="bilah" role="img" aria-label="${k.persen} persen selesai"><i style="width:${k.persen}%"></i></div>` : ''}<span>${k.selesai ? `${k.selesai} dari ${k.total} misi` : `${k.total} misi`}</span></div></a>`; };
function isiMapel(kelas, m) {
  const b = babKelas(kelas, m), nama = namaMapel(m, kelas), U = data().ujian;
  const s = (j) => { const u = U[`s-${kelas}-${m}-${j}`]; return u?.length ? `Nilai terbaik ${Math.max(...u.map((x) => x.nilai))}` : `${j === 'sts' ? `${Math.ceil(b.length / 2)} bab pertama` : `Semua ${b.length} bab`}`; };
  const tes = kelas > 0 && b.length > 1 ? `<h2 style="margin-top:44px">Latihan ujian ${nama}</h2><div class="sumatif">${[['sts', 'Tengah semester (STS)'], ['sas', 'Akhir semester (SAS)']].map(([j, t]) => `<a href="#sumatif-${kelas}-${m}-${j}"><h3>${t}</h3><p>${s(j)}</p>${ikon('lanjut', 28)}</a>`).join('')}</div>` : '';
  return `<h2 class="tersembunyi">Bab ${nama}</h2><div class="daftar-bab">${b.map(kartuBab).join('')}</div>${tes}`;
}
export function halamanKelas(kelas, mapel) {
  const K = KELAS[kelas], M = mapelKelas(kelas); if (mapel && !M.includes(mapel)) return null;
  const l = lanjutan(), m = mapel || (l?.bab.kelas === kelas ? l.bab.mapel : M[0]), banyak = babKelas(kelas);
  const html = `<section class="panji">${remah([['Pilih kelas', '#kelas'], [K.nama]])}<div><h1>${K.nama}</h1><p>${M.length} mata pelajaran, ${banyak.length} bab, ${banyak.reduce((a, b) => a + misiBab(b).length, 0)} misi.</p></div>${pulau(kelas)}</section>
<section class="pita putih">${ombak('#fff')}<div class="armada" role="tablist" aria-label="Mata pelajaran" style="--n:${M.length}">${M.map((x) => `<button type="button" role="tab" id="tab-${x}" data-mapel="${x}" aria-controls="isi-mapel" aria-selected="${x === m}" tabindex="${x === m ? 0 : -1}">${perahuMapel(x)}<b>${namaMapel(x, kelas)}</b><small>${babKelas(kelas, x).length} bab</small></button>`).join('')}</div>
<div id="isi-mapel" role="tabpanel" aria-labelledby="tab-${m}" data-mapel="${m}">${isiMapel(kelas, m)}</div></section>`;
  return { judul: `${K.nama}${mapel ? ` · ${namaMapel(m, kelas)}` : ''}`, html, pasang(el) {
    const tab = $$('[role=tab]', el), panel = $('#isi-mapel', el);
    const pilih = (t, fokus) => { tab.forEach((x) => { const y = x === t; x.setAttribute('aria-selected', y); x.tabIndex = y ? 0 : -1; }); const x = t.dataset.mapel; panel.dataset.mapel = x; panel.setAttribute('aria-labelledby', t.id); panel.innerHTML = isiMapel(kelas, x); t.scrollIntoView({ block: 'nearest', inline: 'center' }); if (fokus) t.focus(); try { history.replaceState(null, '', `#mapel-${kelas}-${x}`); } catch { /* alamat tidak wajib ikut */ } };
    tab.forEach((t, i) => { t.addEventListener('click', () => pilih(t)); t.addEventListener('keydown', (e) => { const g = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (g) { e.preventDefault(); pilih(tab[(i + g + tab.length) % tab.length], true); } }); });
    const a = $('[aria-selected=true]', el); if (a && a.parentElement.scrollWidth > a.parentElement.clientWidth) a.parentElement.scrollLeft = a.offsetLeft - 24;
  } };
}
