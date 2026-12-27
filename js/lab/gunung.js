import { tajuk } from './alat-lab.js';

// Lab ini hidup di js/tiga/gunung.js. Di perangkat tanpa WebGL, yang tampil gambar penampang diam di bawah ini.
const gambar = `<linearGradient id="gn-l" x2="0" y2="1"><stop stop-color="#5DB4E6"/><stop offset="1" stop-color="#D8F1F7"/></linearGradient><radialGradient id="gn-m"><stop stop-color="#FFE08A"/><stop offset=".5" stop-color="#FF8A1F"/><stop offset="1" stop-color="#B9260A"/></radialGradient><rect width="320" height="180" fill="url(#gn-l)"/><path d="M0 110H320V180H0z" fill="#7A5B45"/><path d="M0 134H320V158H0z" fill="#94694A"/><path d="M20 112Q100 96 142 34H178Q220 96 300 112z" fill="#8A6A55"/><path d="M52 110Q112 92 148 40M84 112Q124 96 152 46M268 110Q208 92 172 40M236 112Q196 96 168 46" stroke="#5B443A" stroke-width="5" fill="none"/><path d="M20 112Q60 104 90 88L70 114zM300 112Q260 104 230 88L250 114z" fill="#3F9140"/><path d="M156 38H164L166 134Q206 136 204 152 200 170 160 170T116 152Q114 136 154 134z" fill="url(#gn-m)"/><g fill="#fff" opacity=".85"><circle cx="160" cy="26" r="10"/><circle cx="170" cy="14" r="13"/><circle cx="186" cy="4" r="14"/></g>`;
export default {
  id: 'gunung', judul: 'Gunung api', mapel: 'ipas', untuk: 'Kelas 6 dan 7', ket: 'Belah gunungnya, lalu lihat magma naik sampai meletus.', bantu: 'Lihat isi gunung api dari dapur magma sampai kawah.',
  tiga: () => import('../tiga/gunung.js'), foto: 'gambar/lab/gunung.webp',
  gambar: tajuk(gambar),
  pasang(p) {
    p.innerHTML = `<div data-g1><svg viewBox="0 0 320 180" width="100%" role="img" aria-label="Penampang gunung api: dapur magma di bawah, pipa kepundan di tengah, kawah di puncak">${gambar}</svg></div><p class="bacaan" style="font-size:20px">Dapur magma ada di bawah, pipa kepundan di tengah, dan kawah di puncak.</p>`;
    return { tugas: [
      { teks: 'Tempat magma berkumpul di bawah gunung namanya …', opsi: ['dapur magma', 'kawah', 'lereng'], benar: 0, jelas: 'Letaknya jauh di bawah gunung.' },
      { teks: 'Apa yang mendorong magma naik ke permukaan?', opsi: ['tekanan gas', 'angin', 'air hujan'], benar: 0, jelas: 'Tekanan gas mendorong magma keluar lewat kawah.' },
      { teks: 'Batuan cair yang sudah keluar ke permukaan namanya …', opsi: ['lava', 'magma', 'gempa'], benar: 0, jelas: 'Di dalam bumi namanya magma. Setelah keluar, namanya lava.' }] };
  },
};
