import { $, pec, sederhana } from '../alat.js';
import { svg, tajuk, hitungan, pasangHitungan, tulisHitungan, T, KUNYIT, MUDA } from './alat-lab.js';

const batang = (a, b, x, y, w, h, warna) => Array.from({ length: b }, (_, i) => `<rect x="${x + (i * w) / b}" y="${y}" width="${w / b}" height="${h}" fill="${i < a ? warna : '#fff'}" stroke="${T}" stroke-width="3"/>`).join('');
export default {
  id: 'pecahan', tiga: () => import('../tiga/hitung.js').then((m) => ({ pasang: m.pasang('pecahan') })), foto: 'gambar/lab/pecahan.webp', judul: 'Kue pecahan', mapel: 'mtk', untuk: 'Kelas 2 sampai 5', ket: 'Potong kuenya dan lihat arti setengah dan seperempat.', bantu: 'Penyebut mengatur banyak potongan. Pembilang mengatur potongan yang diwarnai.',
  gambar: tajuk(`<rect width="320" height="180" fill="#E6E9FA"/>${batang(1, 2, 30, 34, 260, 44, KUNYIT)}${batang(3, 6, 30, 100, 260, 44, MUDA)}<path d="M160 22V158" stroke="#C93A26" stroke-width="4" stroke-dasharray="8 7"/>`),
  pasang(p) {
    const N = { a: 1, b: 2, c: 1, d: 3 };
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel"><b>Batang atas</b>${hitungan('a', 'Pembilang', 1)}${hitungan('b', 'Penyebut', 2)}</div><div class="setel"><b>Batang bawah</b>${hitungan('c', 'Pembilang', 1)}${hitungan('d', 'Penyebut', 3)}</div>`;
    const gbr = () => { N.a = Math.min(N.a, N.b); N.c = Math.min(N.c, N.d); tulisHitungan(p, N); const x1 = 20 + (560 * N.a) / N.b, x2 = 20 + (560 * N.c) / N.d, t = N.a * N.d - N.c * N.b; $('[data-g1]', p).innerHTML = svg(600, 206, `<rect width="600" height="206" rx="18" fill="#F1FAF9"/>${batang(N.a, N.b, 20, 24, 560, 66, KUNYIT)}${batang(N.c, N.d, 20, 116, 560, 66, MUDA)}<path d="M${x1} 12V196" stroke="#C98D00" stroke-width="4" stroke-dasharray="7 7"/><path d="M${x2} 12V196" stroke="#0A7C8C" stroke-width="4" stroke-dasharray="7 7" stroke-dashoffset="7"/>`, `Batang atas ${N.a} per ${N.b}, batang bawah ${N.c} per ${N.d}`); $('.bacaan', p).innerHTML = `${pec(N.a, N.b)} ${t > 0 ? '&gt;' : t < 0 ? '&lt;' : '='} ${pec(N.c, N.d)}<small>${t ? `Yang ${t > 0 ? 'atas' : 'bawah'} lebih besar.` : 'Keduanya sama besar.'}</small>`; };
    pasangHitungan(p, N, { a: [1, 12], b: [2, 12], c: [1, 12], d: [2, 12] }, gbr); gbr();
    const sama = (a, b, c, d) => a * d === b * c;
    return { tugas: [
      { teks: `Buat ${pec(3, 4)} di batang atas.`, cek: () => (N.a === 3 && N.b === 4 ? true : 'Penyebutnya 4 potongan, yang diwarnai 3.') },
      { teks: `Buat ${pec(1, 2)} di atas. Di bawah, buat pecahan yang sama besar dengan penyebut lain.`, cek: () => (N.a !== 1 || N.b !== 2 ? 'Batang atas belum setengah.' : N.d === 2 ? 'Penyebut di bawah masih 2. Pakai penyebut lain.' : sama(1, 2, N.c, N.d) ? true : 'Ujung warnanya belum sejajar.') },
      { teks: `Buat dua pecahan yang sama besar dengan ${pec(2, 3)}, penyebutnya berbeda.`, cek: () => (!sama(N.a, N.b, 2, 3) ? 'Batang atas belum sebesar dua pertiga.' : !sama(N.c, N.d, 2, 3) ? 'Batang bawah belum sebesar dua pertiga.' : N.b === N.d ? 'Penyebutnya masih sama.' : true) },
      { teks: `Buat ${pec(1, 3)} dan ${pec(1, 8)}. Batang mana yang lebih besar?`, cek: () => { const s = [[N.a, N.b], [N.c, N.d]].map((x) => x.join()).sort().join(' '); return s === '1,3 1,8' ? { kata: 'Penyebut besar berarti potongannya kecil, jadi sepertiga lebih besar.' } : 'Isi kedua batang dengan pecahan itu.'; } },
      { teks: 'Buat pecahan yang lebih besar dari setengah, tetapi lebih kecil dari dua pertiga, di batang atas.', cek: () => { const v = N.a / N.b; return v > 0.5 && v < 2 / 3 ? { kata: `${sederhana(N.a, N.b).join(' per ')} ada di antara keduanya.` } : v <= 0.5 ? 'Masih setengah atau kurang.' : 'Sudah dua pertiga atau lebih. Coba penyebut yang lebih besar.'; } }] };
  },
};
