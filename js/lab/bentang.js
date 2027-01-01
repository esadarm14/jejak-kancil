import { tajuk } from './alat-lab.js';

const gambar = '<rect width="320" height="180" fill="#BFE6F2"/><path d="M0 128H90V180H0z" fill="#2A9CC4"/><path d="M70 180Q84 130 120 126L176 122 190 84H232L270 24 320 100V180z" fill="#6DA76A"/><path d="M270 24l20 32-14-4-8 8-10-10-10 8z" fill="#fff"/><path d="M70 180Q80 136 106 128L120 126Q104 150 104 180z" fill="#F0D79A"/><path d="M252 70Q214 104 190 128T92 150" stroke="#2A9CC4" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M134 110h22v14h-22z" fill="#FFF3DF"/><path d="M130 111l15-12 15 12z" fill="#C8452E"/>';
export default {
  id: 'bentang', judul: 'Bentang alam', mapel: 'ipas', untuk: 'Kelas 1 ke atas', ket: 'Daki gunung, hanyutkan perahu di sungai, dan main di pantai.', bantu: 'Ketuk tempat yang ingin kamu jelajahi.',
  tiga: () => import('../tiga/bentang.js'), foto: 'gambar/lab/bentang.webp', gambar: tajuk(gambar),
  pasang(p) {
    p.innerHTML = `<div><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Gunung, dataran tinggi, sungai, dataran rendah, pantai, dan laut">${gambar}</svg></div><p class="bacaan" style="font-size:20px">Dari gunung yang tinggi, sungai mengalir melewati dataran rendah sampai ke pantai.</p>`;
    return { tugas: [{ teks: 'Tempat yang paling tinggi adalah …', opsi: ['gunung', 'pantai', 'sungai'], benar: 0, jelas: 'Puncak gunung tinggi dan dingin.' }, { teks: 'Daratan bertemu laut di …', opsi: ['pantai', 'gunung', 'dataran tinggi'], benar: 0, jelas: 'Di pantai ada pasir dan ombak.' }, { teks: 'Air sungai mengalir ke …', opsi: ['laut', 'puncak gunung', 'awan'], benar: 0, jelas: 'Air mengalir dari tempat tinggi ke tempat rendah.' }] };
  },
};
