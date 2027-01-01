// Tombol Mulai belajar: sekali tekan, anak sampai di langkah berikutnya. Kelasnya ditanya sekali saja.
import { $$ } from '../alat.js';
import { kancil, pulau } from '../gambar.js';
import { KELAS } from '../kurikulum.js';
import { babTerbuka } from '../akun.js';
import { profil, ubahProfil } from '../simpan.js';
import { berikutnya, kelasKini } from '../maju.js';
import { namaLab } from '../lab/semua.js';
import { bunyi } from '../suara.js';

export const langkahKini = (kelas = kelasKini()) => (kelas === null ? null : berikutnya(kelas, namaLab, babTerbuka));
const tujuan = (kelas) => langkahKini(kelas)?.henti.url || `#kelas-${kelas}`;
export function mulai() { const k = kelasKini(); return k === null ? gantiKelas() : { pindah: tujuan(k).slice(1) }; }
/** Ubin kelas di beranda: kelasnya dipilih, lalu langsung ke langkah berikutnya. */
export function mulaiKelas(k) { if (!KELAS[k]) return null; ubahProfil(profil().id, { kelas: k }); return { pindah: tujuan(k).slice(1) }; }
export function gantiKelas() {
  const kini = kelasKini();
  return { judul: 'Kamu kelas berapa?', html: `<section class="pita laut pilih-mulai"><div class="tanya-kelas">${kancil('halo')}<div><h1>Kamu kelas berapa?</h1><p>Ketuk kelasmu, langsung ke soal pertama.</p></div></div><div class="petak-kelas">${KELAS.map((k) => `<button type="button" class="ubin-kelas k${k.no}${k.no === kini ? ' kini' : ''}" data-kelas="${k.no}">${pulau(k.no)}<span class="nama">${k.no ? `<small>Kelas</small> <b>${k.no}</b>` : '<b>TK</b>'}</span></button>`).join('')}</div></section>`,
    pasang(el) { $$('[data-kelas]', el).forEach((b) => b.addEventListener('click', () => { const k = Number(b.dataset.kelas); bunyi.klik(); ubahProfil(profil().id, { kelas: k }); location.replace(tujuan(k)); /* tombol kembali tidak terjebak di sini */ })); } };
}
