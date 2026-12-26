import { $, n as angka } from '../alat.js';
import { BENDA as GAMBAR } from '../gambar.js';
import { svg, tajuk, teks, T, BUIH } from './alat-lab.js';

const AIR = { tawar: ['Air tawar', 1, '#6FC7DB'], asin: ['Air garam pekat', 1.15, '#8FC9B8'] };
/** [nama, massa jenis dalam g/cm³ (dibulatkan), gambar berpusat di 0,0] */
const B = {
  gabus: ['Gabus', 0.2, '<rect x="-26" y="-20" width="52" height="40" rx="7" fill="#D9A772"/><path d="M-14-8h.1M4-12h.1M14 4h.1M-6 8h.1" stroke="#9C6A38" stroke-width="6" stroke-linecap="round"/>'],
  kayu: ['Balok kayu', 0.6, '<rect x="-36" y="-19" width="72" height="38" rx="5" fill="#B27638"/><path d="M-28-8H20M-20 4H28M-28 13H8" stroke="#8A5524" stroke-width="3.500" stroke-linecap="round"/>'],
  apel: ['Apel', 0.8, `<g transform="translate(-32 -32)">${GAMBAR.apel[1]}</g>`],
  telur: ['Telur', 1.1, '<path d="M0-30Q22-8 22 9A22 21 0 0 1-22 9Q-22-8 0-30z" fill="#FBE3C6"/><ellipse cx="-8" cy="-2" rx="5" ry="9" fill="#fff" opacity=".7"/>'],
  kelereng: ['Kelereng', 2.5, '<circle r="21" fill="#3B4BA8"/><path d="M-12 12Q-4-14 14-10" stroke="#FFC62E" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-8" cy="-9" r="4.500" fill="#fff"/>'],
  paku: ['Paku besi', 7.9, '<path d="M-34-11h8v22h-8z" fill="#5C6B78"/><path d="M-26-5H26L38 0 26 5H-26z" fill="#7F8F9C"/>'],
};
const bak = (w) => `<path d="M90 60V286Q90 306 110 306H510Q530 306 530 286V60" fill="#fff" stroke="${T}" stroke-width="8" stroke-linejoin="round"/><path d="M95 122Q150 112 205 122T315 122 425 122 525 122V286Q525 301 510 301H110Q95 301 95 286z" fill="${w}"/>`;
export default {
  id: 'apung', judul: 'Terapung atau tenggelam', mapel: 'ipas', untuk: 'Kelas 3 sampai 7', ket: 'Tebak dulu, lalu jatuhkan bendanya ke air.', bantu: 'Bandingkan massa jenis bendanya dengan massa jenis air. Airnya bisa diganti.',
  gambar: tajuk(`<rect width="320" height="180" fill="${BUIH}"/><g transform="translate(-2 -14) scale(.52 .6)">${bak('#6FC7DB')}<g transform="translate(220 116) scale(1.5)">${B.apel[2]}</g><g transform="translate(400 262) scale(1.500)">${B.kelereng[2]}</g></g>`),
  pasang(p) {
    const N = { benda: 'apel', air: 'tawar', jatuh: false };
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite" style="font-size:22px"></p><div class="setel saring" role="group" aria-label="Benda">${Object.entries(B).map(([k, [t]]) => `<button type="button" data-benda="${k}">${t}</button>`).join('')}</div><div class="setel"><button type="button" class="tb" data-a="jatuh"></button><button type="button" class="tb kedua kecil" data-a="air"></button></div>`;
    const apung = () => B[N.benda][1] < AIR[N.air][1];
    const gbr = () => {
      const [nama, mj, g] = B[N.benda], [air, ma, w] = AIR[N.air], y = !N.jatuh ? 38 : apung() ? 122 + (mj / ma - 0.5) * 40 : 272;
      $('[data-g1]', p).innerHTML = svg(620, 320, `<rect width="620" height="320" rx="18" fill="${BUIH}"/>${bak(w)}<g style="transform:translate(310px,${y}px)" class="${N.jatuh ? 'cemplung' : ''}">${g}</g>${teks(310, 214, `${air}: ${angka(ma)} g/cm³`, { u: 19 })}`, `${nama} ${N.jatuh ? (apung() ? 'terapung' : 'tenggelam') : 'di atas'} ${air.toLowerCase()}`);
      $('.bacaan', p).textContent = N.jatuh ? `${nama} ${apung() ? 'terapung' : 'tenggelam'}. Massa jenisnya ${angka(mj)}, ${apung() ? 'lebih kecil' : 'lebih besar'} dari ${angka(ma)}.` : `${nama}, massa jenisnya sekitar ${angka(mj)} g/cm³. Terapung atau tenggelam?`;
      $('[data-a=jatuh]', p).textContent = N.jatuh ? 'Angkat lagi' : 'Jatuhkan'; $('[data-a=air]', p).textContent = N.air === 'tawar' ? 'Tambah garam' : 'Ganti air tawar'; p.querySelectorAll('[data-benda]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.benda === N.benda));
    };
    p.addEventListener('click', (e) => { const b = e.target.closest('[data-benda]'), a = e.target.closest('[data-a]')?.dataset.a; if (b) { N.benda = b.dataset.benda; N.jatuh = false; } else if (a === 'jatuh') N.jatuh = !N.jatuh; else if (a === 'air') N.air = N.air === 'tawar' ? 'asin' : 'tawar'; else return; gbr(); });
    gbr(); const belum = 'Jatuhkan dulu bendanya.';
    return { tugas: [
      { teks: 'Jatuhkan satu benda yang terapung.', cek: () => (!N.jatuh ? belum : apung() ? true : 'Yang ini tenggelam. Cari yang massa jenisnya lebih kecil dari air.') },
      { teks: 'Sekarang jatuhkan satu benda yang tenggelam.', cek: () => (!N.jatuh ? belum : !apung() ? true : 'Yang ini terapung. Cari yang massa jenisnya lebih besar dari air.') },
      { teks: 'Telur tenggelam di air tawar. Buat telurnya terapung.', siap: () => { N.air = 'tawar'; N.jatuh = false; gbr(); }, cek: () => (N.benda !== 'telur' ? 'Pilih telurnya dulu.' : !N.jatuh ? belum : apung() ? { kata: 'Air garam pekat punya massa jenis lebih besar daripada telur.' } : 'Masih tenggelam. Coba ubah airnya.') },
      { teks: 'Jatuhkan paku besi ke air garam. Bagaimana hasilnya?', cek: () => (N.benda !== 'paku' ? 'Pilih paku besi.' : N.air !== 'asin' ? 'Airnya masih tawar.' : !N.jatuh ? belum : { kata: 'Paku tetap tenggelam, karena besi jauh lebih rapat daripada air garam.' }) },
      { teks: 'Benda terapung kalau massa jenisnya …', opsi: ['lebih kecil dari zat cairnya', 'lebih besar dari zat cairnya', 'sama untuk semua benda'], benar: 0, jelas: 'Itu sebabnya balok kayu terapung, sedangkan kelereng kecil tenggelam.' }] };
  },
};
