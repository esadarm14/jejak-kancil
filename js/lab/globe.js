import { tajuk } from './alat-lab.js';

const gambar = '<rect width="320" height="180" fill="#FFE9B8"/><path d="M130 168h60l-8-12h-44z" fill="#8A5A30"/><circle cx="160" cy="84" r="66" fill="#2E97D0"/><path d="M112 44q28-18 46-4 6 18-12 24-4 16-18 12-18-8-16-32zM134 92q20-4 24 12-4 24-18 34-12-20-6-46zM176 36q24-4 38 14 10 22-4 30-18 2-24-10-16-10-10-34zM190 96q16-4 22 8-4 18-16 18-10-10-6-26z" fill="#7DBB5C"/><path d="M94 84h132" stroke="#FFC62E" stroke-width="4"/>';
export default {
  id: 'globe', judul: 'Globe interaktif', mapel: 'ipas', untuk: 'Kelas 1 ke atas', ket: 'Putar Bumi, lalu kenali benua, samudra, negara, dan garis khatulistiwa.', bantu: 'Putar globenya, lalu ketuk tempat yang ingin kamu kenali.',
  tiga: () => import('../tiga/globe.js'), foto: 'gambar/lab/globe.webp', gambar: tajuk(gambar),
  pasang(p) {
    p.innerHTML = `<div><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Globe dengan daratan hijau, air biru, dan garis khatulistiwa kuning">${gambar}</svg></div><p class="bacaan" style="font-size:20px">Biru itu air, hijau itu daratan, dan garis kuning itu khatulistiwa.</p>`;
    return { tugas: [{ teks: 'Daratan yang sangat luas namanya …', opsi: ['benua', 'samudra', 'sungai'], benar: 0, jelas: 'Ada tujuh benua di dunia.' }, { teks: 'Indonesia ada di benua …', opsi: ['Asia', 'Afrika', 'Eropa'], benar: 0, jelas: 'Indonesia ada di benua Asia.' }, { teks: 'Garis khayal di tengah Bumi namanya garis …', opsi: ['khatulistiwa', 'pantai', 'batas'], benar: 0, jelas: 'Garis khatulistiwa melewati Indonesia.' }] };
  },
};
