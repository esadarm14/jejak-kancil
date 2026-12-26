// Profil anak: nama dan kelas saja, supaya beberapa anak bisa memakai perangkat yang sama.
import { $, aman } from '../alat.js';
import { KELAS } from '../kurikulum.js';
import { dialog } from '../ui.js';
import { pengguna } from '../akun.js';
import { semuaProfil, profil, pilihProfil, tambahProfil, ubahProfil } from '../simpan.js';

const pilihKelas = (nilai) => `<fieldset class="isian"><legend class="label-isian" style="font-weight:700;margin-bottom:6px">Kelas</legend><div class="pilih-kelas">${KELAS.map((k) => `<label><input type="radio" name="kelas" value="${k.no}" ${k.no === nilai ? 'checked' : ''} aria-label="${k.nama}">${k.no || 'TK'}</label>`).join('')}</div></fieldset>`;
const formulir = (p = {}) => `<div class="isian"><label for="nm">Nama panggilan</label><input id="nm" name="nama" maxlength="24" autocomplete="off" value="${aman(p.nama || '')}"></div>${pilihKelas(p.kelas ?? null)}<p class="kecil redup">${pengguna() ? 'Disimpan di perangkat ini dan di akunmu.' : 'Disimpan di perangkat ini saja.'}</p>`;
const baca = (d) => { const nama = $('[name=nama]', d).value.trim(), k = $('[name=kelas]:checked', d); if (!nama) { $('[name=nama]', d).focus(); return undefined; } return { nama, kelas: k ? Number(k.value) : null }; };

export async function formProfil(p) {
  const x = await dialog({ judul: p ? 'Ubah profil' : 'Siapa namamu?', isi: formulir(p), tombol: [{ teks: 'Simpan', nilai: baca }, { teks: 'Batal', nilai: null }], pasang: (d) => $('[name=nama]', d).focus() });
  if (!x) return false; if (p) ubahProfil(p.id, x); else tambahProfil(x.nama, x.kelas); return true;
}
/** Dialog profil dari kepala situs. Kembali true bila ada yang berubah. */
export async function bukaProfil() {
  const l = semuaProfil(), kini = profil(); if (l.length === 1 && !kini.nama) return formProfil();
  const x = await dialog({ judul: 'Siapa yang belajar?', isi: `<div class="daftar-profil">${l.map((p) => `<div><button type="button" class="ganti" data-id="${p.id}" aria-pressed="${p.id === kini.id}"><b>${aman(p.nama || 'Tanpa nama')}</b>${p.kelas != null ? KELAS[p.kelas].nama : 'Kelas belum dipilih'}</button><button type="button" class="tb kedua kecil" data-ubah="${p.id}">Ubah</button></div>`).join('')}</div>`, tombol: [{ teks: 'Tambah anak', nilai: 'tambah', kelas: 'kedua' }],
    pasang: (d, tutup) => $('.daftar-profil', d).addEventListener('click', (e) => { const g = e.target.closest('[data-id]'), u = e.target.closest('[data-ubah]'); if (g) tutup({ pilih: g.dataset.id }); if (u) tutup({ ubah: u.dataset.ubah }); }) });
  if (x === 'tambah') return formProfil(); if (x?.ubah) return formProfil(l.find((p) => p.id === x.ubah)); if (x?.pilih && x.pilih !== kini.id) { pilihProfil(x.pilih); return true; } return false;
}
