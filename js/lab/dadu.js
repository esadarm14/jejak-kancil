import { $ } from '../alat.js';
import { tenang } from '../ui.js';
import { bunyi } from '../suara.js';
import { svg, tajuk, teks, T, CABAI } from './alat-lab.js';

const TITIK = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] };
const dadu = (v, x, y, u) => `<g transform="translate(${x} ${y})"><rect width="${u}" height="${u}" rx="${u * 0.2}" fill="#fff" stroke="${T}" stroke-width="${u * 0.05}"/>${TITIK[v].map(([a, b]) => `<circle cx="${(a * u) / 4}" cy="${(b * u) / 4}" r="${u * 0.09}" fill="${v === 1 ? CABAI : T}"/>`).join('')}</g>`;
/** Putaran kubus supaya sisi bernilai v menghadap ke depan. */
const HADAP = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
const kubus = () => `<div class="dadu-3d" aria-hidden="true"><div class="kubus">${[1, 2, 3, 4, 5, 6].map((v) => `<div class="sisi s${v}">${TITIK[v].map(([a, b]) => `<i style="left:${a * 25}%;top:${b * 25}%"></i>`).join('')}</div>`).join('')}</div><span class="bayang"></span></div>`;
export default {
  id: 'dadu', tiga: () => import('../tiga/smp.js').then((m) => ({ pasang: m.pasang('dadu') })), foto: 'gambar/lab/dadu.webp', judul: 'Lempar dadu', mapel: 'mtk', untuk: 'Kelas 8', ket: 'Lempar ratusan kali dan bandingkan dengan peluangnya.', bantu: 'Garis putus-putus menunjukkan banyak kemunculan yang diperkirakan.',
  gambar: tajuk(`<rect width="320" height="180" fill="#E6E9FA"/><g transform="rotate(-10 110 96)">${dadu(5, 56, 42, 104)}</g><g transform="rotate(12 226 100)">${dadu(6, 182, 54, 88)}</g>`),
  pasang(p) {
    let f = [0, 0, 0, 0, 0, 0], akhir = 6;
    p.innerHTML = '<div class="meja-dadu"><div data-g1></div>' + kubus() + '</div><p class="bacaan" aria-live="polite"></p><div class="setel"><button type="button" class="tb" data-l="1">Lempar 1 kali</button><button type="button" class="tb kedua" data-l="10">10 kali</button><button type="button" class="tb kedua" data-l="100">100 kali</button><button type="button" class="tb kedua" data-l="0">Mulai lagi</button></div>';
    const N = () => f.reduce((a, b) => a + b, 0);
    const gbr = () => { const t = N(), maks = Math.max(6, ...f, t / 6) * 1.18, H = (v) => (v / maks) * 190; $('[data-g1]', p).innerHTML = svg(600, 292, `<rect width="600" height="292" rx="18" fill="#1B6B4A"/>${f.map((v, i) => `<rect x="${168 + i * 70}" y="${232 - H(v)}" width="50" height="${H(v)}" rx="4" fill="#FFC62E"/>${teks(193 + i * 70, 224 - H(v), v, { u: 18, w: '#fff' })}${dadu(i + 1, 178 + i * 70, 246, 30)}`).join('')}<path d="M158 232H584" stroke="#E7F6EC" stroke-width="4" stroke-linecap="round"/>${t ? `<path d="M158 ${232 - H(t / 6)}H584" stroke="#FFC62E" stroke-width="3.500" stroke-dasharray="10 8"/>` : ''}`, `Dadu menunjukkan ${akhir}. Banyak kemunculan: ${f.map((v, i) => `angka ${i + 1} ${v} kali`).join(', ')}`); $('.bacaan', p).innerHTML = `${t} lemparan<small>${t ? `Perkiraan tiap angka: ${String(Math.round((t / 6) * 10) / 10).replace('.', ',')} kali` : 'Belum ada lemparan.'}</small>`; };
    const K = $('.kubus', p); let rx = 0, ry = 0, habis = 0;
    const putar = (v, gulir) => { const [a, b] = HADAP[v], bulat = (x, y) => Math.round((x - y) / 360) * 360 + y; rx = bulat(rx, a) + (gulir ? 720 : 0); ry = bulat(ry, b) + (gulir ? 360 * (Math.random() < 0.5 ? 1 : 2) : 0); K.style.transform = `rotateX(${rx - 14}deg) rotateY(${ry + 18}deg)`; };
    const lempar = (k) => { clearTimeout(habis); const jadi = () => { for (let i = 0; i < k; i++) { akhir = 1 + Math.floor(Math.random() * 6); f[akhir - 1]++; } }; jadi(); bunyi.dadu(); putar(akhir, !tenang()); if (tenang()) return gbr(); const w = $('.dadu-3d', p); w.classList.remove('lempar'); void w.offsetWidth; w.classList.add('lempar'); habis = setTimeout(gbr, 640); };
    p.addEventListener('click', (e) => { const b = e.target.closest('[data-l]'); if (!b) return; const k = Number(b.dataset.l); if (!k) { clearTimeout(habis); f = [0, 0, 0, 0, 0, 0]; return gbr(); } lempar(k); });
    putar(6);
    gbr();
    return { bersih: () => clearTimeout(habis), tugas: [
      { teks: 'Lempar 10 kali. Apakah semua angka muncul sama banyak?', cek: () => (N() >= 10 ? { kata: 'Biasanya tidak. Lemparan yang sedikit masih sangat acak.' } : `Baru ${N()} lemparan.`) },
      { teks: 'Lempar sampai sedikitnya 300 kali, lalu lihat garis putus-putusnya.', cek: () => (N() >= 300 ? { kata: 'Makin banyak lemparan, tinggi batangnya makin mendekati garis.' } : `Baru ${N()} lemparan.`) },
      { teks: 'Berapa peluang muncul angka 5 dalam satu lemparan?', opsi: ['1 dari 6', '5 dari 6', '1 dari 5'], benar: 0, jelas: 'Ada 6 sisi yang mungkin, dan hanya satu yang bernilai 5.' },
      { teks: 'Mana yang lebih mungkin: angka genap atau angka 6?', opsi: ['Angka genap', 'Angka 6', 'Sama saja'], benar: 0, jelas: 'Genap ada tiga: 2, 4, dan 6. Peluangnya 3 dari 6.' },
      { teks: 'Kalau dilempar 600 kali, kira-kira berapa kali angka 3 muncul?', opsi: ['Kira-kira 100', 'Tepat 100', 'Kira-kira 300'], benar: 0, jelas: '600 × 1/6 = 100. Hasil sebenarnya bisa sedikit lebih atau kurang.' }] };
  },
};
