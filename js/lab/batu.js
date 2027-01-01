import { $, $$, Acak } from '../alat.js';
import { bunyi } from '../suara.js';
import { kancil } from '../gambar.js';
import { tajuk, teks } from './alat-lab.js';
import { diamSaja } from '../gerak.js';

const BARIS = 4, KALI = [2, 3, 4, 6, 7];
const batu = (x, y, t, w = '#B9C4CB') => `<ellipse cx="${x}" cy="${y + 7}" rx="37" ry="21" fill="#04566A" opacity=".4"/><ellipse cx="${x}" cy="${y}" rx="36" ry="20" fill="${w}"/>${teks(x, y + 8, t, { u: 24 })}`;
export default {
  id: 'batu', tiga: () => import('../tiga/hitung.js').then((m) => ({ pasang: m.pasang('batu') })), foto: 'gambar/lab/batu.webp', bunyiSendiri: true, suasana: 'sungai', judul: 'Lompat batu', mapel: 'mtk', untuk: 'Kelas 2 sampai 5', ket: 'Bantu Kancil menyeberang lewat batu kelipatan.', bantu: 'Di setiap baris hanya satu batu yang kuat. Pilih yang merupakan kelipatan.',
  gambar: tajuk(`<rect width="320" height="180" fill="#1D94A0"/><path d="M0 0H320V26Q160 44 0 26z" fill="#2E9A57"/><path d="M0 180H320V160Q160 142 0 160z" fill="#2E9A57"/>${batu(70, 70, 14)}${batu(160, 62, 18, '#FFC62E')}${batu(250, 70, 20)}${batu(110, 118, 9, '#FFC62E')}${batu(210, 120, 10)}${kancil('sorak').replace('<svg ', '<svg x="124" y="-2" width="72" height="66" ')}`),
  pasang(p) {
    let n = 2, di = 0, R = [], jatuh = 0;
    const buat = () => { const A = new Acak(); di = 0; jatuh = 0; let kali = 0; R = Array.from({ length: BARIS }, () => { kali += A.int(1, 3); const benar = n * kali, l = new Set(); while (l.size < 3) { const x = benar + A.pilih([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]); if (x > 0 && x % n) l.add(x); } return { isi: A.kocok([benar, ...l]), pilih: null, tenggelam: [] }; }); };
    p.innerHTML = '<div class="sungai hidup"></div><p class="bacaan" role="status" style="font-size:21px"></p>';
    const gbr = (kata) => {
      $('.sungai', p).innerHTML = `<div class="tepi">${di === BARIS ? kancil('sorak') : ''}</div>${R.map((b, i) => [b, i]).reverse().map(([b, i]) => `<div class="deret-batu" role="group" aria-label="Baris ${i + 1}">${b.isi.map((x) => `<button type="button" data-b="${x}" class="${b.pilih === x ? 'kuat' : b.tenggelam.includes(x) ? 'tenggelam' : ''}" ${i === di && !b.tenggelam.includes(x) ? '' : 'disabled'}>${i === di - 1 && b.pilih === x ? kancil('halo') : ''}<span>${x}</span></button>`).join('')}</div>`).join('')}<div class="tepi">${di === 0 ? kancil('pikir') : ''}</div>`;
      $('.bacaan', p).textContent = kata || (di === BARIS ? `Sampai di seberang${jatuh ? `, dengan ${jatuh} kali tercebur` : ' tanpa tercebur'}!` : `Cari kelipatan ${n} di baris ${di + 1}.`);
    };
    p.addEventListener('click', (e) => { const t = e.target.closest('[data-b]'); if (!t || di >= BARIS) return; const x = Number(t.dataset.b), b = R[di]; if (x % n) { b.tenggelam.push(x); jatuh++; bunyi.cemplung(); gbr(`Byur! ${x} bukan kelipatan ${n}, karena ${x} : ${n} bersisa ${x % n}.`); } else { b.pilih = x; di++; bunyi.lompat(); gbr(); if (!diamSaja()) $('.sungai .kancil', p)?.classList.add('lompat'); } $$('.sungai button:not(:disabled)', p)[0]?.focus({ preventScroll: true }); });
    buat(); gbr();
    return { bebas: () => { buat(); gbr(); }, tugas: KALI.map((k) => ({ teks: `Seberangi sungai lewat kelipatan ${k}.`, siap: () => { n = k; buat(); gbr(); }, cek: () => (di === BARIS ? { kata: `${R.map((b) => b.pilih).join(', ')} semuanya habis dibagi ${k}.` } : `Kancil belum sampai. Tinggal ${BARIS - di} baris lagi.`) })) };
  },
};
