import { $, Acak } from '../alat.js';
import { benda, BENDA } from '../gambar.js';
import { ucapkan, bisaBicara } from '../suara.js';
import { tajuk, teks } from './alat-lab.js';

const INGGRIS = { apel: 'apple', balon: 'balloon', bola: 'ball', daun: 'leaf', ikan: 'fish', jeruk: 'orange', kunci: 'key', lampu: 'lamp', matahari: 'sun', nanas: 'pineapple', payung: 'umbrella', rumah: 'house', sepatu: 'shoe', telur: 'egg', topi: 'hat', gelas: 'glass' };
const sebut = (k) => ucapkan(INGGRIS[k], { bahasa: 'en-US' });
export default {
  id: 'kata', tiga: () => import('../tiga/alam.js').then((m) => ({ pasang: m.pasang('kata') })), foto: 'gambar/lab/kata.webp', judul: 'Dengar dan tunjuk', mapel: 'bing', untuk: 'TK sampai kelas 6', ket: 'Dengarkan kata bahasa Inggris, lalu ketuk bendanya.', bantu: 'Ketuk gambar untuk mendengar namanya.',
  gambar: tajuk(`<rect width="320" height="180" fill="#F0E4F7"/><g transform="translate(26 62) scale(1.350)">${BENDA.payung[1]}</g><g transform="translate(212 70) scale(1.250)">${BENDA.topi[1]}</g><path d="M120 22h92q12 0 12 12v32q0 12-12 12h-34l-14 16-6-16h-38q-12 0-12-12V34q0-12 12-12z" fill="#6F3A8E"/>${teks(166, 59, 'hat', { u: 28, w: '#fff' })}`),
  pasang(p) {
    const r = new Acak(); let papan = [], pilih = null, cari = null;
    const gbr = () => { $('[data-g1]', p).innerHTML = papan.map((k) => `<button type="button" data-k="${k}" class="keping" aria-pressed="${k === pilih}" style="display:grid;justify-items:center;gap:4px;padding:14px 8px;${k === pilih ? 'background:var(--m-muda);box-shadow:inset 0 0 0 4px var(--m)' : ''}">${benda(k, 74)}<span lang="${cari ? 'id' : 'en'}">${cari ? '' : INGGRIS[k]}</span><span class="tersembunyi">${cari ? BENDA[k][0] : ''}</span></button>`).join(''); };
    p.innerHTML = '<div data-g1 style="display:grid;grid-template-columns:repeat(auto-fit,minmax(max(104px,22%),1fr));gap:12px"></div><p class="bacaan" aria-live="polite" style="font-size:21px"></p>';
    p.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; pilih = b.dataset.k; gbr(); $(`[data-k="${pilih}"]`, p).focus({ preventScroll: true }); if (!cari) { sebut(pilih); $('.bacaan', p).innerHTML = `<span lang="en">${INGGRIS[pilih]}</span><small>${BENDA[pilih][0]}</small>`; } });
    const acak = (wajib) => { papan = r.kocok([...(wajib ? [wajib] : []), ...r.kocok(Object.keys(INGGRIS).filter((k) => k !== wajib))].slice(0, 8)); pilih = null; };
    acak(); gbr();
    const target = r.kocok(Object.keys(INGGRIS)).slice(0, 5);
    return { bebas: () => { cari = null; acak(); gbr(); $('.bacaan', p).textContent = ''; }, tugas: target.map((k) => ({ teks: `Cari gambar: <span lang="en">${INGGRIS[k]}</span>`, siap: () => { cari = k; acak(k); gbr(); $('.bacaan', p).textContent = ''; }, dengar: bisaBicara() ? () => sebut(k) : null, cek: () => (!pilih ? 'Ketuk satu gambar dulu.' : pilih === k ? { kata: `<span lang="en">${INGGRIS[k]}</span> artinya ${BENDA[k][0]}.` } : `Yang kamu tunjuk ${BENDA[pilih][0]}, bahasa Inggrisnya "${INGGRIS[pilih]}".`) })) };
  },
};
