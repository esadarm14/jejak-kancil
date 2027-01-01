import { tajuk } from './alat-lab.js';

// Lab ini hidup di js/tiga/siklus.js. Di perangkat tanpa WebGL, yang tampil gambar diam di bawah ini.
const gambar = `<rect width="320" height="180" fill="#BFE6F2"/><circle cx="44" cy="36" r="18" fill="#FFC62E"/><path d="M150 180V122Q196 112 232 58 262 92 320 108V180z" fill="#6DA76A"/><path d="M0 122H156V180H0z" fill="#2A9CC4"/><path d="M232 86Q206 112 214 126T152 140" stroke="#2A9CC4" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M196 46q4-16 22-14 8-14 24-8 16-4 18 10 14 2 12 12z" fill="#7B8A96"/><path d="M208 54l-4 12M224 54l-4 12M240 54l-4 12M256 54l-4 12" stroke="#1C7FB0" stroke-width="3" stroke-linecap="round"/><path d="M62 112q-8-12 0-22t0-22M92 112q-8-12 0-22t0-22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M104 46Q140 22 180 36m-10-9l11 9-13 5" stroke="#12323B" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
export default {
  id: 'siklus', judul: 'Siklus air', mapel: 'ipas', untuk: 'Kelas 5 dan 7', ket: 'Ikuti air dari laut ke awan, turun sebagai hujan, lalu kembali lagi.', bantu: 'Ikuti perjalanan airnya dari laut.',
  tiga: () => import('../tiga/siklus.js'), foto: 'gambar/lab/siklus.webp',
  gambar: tajuk(gambar),
  pasang(p) {
    p.innerHTML = `<div><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Air menguap dari laut, menjadi awan, turun sebagai hujan di gunung, lalu mengalir lewat sungai ke laut">${gambar}</svg></div><p class="bacaan" style="font-size:20px">Menguap, menjadi awan, turun sebagai hujan, lalu kembali ke laut.</p>`;
    return { tugas: [
      { teks: 'Air laut yang dipanaskan Matahari menjadi uap. Namanya …', opsi: ['evaporasi', 'presipitasi', 'infiltrasi'], benar: 0, jelas: 'Evaporasi sama dengan penguapan.' },
      { teks: 'Uap air menjadi titik-titik air di awan. Namanya …', opsi: ['kondensasi', 'evaporasi', 'limpasan'], benar: 0, jelas: 'Di tempat tinggi udaranya dingin, jadi uap mengembun.' },
      { teks: 'Air hujan yang meresap ke tanah disebut …', opsi: ['infiltrasi', 'transpirasi', 'kondensasi'], benar: 0, jelas: 'Akar pohon membantu air meresap ke tanah.' }] };
  },
};
