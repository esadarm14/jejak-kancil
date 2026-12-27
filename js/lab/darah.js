import { tajuk } from './alat-lab.js';

// Lab ini hidup di js/tiga/darah.js. Di perangkat tanpa WebGL, yang tampil gambar diam di bawah ini.
const gambar = `<rect width="320" height="180" fill="#0B4A5A"/><path d="M96 180Q92 84 126 62 142 54 144 40H176Q178 54 194 62 228 84 224 180z" fill="#8FE3E6" opacity=".25"/><path d="M148 74Q118 82 116 132 118 152 140 144 150 116 148 74zM172 74Q202 82 204 132 202 152 180 144 170 116 172 74z" fill="#EE8E90"/><path d="M164 40V84Q164 70 178 70M168 118V180" stroke="#E0251F" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M152 40V180" stroke="#3E63D6" stroke-width="7" stroke-linecap="round"/><path d="M162 88Q176 78 184 94 188 112 172 130 150 118 148 98 150 82 162 88z" fill="#B81E22"/>`;
export default {
  id: 'darah', judul: 'Peredaran darah', mapel: 'ipas', untuk: 'Kelas 5 dan 8', ket: 'Naik kapsul bersama Kancil dan ikuti darah dari jantung sampai kembali lagi.', bantu: 'Ikuti darah dari jantung ke seluruh tubuh, lalu kembali.',
  tiga: () => import('../tiga/darah.js'), foto: 'gambar/lab/darah.webp',
  gambar: tajuk(gambar),
  pasang(p) {
    p.innerHTML = `<div><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Jantung di antara dua paru-paru, arteri merah dan vena biru">${gambar}</svg></div><p class="bacaan" style="font-size:20px">Jantung memompa darah lewat arteri. Darah kembali lewat vena, lalu ke paru-paru untuk mengambil oksigen.</p>`;
    return { tugas: [
      { teks: 'Organ yang memompa darah adalah …', opsi: ['jantung', 'lambung', 'otak'], benar: 0, jelas: 'Jantung berdetak terus, juga saat kita tidur.' },
      { teks: 'Pembuluh yang membawa darah keluar dari jantung namanya …', opsi: ['arteri', 'vena', 'kerongkongan'], benar: 0, jelas: 'Vena membawa darah kembali ke jantung.' },
      { teks: 'Darah mengambil oksigen di …', opsi: ['paru-paru', 'hati', 'usus besar'], benar: 0, jelas: 'Di paru-paru, darah juga melepas karbon dioksida.' }] };
  },
};
