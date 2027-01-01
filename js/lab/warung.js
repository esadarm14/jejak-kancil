import { $, rp } from '../alat.js';
import { BENDA, kancil } from '../gambar.js';
import { bunyi } from '../suara.js';
import { svg, tajuk, teks, KUNYIT, CABAI } from './alat-lab.js';

const UANG = [500, 1000, 2000, 5000, 10000, 20000], WARNA = { 500: '#B9C4CB', 1000: '#9FB0B8', 2000: '#8E9BA3', 5000: '#C98B4B', 10000: '#C3AEE2', 20000: '#93CBA0' };
/** [barang yang dibeli, uang yang dibayarkan] */
const S = [[[['apel', 3000]], 5000], [[['timun', 4000], ['ikan', 5000]], 10000], [[['bola', 8500]], 10000], [[['balon', 2000], ['apel', 5000]], 20000], [[['ikan', 15000], ['timun', 8500]], 50000]];
const tenda = `<rect width="620" height="250" rx="18" fill="#DDF5F1"/><path d="M20 20H600V62H20z" fill="${CABAI}"/>${[0, 2, 4, 6].map((i) => `<path d="M${20 + i * 83} 20h83v42q-41 26-83 0z" fill="#fff"/><path d="M${103 + i * 83} 20h83v42q-41 26-83 0z" fill="${CABAI}"/>`).join('').replace(/<path d="M601[^>]*>/, '')}<path d="M34 62V250M586 62V250" stroke="#8A4B20" stroke-width="12"/><rect x="20" y="196" width="580" height="54" rx="8" fill="#A46A34"/><rect x="20" y="196" width="580" height="14" rx="6" fill="#C98B4B"/>`;
/** Uang mainan untuk lab ini, bukan gambar uang asli. */
const uang = (u, x, y, i) => (u === 500 ? `<g transform="translate(${x + 34} ${y + 19})"><circle r="19" fill="#7F9CA3"/><circle r="14.500" fill="none" stroke="#fff" stroke-width="1.500" stroke-dasharray="2 3"/>${teks(0, 6, 500, { u: 15 })}</g>` : `<g transform="translate(${x} ${y}) rotate(${((i * 5) % 9) - 4} 36 20)"><rect width="74" height="40" rx="4" fill="${WARNA[u]}" stroke="#fff" stroke-width="2.500"/><circle cx="17" cy="20" r="10" fill="#fff" opacity=".5"/><path d="M34 8h32M34 33h32" stroke="#fff" stroke-width="2" opacity=".7"/>${teks(48, 26, u >= 1000 ? `${u / 1000}rb` : u, { u: 16 })}</g>`);
export default {
  id: 'warung', tiga: () => import('../tiga/hitung.js').then((m) => ({ pasang: m.pasang('warung') })), foto: 'gambar/lab/warung.webp', judul: 'Warung Kancil', mapel: 'mtk', untuk: 'Kelas 2 sampai 5', ket: 'Jadi penjual. Hitung belanjaannya, lalu beri kembalian.', bantu: 'Jumlahkan harganya, kurangi dari uang pembeli, lalu ketuk uang untuk kembaliannya.',
  gambar: tajuk(`<g transform="scale(.516)">${tenda}</g><g transform="translate(150 72) scale(.6)">${BENDA.apel[1]}</g><g transform="translate(200 72) scale(.6)">${BENDA.timun[1]}</g><rect y="128" width="320" height="52" fill="#A46A34"/><rect x="96" y="138" width="76" height="32" rx="5" fill="#5E9E6E"/>${teks(134, 160, '20.000', { u: 17, w: '#fff' })}<circle cx="206" cy="154" r="15" fill="${KUNYIT}"/>${teks(206, 159, '500', { u: 13 })}`),
  pasang(p) {
    let k = 0, beri = [];
    const total = () => S[k][0].reduce((a, [, h]) => a + h, 0), jumlah = () => beri.reduce((a, b) => a + b, 0), kembali = () => S[k][1] - total();
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite" style="font-size:22px"></p><div class="laci" role="group" aria-label="Uang di laci">${UANG.map((u) => `<button type="button" data-u="${u}" style="--w:${WARNA[u]}"${u === 500 ? ' class="koin"' : ''}>${rp(u)}</button>`).join('')}</div><div class="setel"><button type="button" class="tb kedua kecil" data-a="mundur">Ambil lagi satu</button><button type="button" class="tb kedua kecil" data-a="ulang">Kosongkan</button></div>`;
    const gbr = () => {
      const [B, bayar] = S[k];
      $('[data-g1]', p).innerHTML = svg(620, 350, `<rect width="620" height="350" rx="18" fill="#E7C08B"/>${tenda}${kancil('halo').replace('<svg ', '<svg x="52" y="66" width="104" height="140" ')}<rect x="20" y="196" width="580" height="54" rx="8" fill="#A46A34"/><rect x="20" y="196" width="580" height="14" rx="6" fill="#C98B4B"/>${B.map(([n, h], i) => `<g transform="translate(${190 + i * 118} 104) scale(1.35)">${BENDA[n][1]}</g><rect x="${184 + i * 118}" y="204" width="100" height="34" rx="9" fill="#fff"/>${teks(234 + i * 118, 227, rp(h), { u: 19 })}`).join('')}<rect x="438" y="110" width="140" height="70" rx="10" fill="#3B4BA8"/><rect x="444" y="116" width="128" height="58" rx="6" fill="none" stroke="#fff" stroke-width="2.500"/>${teks(508, 153, rp(bayar), { u: 25, w: '#fff' })}${teks(508, 98, 'Dibayar', { u: 17 })}<path d="M96 262H524L548 342H72z" fill="#8A4B20"/><path d="M108 270H512L530 334H90z" fill="#A9561E"/>${beri.length ? '' : teks(310, 310, 'Taruh kembalian di sini', { u: 19, w: '#fff' })}${beri.map((u, i) => uang(u, 116 + (i % 5) * 80, 276 + Math.floor(i / 5) * 14, i)).join('')}`, `Dibeli: ${B.map(([n, h]) => `${BENDA[n][0]} ${rp(h)}`).join(', ')}. Uang pembeli ${rp(bayar)}.`);
      $('.bacaan', p).innerHTML = `Kembalian di tanganmu: ${rp(jumlah())}`;
    };
    const mulai = (i) => { k = i; beri = []; gbr(); };
    p.addEventListener('click', (e) => { const u = e.target.closest('[data-u]'), a = e.target.closest('[data-a]')?.dataset.a; if (u && beri.length < 15) { beri.push(Number(u.dataset.u)); bunyi[beri.at(-1) === 500 ? 'koin' : 'kertas'](); } else if (a === 'mundur') { beri.pop(); bunyi.kertas(); } else if (a === 'ulang') beri = []; else return; gbr(); });
    mulai(0);
    return { tugas: S.map(([B, bayar], i) => ({ teks: `Pembeli ke-${i + 1} membayar ${rp(bayar)}. Berapa kembaliannya?`, siap: () => mulai(i), cek: () => { const t = total(), j = jumlah(); return j === kembali() ? { kata: `${B.length > 1 ? `Belanjanya ${rp(t)}. ` : ''}${rp(bayar)} − ${rp(t)} = ${rp(bayar - t)}.` } : !j ? 'Ketuk uang di laci untuk memberi kembalian.' : j < kembali() ? 'Kembaliannya masih kurang.' : 'Kembaliannya terlalu banyak. Kamu bisa rugi.'; } })) };
  },
};
