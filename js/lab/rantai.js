import { $ } from '../alat.js';
import { svg, tajuk, teks, T, KUNYIT } from './alat-lab.js';

const mata = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="${T}"/>`;
/** [nama, banyak saat seimbang, gambar berpusat di 0,0 kira-kira 56 x 56] */
const H = [
  ['Padi', 6, '<path d="M0 28Q2 0-4-22M0 28Q10 6 18-6M0 28Q-10 8-20 0" stroke="#4C9140" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-4-22q-9 3-8 11M-4-22q6 3 5 11M18-6q-7 0-8 7M18-6q6 4 2 10" stroke="#E0B23C" stroke-width="7" fill="none" stroke-linecap="round"/>'],
  ['Belalang', 5, `<path d="M-6 6L-20-14-24 20M6 8l10 14" stroke="#3E7F38" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="-2" cy="4" rx="22" ry="8" fill="#75BC57"/><circle cx="19" cy="-2" r="9" fill="#62A948"/><path d="M22-10l8-12" stroke="#3E7F38" stroke-width="3" stroke-linecap="round"/>${mata(22, -4)}`],
  ['Katak', 4, `<ellipse cx="-18" cy="18" rx="10" ry="6" fill="#2C7D36"/><ellipse cx="18" cy="18" rx="10" ry="6" fill="#2C7D36"/><ellipse cy="8" rx="22" ry="17" fill="#4BA84F"/><circle cx="-11" cy="-12" r="8" fill="#4BA84F"/><circle cx="11" cy="-12" r="8" fill="#4BA84F"/><circle cx="-11" cy="-13" r="5" fill="#fff"/><circle cx="11" cy="-13" r="5" fill="#fff"/>${mata(-11, -13)}${mata(11, -13)}<path d="M-10 6q10 7 20 0" stroke="#1D5A25" stroke-width="3" fill="none"/>`],
  ['Ular', 3, `<path d="M-24 20Q-4 28 4 12T-2-8Q8-24 20-14" stroke="#A9561E" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-18 20l5 2M0 16l5-3M-1 0l7-2" stroke="${KUNYIT}" stroke-width="4" stroke-linecap="round"/><circle cx="19" cy="-14" r="9" fill="#A9561E"/><path d="M27-12l9 3" stroke="#C93A26" stroke-width="2.500"/>${mata(21, -17)}`],
  ['Elang', 2, `<path d="M-4 2Q-32-26-34 8-20 2-4 16zM4 2Q32-26 34 8 20 2 4 16z" fill="#8A5A2B"/><ellipse cy="10" rx="11" ry="18" fill="#6B3E17"/><circle cy="-12" r="12" fill="#fff" stroke="#6B3E17" stroke-width="3"/><path d="M-3-8h7l-3 9z" fill="${KUNYIT}"/>${mata(-5, -15)}${mata(5, -15)}`],
];
export default {
  id: 'rantai', judul: 'Rantai makanan sawah', mapel: 'ipas', untuk: 'Kelas 5 sampai 7', ket: 'Hilangkan satu makhluk, lihat apa yang terjadi.', bantu: 'Ini sawah sederhana: tiap hewan hanya memakan yang di sebelah kirinya.',
  gambar: tajuk(`<rect width="320" height="180" fill="#DDF3DF"/><path d="M0 140Q160 122 320 140V180H0z" fill="#8FC36A"/>${H.map(([, , g], i) => `<g transform="translate(${36 + i * 62} ${100 - (i % 2) * 22}) scale(.95)">${g}</g>`).join('')}`),
  pasang(p) {
    let hilang = null;
    const banyak = () => H.map(([, b], i) => (hilang === null ? b : i === hilang || i > hilang ? 0 : (hilang - i) % 2 ? Math.min(9, b + 3) : Math.max(1, b - 3)));
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite" style="font-size:21px"></p><div class="setel saring" role="group" aria-label="Hilangkan">${H.map(([n], i) => `<button type="button" data-h="${i}">Tanpa ${n.toLowerCase()}</button>`).join('')}<button type="button" data-h="">Sawah lengkap</button></div>`;
    const gbr = () => {
      const L = banyak();
      $('[data-g1]', p).innerHTML = svg(620, 330, `<rect width="620" height="330" rx="18" fill="#E6F6E4"/><path d="M0 256H620V312Q620 330 602 330H18Q0 330 0 312z" fill="#8FC36A"/>${H.map(([n, b, g], i) => { const x = 66 + i * 122; return `${Array.from({ length: L[i] }, (_, k) => `<g transform="translate(${x + (k % 3 - 1) * 33} ${226 - Math.floor(k / 3) * 58}) scale(.62)">${g}</g>`).join('')}${L[i] ? '' : `<path d="M${x - 16} 206l32 32M${x + 16} 206l-32 32" stroke="#C93A26" stroke-width="7" stroke-linecap="round"/>`}${teks(x, i % 2 ? 318 : 288, n, { u: 19 })}${L[i] === b ? '' : `<path d="${L[i] > b ? `M${x - 12} 40l12-16 12 16z` : `M${x - 12} 24h24l-12 16z`}" fill="${L[i] > b ? '#1F7A43' : '#C93A26'}"/>`}${i < 4 ? `<path d="M${x + 50} 246h22m-7-7l7 7-7 7" stroke="${T}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}`; }).join('')}`, H.map(([n, b], i) => `${n} ${L[i] === 0 ? 'habis' : L[i] > b ? 'bertambah' : L[i] < b ? 'berkurang' : 'tetap'}`).join(', '));
      $('.bacaan', p).textContent = hilang === null ? 'Seimbang. Tanda panah berarti "dimakan oleh".' : hilang === 0 ? 'Tanpa padi, semua hewan kehabisan makanan.' : `${H[hilang][0]} hilang: ${H[hilang - 1][0].toLowerCase()} bertambah karena tidak dimangsa${hilang < 4 ? `, ${H[hilang + 1][0].toLowerCase()} kehabisan makanan` : ''}.`;
      p.querySelectorAll('[data-h]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.h === (hilang === null ? '' : String(hilang))));
    };
    p.addEventListener('click', (e) => { const b = e.target.closest('[data-h]'); if (!b) return; hilang = b.dataset.h === '' ? null : Number(b.dataset.h); gbr(); });
    gbr();
    return { tugas: [
      { teks: 'Hilangkan ular. Lihat apa yang terjadi pada katak.', cek: () => (hilang === 3 ? { kata: 'Katak bertambah, lalu belalang berkurang karena lebih banyak dimakan.' } : 'Pilih tanpa ular.') },
      { teks: 'Buat belalang bertambah banyak.', siap: () => { hilang = null; gbr(); }, cek: () => (banyak()[1] > H[1][1] ? { kata: 'Belalang bertambah saat pemangsanya berkurang.' } : 'Belum. Siapa yang memakan belalang?') },
      { teks: 'Buat semua hewan kehabisan makanan dengan menghilangkan satu makhluk.', cek: () => (hilang === 0 ? { kata: 'Padi adalah produsen, sumber makanan paling awal.' } : 'Masih ada hewan yang bertahan. Cari sumber makanan paling awal.') },
      { teks: 'Kembalikan sawahnya sampai seimbang.', cek: () => (hilang === null ? true : 'Masih ada yang hilang dari sawahnya.') },
      { teks: 'Di sawah ini, belalang adalah konsumen tingkat …', opsi: ['pertama', 'kedua', 'ketiga'], benar: 0, jelas: 'Belalang langsung memakan produsen, yaitu padi.' }] };
  },
};
