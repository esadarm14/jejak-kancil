import { tajuk } from './alat-lab.js';

const gambar = '<rect width="320" height="180" fill="#3BA3D0"/><path d="M14 52q12-8 24 8l36 44q10 18-4 18-16-6-30-28-18-22-26-42z" fill="#E98A3A"/><path d="M84 132q30-6 72 8 4 8-8 8-36-2-64-8z" fill="#E5564A"/><path d="M104 62q20 4 30-14 16 4 12 26-4 26-20 30-24 2-26-18-2-16 4-24z" fill="#5FB45A"/><path d="M166 66q20-8 32-6-10 10-22 10 2 10 14 10-8 8-12 8 6 18 2 24-8-10-10-24-8-10-4-22z" fill="#9A6FD0"/><path d="M234 82q20-10 30 4 20-2 42 12v44q-16-2-26-20-20-6-30-22-14-6-16-18z" fill="#F0C23C"/>';
export default {
  id: 'peta', judul: 'Peta Indonesia', mapel: 'ipas', untuk: 'Kelas 1 ke atas', ket: 'Jelajahi pulau, 38 provinsi, ibu kota, kabupaten, dan batas negara.', bantu: 'Ketuk provinsi untuk mengenalnya.',
  tiga: () => import('../tiga/peta.js'), foto: 'gambar/lab/peta.webp', gambar: tajuk(gambar),
  pasang(p) {
    p.innerHTML = `<div><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Lima pulau besar Indonesia: Sumatra, Jawa, Kalimantan, Sulawesi, dan Papua">${gambar}</svg></div><p class="bacaan" style="font-size:20px">Lima pulau besar: Sumatra, Jawa, Kalimantan, Sulawesi, dan Papua.</p>`;
    return { tugas: [{ teks: 'Negara kita dibagi menjadi wilayah yang namanya …', opsi: ['provinsi', 'samudra', 'benua'], benar: 0, jelas: 'Indonesia punya 38 provinsi.' }, { teks: 'Ibu kota Jawa Barat adalah …', opsi: ['Bandung', 'Surabaya', 'Medan'], benar: 0, jelas: 'Surabaya ada di Jawa Timur, Medan di Sumatera Utara.' }, { teks: 'Negara tetangga kita di darat adalah …', opsi: ['Malaysia', 'Jepang', 'Mesir'], benar: 0, jelas: 'Malaysia ada di Pulau Kalimantan bagian utara.' }] };
  },
};
