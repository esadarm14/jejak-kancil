import { tajuk } from './alat-lab.js';
import { CERNA } from './pelajaran.js';

// Lab ini hidup di js/tiga/cerna.js. Di perangkat tanpa WebGL, yang tampil gambar diam di bawah ini.
const gambar = `<rect width="320" height="180" fill="#0B5A68"/><path d="M96 180Q92 84 126 62 142 54 144 40H176Q178 54 194 62 228 84 224 180z" fill="#8FE3E6" opacity=".28"/><path d="M160 34V72" stroke="#EE8F8A" stroke-width="9" stroke-linecap="round"/><path d="M160 70Q196 60 194 92 190 114 156 106 172 98 166 84z" fill="#EA6F4E"/><path d="M118 74Q142 60 166 74 148 82 136 98 116 100 118 74z" fill="#A8302A"/><path d="M118 172V118H202V170H176" stroke="#E5A03C" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M134 132H186M186 132Q194 140 184 143H138Q128 148 138 154H184" stroke="#EE7F7C" stroke-width="9" fill="none" stroke-linecap="round"/>`;
export default {
  id: 'cerna', judul: 'Perjalanan makanan', mapel: 'ipas', untuk: 'Kelas 5 dan 8', ket: 'Naik kapsul bersama Kancil dan pelajari pencernaan dari mulut sampai anus.', bantu: 'Ikuti makanan dari mulut sampai keluar.',
  tiga: () => import('../tiga/cerna.js'), foto: 'gambar/lab/cerna.webp',
  // Satu bintang untuk tiap organ. Rangkuman tidak berbintang.
  bintang: Object.keys(CERNA).filter((k) => k !== 'rangkum'),
  gambar: tajuk(gambar),
  pasang(p) {
    p.innerHTML = `<div><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Organ pencernaan: kerongkongan, hati, lambung, usus halus, dan usus besar">${gambar}</svg></div><p class="bacaan" style="font-size:20px">Mulut, kerongkongan, lambung, usus halus, usus besar, rektum, lalu anus.</p>`;
    return { tugas: [
      { teks: 'Setelah ditelan, makanan turun lewat …', opsi: ['kerongkongan', 'hati', 'pankreas'], benar: 0, jelas: 'Ototnya meremas bergantian, namanya gerak peristaltik.' },
      { teks: 'Sari makanan diserap di …', opsi: ['usus halus', 'mulut', 'rektum'], benar: 0, jelas: 'Dinding usus halus penuh jonjot yang menyerap sari makanan.' },
      { teks: 'Apa yang diserap usus besar dari sisa makanan?', opsi: ['air', 'gigi', 'asam lambung'], benar: 0, jelas: 'Karena airnya diserap, sisa makanan menjadi padat.' }] };
  },
};
