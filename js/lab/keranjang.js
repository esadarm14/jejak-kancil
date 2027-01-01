import { $ } from '../alat.js';
import { BENDA } from '../gambar.js';
import { svg, tajuk, BUIH } from './alat-lab.js';

const apel = (x, y, u, extra = '') => `<g transform="translate(${x} ${y}) scale(${u / 64})" ${extra}>${BENDA.apel[1]}</g>`;
const KERANJANG = '<path d="M30 60H290L268 168Q266 176 256 176H64Q54 176 52 168z" fill="#C98B4B"/><path d="M160 60H290L268 168Q266 176 256 176H160z" fill="#B27638"/><path d="M36 88H284M42 116H278M47 144H273" stroke="#8A5524" stroke-width="4"/><path d="M22 52H298V70H22z" fill="#8A4B20"/>';
/** Daun yang bertumpuk supaya pohonnya rimbun. Letaknya tetap, jadi tidak berkedip saat digambar ulang. */
const RIMBUN = Array.from({ length: 62 }, (_, i) => { const s = i * 2.399, q = Math.sqrt((i + 0.5) / 62), x = 310 + Math.cos(s) * q * 268, y = 86 + Math.sin(s) * q * 56; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${30 + (i * 7) % 12}" fill="${['#2E9A57', '#43AF69', '#1F7A43', '#4BA84F'][i % 4]}"/>`; }).join('');
export default {
  id: 'keranjang', tiga: () => import('../tiga/hitung.js').then((m) => ({ pasang: m.pasang('keranjang') })), foto: 'gambar/lab/keranjang.webp', judul: 'Keranjang apel', mapel: 'mtk', untuk: 'TK sampai kelas 1', ket: 'Petik apel dan hitung isinya sampai 20.', bantu: 'Ketuk apel di pohon untuk memetiknya. Ketuk apel di keranjang untuk mengembalikannya.',
  gambar: tajuk(`<rect width="320" height="180" fill="#BFEBE4"/><g transform="translate(0 6)">${KERANJANG}</g>${[60, 106, 152, 198].map((x) => apel(x, 14, 58)).join('')}`),
  pasang(p) {
    let ada = 0; const MAKS = 20;
    const gbr = () => {
      const pohon = Array.from({ length: MAKS }, (_, i) => [44 + (i % 10) * 54 + (i > 9 ? 22 : 0), i > 9 ? 88 : 30]);
      const isi = Array.from({ length: MAKS }, (_, i) => [62 + (i % 10) * 47 + (i % 10 > 4 ? 16 : 0), i > 9 ? 310 : 254]);
      $('[data-g1]', p).innerHTML = svg(620, 396, `<rect width="620" height="396" rx="18" fill="${BUIH}"/><path d="M284 226Q294 190 280 140H340Q326 190 340 226z" fill="#8A5A2B"/>${RIMBUN}
<path d="M40 232H580L556 372Q554 384 540 384H80Q66 384 64 372z" fill="#C98B4B"/><path d="M52 246H568L560 292H60zM61 302H559L551 348H69z" fill="#E7C08B"/><path d="M30 224H590V244H30z" fill="#8A4B20"/>
${pohon.map(([x, y], i) => (i < MAKS - ada ? apel(x, y, 46, `data-petik role="button" tabindex="${i === MAKS - ada - 1 ? 0 : -1}" aria-label="Petik satu apel" style="cursor:pointer"`) : '')).join('')}
${isi.map(([x, y], i) => (i < ada ? apel(x, y - 6, 42, `data-balik role="button" tabindex="${i === ada - 1 ? 0 : -1}" aria-label="Kembalikan satu apel" style="cursor:pointer"`) : `<circle cx="${x + 21}" cy="${y + 16}" r="7" fill="#C98B4B"/>`)).join('')}`, '', 'papan').replace('aria-hidden="true"', 'role="group" aria-label="Pohon apel dan keranjang"');
      $('.bacaan', p).innerHTML = `${ada}<small>${ada > 10 ? `Satu baris penuh berisi 10, lebihnya ${ada - 10}.` : ada === 10 ? 'Satu baris penuh: 10 apel.' : 'apel di keranjang'}</small>`;
    };
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel"><button type="button" class="tb kedua" data-m="-1">Kembalikan satu</button><button type="button" class="tb" data-m="1">Petik satu</button></div>`;
    const ubah = (d) => { ada = Math.max(0, Math.min(MAKS, ada + d)); gbr(); };
    p.addEventListener('click', (e) => { if (e.target.closest('[data-petik]')) ubah(1); else if (e.target.closest('[data-balik]')) ubah(-1); else { const b = e.target.closest('[data-m]'); if (b) ubah(Number(b.dataset.m)); } });
    p.addEventListener('keydown', (e) => { if (e.key !== 'Enter' && e.key !== ' ') return; const a = e.target.closest('[data-petik]'), b = e.target.closest('[data-balik]'); if (a || b) { e.preventDefault(); ubah(a ? 1 : -1); $(a ? '[data-petik][tabindex="0"]' : '[data-balik][tabindex="0"]', p)?.focus(); } });
    gbr();
    const cek = (n) => () => (ada === n ? true : ada < n ? 'Masih kurang. Hitung lagi satu per satu.' : 'Kelebihan. Kembalikan beberapa apel.');
    return { siap: () => { ada = 0; gbr(); }, tugas: [{ teks: 'Masukkan 4 apel ke keranjang.', cek: cek(4) }, { teks: 'Sekarang isi keranjang dengan 8 apel.', cek: cek(8) }, { teks: 'Isi keranjang sampai satu baris penuh.', cek: cek(10) }, { teks: 'Masukkan 13 apel. Lihat baris yang penuh.', cek: cek(13) }, { teks: 'Buat isinya 2 apel lebih sedikit dari 20.', cek: cek(18) }] };
  },
};
