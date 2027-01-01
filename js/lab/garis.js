import { $ } from '../alat.js';
import { svg, tajuk, teks, sempit, T, LAUT, KUNYIT, CABAI, DAUN } from './alat-lab.js';

let R = 12; const X = (v) => 300 + v * (270 / R), t = (v) => String(v).replace('-', '−');
const kuku = 'M14.5 3C8 6 4.500 14 6 22.500 7 28 13 29 14.300 24.500 15.500 19 15.500 9 14.500 3zM17.500 3C24 6 27.500 14 26 22.500 25 28 19 29 17.700 24.500 16.500 19 16.500 9 17.500 3z';
export default {
  id: 'garis', tiga: () => import('../tiga/hitung.js').then((m) => ({ pasang: m.pasang('garis') })), foto: 'gambar/lab/garis.webp', judul: 'Garis bilangan', mapel: 'mtk', untuk: 'Kelas 5 sampai 7', ket: 'Lompat maju dan mundur melewati nol.', bantu: 'Tambah berarti maju ke kanan, kurang berarti mundur ke kiri. Ketuk angka tempat kamu berhenti.',
  gambar: tajuk(`<rect width="320" height="180" fill="#E6E9FA"/><path d="M14 120H306" stroke="${T}" stroke-width="6" stroke-linecap="round"/>${[-3, -2, -1, 0, 1, 2, 3].map((v, i) => `<path d="M${40 + i * 40} 108v24" stroke="${T}" stroke-width="5" stroke-linecap="round"/>${teks(40 + i * 40, 160, t(v), { u: 21, w: v < 0 ? CABAI : v ? DAUN : T })}`).join('')}<path d="M240 100Q220 40 200 100M200 100Q180 40 160 100M160 100Q140 40 120 100M120 100Q100 40 80 100" stroke="${LAUT}" stroke-width="6" fill="none" stroke-linecap="round"/>`),
  pasang(p) {
    let a = 3, d = 5, mulai = 3, kini = 3; const S = [[2, 6], [3, -7], [-4, 9], [-2, -6], [5, -11]];
    p.innerHTML = '<p class="bacaan" data-s style="margin:0 0 8px"></p><div data-g1></div><p class="bacaan" data-i aria-live="polite" style="font-size:21px"></p><div class="setel"><button type="button" class="tb kedua" data-l="-1">Mundur 1</button><button type="button" class="tb kedua" data-l="1">Maju 1</button><button type="button" class="tb kedua" data-ulang>Kembali ke awal</button></div>';
    const gbr = () => {
      R = sempit(p) ? 8 : 12; kini = Math.max(-R, Math.min(R, kini));
      let lompat = ''; const arah = Math.sign(kini - mulai); for (let v = mulai; v !== kini; v += arah) lompat += `<path d="M${X(v)} 112Q${(X(v) + X(v + arah)) / 2} 72 ${X(v + arah)} 112" stroke="${arah > 0 ? DAUN : CABAI}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      $('[data-g1]', p).innerHTML = svg(600, 190, `<rect width="600" height="190" rx="18" fill="#F1FAF9"/><path d="M14 124H586" stroke="${T}" stroke-width="4" stroke-linecap="round"/>${Array.from({ length: 2 * R + 1 }, (_, i) => i - R).map((v) => `<g data-v="${v}" style="cursor:pointer"><rect x="${X(v) - 11}" y="96" width="22" height="70" fill="transparent"/><path d="M${X(v)} ${v % 5 ? 117 : 112}V${v % 5 ? 131 : 136}" stroke="${T}" stroke-width="3" stroke-linecap="round"/>${teks(X(v), 156, t(v), { u: v % 5 && v && R > 8 ? 13 : 17, w: v < 0 ? CABAI : v ? DAUN : T })}</g>`).join('')}${lompat}<circle cx="${X(mulai)}" cy="124" r="8" fill="#fff" stroke="${T}" stroke-width="4"/><g transform="translate(${X(kini)} 40)"><path d="M0 72L-9 54H9z" fill="${KUNYIT}"/><circle r="24" cy="34" fill="${KUNYIT}"/><path transform="translate(-14 20) scale(.88)" d="${kuku}" fill="${T}"/></g>`, `Garis bilangan dari minus ${R} sampai ${R}. Mulai di ${t(mulai)}, sekarang di ${t(kini)}.`);
      const g = kini - mulai; $('[data-i]', p).textContent = g ? `Sudah ${g > 0 ? 'maju' : 'mundur'} ${Math.abs(g)}. ${t(mulai)} ${g > 0 ? '+' : '−'} ${Math.abs(g)} = ${t(kini)}` : `Mulai dari ${t(mulai)}.`;
    };
    const soal = () => { $('[data-s]', p).textContent = `${t(a)} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ?`; };
    const ke = (v) => { kini = Math.max(-R, Math.min(R, v)); gbr(); };
    p.addEventListener('click', (e) => { const l = e.target.closest('[data-l]'), v = e.target.closest('[data-v]'); if (l) ke(kini + Number(l.dataset.l)); else if (v) ke(Number(v.dataset.v)); else if (e.target.closest('[data-ulang]')) ke(mulai); });
    const siap = (i) => { [a, d] = S[i]; mulai = kini = a; soal(); gbr(); }; siap(0);
    return { gambar: gbr, tugas: S.map(([x, y], i) => ({ teks: `Hitung ${t(x)} ${y > 0 ? '+' : '−'} ${Math.abs(y)} dengan melompat.`, siap: () => siap(i), cek: () => (kini === x + y ? { kata: `${t(x)} ${y > 0 ? '+' : '−'} ${Math.abs(y)} = ${t(x + y)}.` } : kini === x - y ? `Arahnya terbalik. Tanda ${y > 0 ? '+ berarti maju ke kanan' : '− berarti mundur ke kiri'}.` : `Lompatannya baru ${Math.abs(kini - x)}. Harus ${Math.abs(y)}.`) })) };
  },
};
