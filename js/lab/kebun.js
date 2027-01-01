import { $ } from '../alat.js';
import { svg, tajuk, hitungan, pasangHitungan } from './alat-lab.js';

const bibit = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="13" rx="13" ry="5" fill="#6B3E17"/><path d="M0 12V-4" stroke="#1F7A43" stroke-width="3.500" stroke-linecap="round"/><path d="M0 0Q-14-2-14-14-2-14 0 0z" fill="#2E9A57"/><path d="M0-3Q14-5 14-18 1-17 0-3z" fill="#7CC96B"/></g>`;
const kebun = (b, k, x, y, w, h) => { const s = Math.min(w / k, h / b), W = s * k, H = s * b, ox = x + (w - W) / 2, oy = y + (h - H) / 2; return `<rect x="${ox}" y="${oy}" width="${W}" height="${H}" rx="12" fill="#A46A34"/>${Array.from({ length: b }, (_, i) => `<rect x="${ox + 5}" y="${oy + i * s + s * 0.62}" width="${W - 10}" height="${s * 0.26}" rx="${s * 0.13}" fill="#8A5524"/>`).join('')}${Array.from({ length: b * k }, (_, i) => bibit(ox + (i % k) * s + s / 2, oy + Math.floor(i / k) * s + s * 0.52, s / 46)).join('')}`; };
export default {
  id: 'kebun', tiga: () => import('../tiga/hitung.js').then((m) => ({ pasang: m.pasang('kebun') })), foto: 'gambar/lab/kebun.webp', judul: 'Kebun perkalian', mapel: 'mtk', untuk: 'Kelas 2 sampai 4', ket: 'Tanam berbaris-baris dan lihat arti perkalian.', bantu: 'Ubah banyaknya baris dan isi tiap baris.',
  gambar: tajuk(`<rect width="320" height="180" fill="#DDF3DF"/>${kebun(3, 6, 20, 14, 280, 152)}`),
  pasang(p) {
    const N = { b: 2, k: 3 };
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel">${hitungan('b', 'Baris', 2)}${hitungan('k', 'Isi tiap baris', 3)}<button type="button" class="tb kedua kecil" data-putar>Putar kebunnya</button></div>`;
    const gbr = () => { $('[data-g1]', p).innerHTML = svg(600, 330, `<rect width="600" height="330" rx="18" fill="#DDF3DF"/>${kebun(N.b, N.k, 20, 16, 560, 298)}`, `${N.b} baris, tiap baris ${N.k} bibit`); $('.bacaan', p).innerHTML = `${N.b} × ${N.k} = ${N.b * N.k}<small>${Array(N.b).fill(N.k).join(' + ')}${N.b > 1 ? ` = ${N.b * N.k}` : ''}</small>`; p.querySelectorAll('[data-o]').forEach((o) => { o.textContent = N[o.dataset.o]; }); };
    pasangHitungan(p, N, { b: [1, 10], k: [1, 10] }, gbr); $('[data-putar]', p).addEventListener('click', () => { [N.b, N.k] = [N.k, N.b]; gbr(); }); gbr();
    let awal = '';
    return { tugas: [
      { teks: 'Tanam 3 baris, tiap baris 5 bibit.', cek: () => (N.b === 3 && N.k === 5 ? true : N.b === 5 && N.k === 3 ? 'Hasilnya sama 15, tetapi barisnya harus 3. Coba putar kebunnya.' : 'Periksa banyak barisnya, lalu isi tiap barisnya.') },
      { teks: 'Buat kebun berisi 24 bibit.', cek: () => { if (N.b * N.k !== 24) return `Sekarang ada ${N.b * N.k} bibit.`; awal = [N.b, N.k].sort().join(); return true; } },
      { teks: 'Buat 24 bibit lagi, tetapi dengan susunan yang berbeda.', cek: () => (N.b * N.k !== 24 ? `Sekarang ada ${N.b * N.k} bibit.` : [N.b, N.k].sort().join() === awal ? 'Susunannya masih sama atau hanya diputar. Cari pasangan perkalian lain.' : true) },
      { teks: 'Buat 36 bibit. Banyak baris harus sama dengan isi tiap baris.', cek: () => (N.b * N.k !== 36 ? `Sekarang ada ${N.b * N.k} bibit.` : N.b === N.k ? true : 'Sudah 36, tetapi baris dan isinya belum sama.') },
      { teks: 'Buat kebun yang kalau ditambah satu baris menjadi 45 bibit.', cek: () => ((N.b + 1) * N.k === 45 ? { kata: `${N.b} × ${N.k} = ${N.b * N.k}. Tambah ${N.k} lagi menjadi 45.` } : `Kalau ditambah satu baris, isinya menjadi ${(N.b + 1) * N.k}.`) }] };
  },
};
