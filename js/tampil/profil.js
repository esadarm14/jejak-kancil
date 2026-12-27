// Profil anak: nama dan kelas saja, supaya beberapa anak bisa memakai perangkat yang sama.
import { $, aman } from '../alat.js';
import { KELAS } from '../kurikulum.js';
import { dialog } from '../ui.js';
import { pengguna } from '../akun.js';
import { tambahProfil, ubahProfil } from '../simpan.js';

const pilihKelas = (nilai) => `<fieldset class="isian"><legend class="label-isian" style="font-weight:700;margin-bottom:6px">Kelas</legend><div class="pilih-kelas">${KELAS.map((k) => `<label><input type="radio" name="kelas" value="${k.no}" ${k.no === nilai ? 'checked' : ''} aria-label="${k.nama}">${k.no || 'TK'}</label>`).join('')}</div></fieldset>`;
const formulir = (p = {}) => `<div class="isian"><label for="nm">Nama panggilan</label><input id="nm" name="nama" maxlength="24" autocomplete="off" value="${aman(p.nama || '')}"></div>${pilihKelas(p.kelas ?? null)}<p class="kecil redup">${pengguna() ? 'Disimpan di perangkat ini dan di akunmu.' : 'Disimpan di perangkat ini saja.'}</p>`;
const baca = (d) => { const nama = $('[name=nama]', d).value.trim(), k = $('[name=kelas]:checked', d); if (!nama) { $('[name=nama]', d).focus(); return undefined; } return { nama, kelas: k ? Number(k.value) : null }; };

export async function formProfil(p) {
  const x = await dialog({ judul: p ? 'Ubah profil' : 'Siapa namamu?', isi: formulir(p), tombol: [{ teks: 'Simpan', nilai: baca }, { teks: 'Batal', nilai: null }], pasang: (d) => $('[name=nama]', d).focus() });
  if (!x) return false; if (p) ubahProfil(p.id, x); else tambahProfil(x.nama, x.kelas); return true;
}
