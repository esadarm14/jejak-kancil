import { tajuk } from './alat-lab.js';

const gambar = '<rect width="160" height="180" fill="#8FD3F0"/><rect x="160" width="160" height="180" fill="#7C93A3"/><circle cx="60" cy="48" r="22" fill="#FFC62E"/><path d="M0 130Q160 104 320 130V180H0z" fill="#6DB35A"/><path d="M206 58q4-20 26-16 10-16 28-8 18-2 18 14 16 2 12 14h-82z" fill="#E6EDF1"/><path d="M216 72l-6 20M238 72l-6 20M260 72l-6 20M282 72l-6 20" stroke="#BFE6F7" stroke-width="4" stroke-linecap="round"/><path d="M92 106h40v30H92z" fill="#FFF3DF"/><path d="M84 108l28-22 28 22z" fill="#C8452E"/><path d="M222 126q0-22 24-22t24 22z" fill="#E5452F"/><path d="M246 126v24" stroke="#4A2614" stroke-width="4"/>';
export default {
  id: 'cuaca', judul: 'Cuaca dan iklim', mapel: 'ipas', untuk: 'Kelas 1 ke atas', ket: 'Atur matahari, angin, dan hujan. Kenali musim dan iklim.', bantu: 'Pilih cuacanya, lalu lihat yang terjadi.',
  tiga: () => import('../tiga/cuaca.js'), foto: 'gambar/lab/cuaca.webp', gambar: tajuk(gambar),
  pasang(p) {
    p.innerHTML = `<div><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Separuh langit cerah dengan Matahari, separuh lagi mendung dan hujan">${gambar}</svg></div><p class="bacaan" style="font-size:20px">Cuaca bisa cerah, berawan, berangin, atau hujan.</p>`;
    return { tugas: [{ teks: 'Saat hujan, kita memakai …', opsi: ['payung', 'kipas', 'topi pantai'], benar: 0, jelas: 'Payung membuat badan tetap kering.' }, { teks: 'Musim yang jarang hujan namanya musim …', opsi: ['kemarau', 'hujan', 'salju'], benar: 0, jelas: 'Indonesia punya musim kemarau dan musim hujan.' }, { teks: 'Baju cepat kering saat cuaca …', opsi: ['cerah', 'hujan', 'badai'], benar: 0, jelas: 'Panas Matahari membuat air di baju menguap.' }] };
  },
};
