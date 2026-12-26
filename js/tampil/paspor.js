// Paspor: satu cap untuk setiap bab yang semua misinya tamat. Capnya emas kalau semua timunnya lengkap.
import { $, $$, aman } from '../alat.js';
import { kancil, pulau } from '../gambar.js';
import { gambarCap } from '../adegan.js';
import { BAB, KELAS, babKelas, namaMapel } from '../kurikulum.js';
import { ombak, remah } from '../ui.js';
import { profil } from '../simpan.js';
import { capBab, kemajuanBab, lanjutan } from '../maju.js';

export const tanggalPendek = (t) => { const [y, m, d] = t.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }); };
/** Gambar cap sebuah bab, atau tempat kosongnya bila belum tamat. */
export const capUntuk = (b, c = capBab(b)) => gambarCap(b, c && { kelas: KELAS[b.kelas].nama, tanggal: tanggalPendek(c.tanggal), emas: c.emas });
const MIRING = [-6, 4, -3, 7, -5, 3, 6, -4];

function halamanCap(kelas) {
  return babKelas(kelas).map((b, i) => {
    const c = capBab(b), k = kemajuanBab(b);
    const ket = c ? `${c.emas ? 'Cap emas,' : 'Tamat'} ${tanggalPendek(c.tanggal)}` : k.selesai ? `${k.selesai} dari ${k.total} misi` : `${k.total} misi`;
    return `<li data-mapel="${b.mapel}"><a href="#bab-${b.id}"><span class="dicap" style="--putar:${c ? MIRING[i % MIRING.length] : 0}deg">${capUntuk(b, c)}</span><b>${b.judul}</b><small>${namaMapel(b.mapel, kelas)}</small><small>${ket}</small></a></li>`;
  }).join('');
}

export function paspor(kelas) {
  const p = profil(), C = BAB.map((b) => [b, capBab(b)]).filter(([, c]) => c), jumlah = (k) => C.filter(([b]) => b.kelas === k).length;
  let kini = kelas ?? p.kelas ?? lanjutan()?.bab.kelas ?? 1;
  const saring = KELAS.map((k) => `<button type="button" data-kelas="${k.no}" aria-pressed="${k.no === kini}">${k.nama}${jumlah(k.no) ? `<span class="jumlah" aria-label="${jumlah(k.no)} cap">${jumlah(k.no)}</span>` : ''}</button>`).join('');
  const isian = [['Nama', p.nama ? aman(p.nama) : 'Belum diisi'], ['Kelas', p.kelas != null ? KELAS[p.kelas].nama : 'Belum dipilih'], ['Cap terkumpul', `${C.length} dari ${BAB.length}`], ['Cap emas', C.filter(([, c]) => c.emas).length]];
  const html = `<section class="panji">${remah([['Beranda', '#beranda'], ['Paspor']])}<div><h1>${p.nama ? `Paspor ${aman(p.nama)}` : 'Paspormu'}</h1><p>Bab yang semua misinya tamat mendapat satu cap. Capnya jadi emas kalau semua timunnya lengkap.</p></div></section>
<section class="pita buih">${ombak('var(--buih)')}<div class="saring" role="group" aria-label="Pilih halaman kelas">${saring}</div>
<div class="paspor"><div class="diri"><div class="foto">${kancil('halo')}</div><dl>${isian.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="pulau-paspor" aria-hidden="true">${pulau(kini)}</div></div>
<ol class="halaman-cap">${halamanCap(kini)}</ol></div></section>`;
  return { judul: 'Paspor', html, pasang(el) {
    const tombol = $$('[data-kelas]', el);
    tombol.forEach((t) => t.addEventListener('click', () => {
      kini = Number(t.dataset.kelas); tombol.forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
      $('.halaman-cap', el).innerHTML = halamanCap(kini); $('.pulau-paspor', el).innerHTML = pulau(kini);
      try { history.replaceState(null, '', `#paspor-${kini}`); } catch { /* alamat tidak wajib ikut */ }
    }));
  } };
}
