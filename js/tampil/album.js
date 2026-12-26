// Album stiker dan panel misi harian. Tiga misi beres = satu peti = satu stiker baru, tidak pernah kembar.
import { $, aman } from '../alat.js';
import { ikon, kancil } from '../gambar.js';
import { ombak, remah, dialog } from '../ui.js';
import { data, profil, hariIni } from '../simpan.js';
import { misiHari, HARIAN_KOSONG } from '../harian.js';
import { HALAMAN, STIKER, gambarStiker, jatahStiker, ambilStiker } from '../stiker.js';
import { bunyi } from '../suara.js';
import { percik } from '../gerak.js';
import { tanggalPendek } from './paspor.js';

const peti = (buka) => `<svg class="peti${buka ? ' buka' : ''}" viewBox="0 0 120 100" aria-hidden="true">${buka ? '<path d="M60 6l5 14 15-4-8 13H48l-8-13 15 4z" fill="#FFE27A"/>' : ''}<g class="tutup-peti"><path d="M12 50V42Q14 22 34 22H86Q106 22 108 42V50z" fill="#A9561E"/><path d="M26 23h11v27H26zM83 23h11v27H83z" fill="#FFC62E"/></g><path d="M12 50H108V86Q108 94 100 94H20Q12 94 12 86z" fill="#8A4B20"/><path d="M26 50h11v44H26zM83 50h11v44H83z" fill="#E0A800"/><rect x="50" y="42" width="20" height="24" rx="5" fill="#FFC62E"/><circle cx="60" cy="52" r="3.500" fill="#12323B"/><path d="M60 52v7" stroke="#12323B" stroke-width="3.500" stroke-linecap="round"/></svg>`;
const punya = () => STIKER.filter((s) => data().stiker[s.id]).length;
/** Pemberitahuan singkat setelah misi atau lab, hanya kalau ada stiker yang menunggu. */
export const kabarStiker = () => (jatahStiker() ? `<div class="cap-baru kabar-peti">${peti(true)}<div><h3>Petimu bisa dibuka</h3><p>Ada stiker baru di dalamnya.</p><p><a href="#album">Buka petinya</a></p></div></div>` : '');

function isiPanel() {
  const d = data(), t = hariIni(), h = d.harian.tgl === t ? d.harian : HARIAN_KOSONG, M = misiHari(t), jatah = jatahStiker(), beres = d.peti.includes(t), penuh = punya() === STIKER.length;
  const baris = M.map((m) => { const n = Math.min(m.target, h[m.jenis]), ya = n >= m.target; return `<li class="${ya ? 'beres' : ''}"><a href="${m.ke === '#kelas' && profil().kelas != null ? `#kelas-${profil().kelas}` : m.ke}"><i class="tanda-misi" aria-hidden="true">${ya ? ikon('centang', 22) : ''}</i><span>${m.teks}<span class="tersembunyi">${ya ? ', selesai' : ''}</span></span><small>${n}/${m.target}</small></a></li>`; }).join('');
  const kata = penuh ? 'Albummu sudah penuh. Hebat!' : jatah ? (jatah > 1 ? `Ada ${jatah} stiker menunggu.` : 'Ada satu stiker menunggu.') : beres ? 'Peti hari ini sudah dibuka. Besok ada misi baru.' : 'Bereskan tiga misi untuk membuka petinya.';
  return `<div class="misi-hari"><div><h2>Misi hari ini</h2><ul>${baris}</ul></div><div class="tempat-peti">${peti(jatah > 0)}<p>${kata}</p>${jatah ? '<button type="button" class="tb" data-peti>Buka peti</button>' : ''}<a class="taut-album" href="#album">Album: ${punya()} dari ${STIKER.length} stiker</a></div></div>`;
}
/** Ajakan pendek menuju misi hari ini, untuk kepala halaman Belajar. */
export function ajakanHarian() { const d = data(), t = hariIni(), h = d.harian.tgl === t ? d.harian : HARIAN_KOSONG, n = misiHari(t).filter((m) => h[m.jenis] >= m.target).length; return `<a class="tb" href="#album">${jatahStiker() ? 'Buka peti stikermu' : `Misi hari ini: ${n} dari 3`}</a>`; }
export const panelHarian = () => `<div data-harian>${isiPanel()}</div>`;
export function pasangHarian(el, saatDapat = () => {}) {
  const wadah = $('[data-harian]', el);
  wadah.addEventListener('click', async (e) => {
    if (!e.target.closest('[data-peti]')) return;
    const s = ambilStiker(); if (!s) return;
    bunyi.selesai(); percik($('.peti', wadah));
    await dialog({ judul: s.nama, isi: `<div class="dapat-stiker">${gambarStiker(s.id)}<p>${s.fakta}</p></div>`, tombol: [{ teks: 'Tempel di album', nilai: true }] });
    wadah.innerHTML = isiPanel(); saatDapat(s); $('[data-peti], .taut-album', wadah)?.focus({ preventScroll: true });
  });
}
const isiAlbum = () => HALAMAN.map(([judul, l], i) => `<section class="lembar-album a${i + 1}"><h2>${judul}</h2><ul>${l.map(([id, nama, fakta]) => { const t = data().stiker[id]; return `<li class="${t ? 'ada' : ''}">${gambarStiker(id, Boolean(t))}<b>${t ? nama : 'Belum terbuka'}</b>${t ? `<p>${fakta}</p><small>${tanggalPendek(t)}</small>` : ''}</li>`; }).join('')}</ul></section>`).join('');
export function album() {
  const p = profil();
  const html = `<section class="panji">${remah([['Beranda', '#beranda'], ['Album stiker']])}<div><h1>${p.nama ? `Album ${aman(p.nama)}` : 'Album stiker'}</h1><p>Satu stiker untuk setiap peti harian, dan satu untuk setiap bab yang tamat. Tidak ada yang kembar.</p></div>${kancil('sorak').replace('<svg ', '<svg style="width:128px;margin:-8px 0 -46px" ')}</section>
<section class="pita buih">${ombak('var(--buih)')}${panelHarian()}<div class="album">${isiAlbum()}</div></section>`;
  return { judul: 'Album stiker', html, pasang(el) { pasangHarian(el, () => { $('.album', el).innerHTML = isiAlbum(); }); } };
}
