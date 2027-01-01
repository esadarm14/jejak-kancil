import { $, n } from '../alat.js';
import { svg, tajuk, hitungan, pasangHitungan, tulisHitungan, BUIH } from './alat-lab.js';

const W = { r: ['#3B4BA8', '#2B387F'], p: ['#0A7C8C', '#07596B'], s: ['#FFC62E', '#C98D00'] };
/** Balok satuan, batang puluhan, dan lempeng ratusan; s = ukuran satu kubus. */
export const satuan = (x, y, s, ket = '') => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="2" fill="${W.s[0]}" stroke="${W.s[1]}" stroke-width="1.5" ${ket}/>`;
export const puluhan = (x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s * 10}" rx="2" fill="${W.p[0]}" stroke="${W.p[1]}" stroke-width="1.5"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${x} ${y + (i + 1) * s}h${s}" stroke="${W.p[1]}" stroke-width="1.2"/>`).join('')}`;
export const ratusan = (x, y, s) => `<rect x="${x}" y="${y}" width="${s * 10}" height="${s * 10}" rx="2" fill="${W.r[0]}" stroke="${W.r[1]}" stroke-width="1.5"/><path d="${Array.from({ length: 9 }, (_, i) => `M${x} ${y + (i + 1) * s}h${s * 10}M${x + (i + 1) * s} ${y}v${s * 10}`).join('')}" stroke="${W.r[1]}" stroke-width="1"/>`;

export default {
  id: 'blok', tiga: () => import('../tiga/hitung.js').then((m) => ({ pasang: m.pasang('blok') })), foto: 'gambar/lab/blok.webp', judul: 'Balok nilai tempat', mapel: 'mtk', untuk: 'Kelas 1 sampai 4', ket: 'Susun ratusan, puluhan, dan satuan. Tukar sepuluh menjadi satu.', bantu: 'Tambah atau kurangi balok. Kalau satuannya sudah 10, tukar menjadi 1 puluhan.',
  gambar: tajuk(`<rect width="320" height="180" fill="#E6E9FA"/>${ratusan(26, 35, 11)}${puluhan(162, 35, 11)}${puluhan(184, 35, 11)}${puluhan(206, 35, 11)}${[0, 1, 2, 3, 4].map((i) => `<g class="l-susun" style="--d:${i * 0.35}s">${satuan(246 + (i % 2) * 22, 123 - Math.floor(i / 2) * 22, 18)}</g>`).join('')}`),
  pasang(p) {
    const N = { r: 0, p: 2, s: 5 };
    p.innerHTML = `<div data-g1></div><p class="bacaan" aria-live="polite"></p><div class="setel">${hitungan('r', 'Ratusan', 0)}${hitungan('p', 'Puluhan', 2)}${hitungan('s', 'Satuan', 5)}</div><div class="setel"><button type="button" class="tb kedua kecil" data-t="sp">Tukar 10 satuan jadi 1 puluhan</button><button type="button" class="tb kedua kecil" data-t="ps">Pecah 1 puluhan jadi 10 satuan</button><button type="button" class="tb kedua kecil" data-t="pr">Tukar 10 puluhan jadi 1 ratusan</button><button type="button" class="tb kedua kecil" data-t="rp">Pecah 1 ratusan jadi 10 puluhan</button></div>`;
    const nilai = () => N.r * 100 + N.p * 10 + N.s;
    const gbr = () => {
      const s = 11; let isi = '';
      for (let i = 0; i < N.r; i++) isi += ratusan(14 + (i % 3) * 62 + (i % 3) * 14, 16 + Math.floor(i / 3) * 66, 6);
      for (let i = 0; i < N.p; i++) isi += puluhan(262 + (i % 9) * 18, 16 + Math.floor(i / 9) * 122, s);
      for (let i = 0; i < N.s; i++) isi += satuan(448 + (i % 5) * 26, 16 + Math.floor(i / 5) * 26, 20);
      $('[data-g1]', p).innerHTML = svg(600, 262, `<rect width="600" height="262" rx="18" fill="${BUIH}"/><path d="M248 14V248M434 14V248" stroke="#BFD9DC" stroke-width="3" stroke-dasharray="4 8" stroke-linecap="round"/>${isi}`, `${N.r} ratusan, ${N.p} puluhan, ${N.s} satuan`);
      $('.bacaan', p).innerHTML = `${n(nilai())}<small>${N.r} ratusan + ${N.p} puluhan + ${N.s} satuan</small>`; tulisHitungan(p, N);
      const bisa = { sp: N.s >= 10 && N.p < 18, ps: N.p >= 1 && N.s <= 10, pr: N.p >= 10 && N.r < 9, rp: N.r >= 1 && N.p <= 8 }; Object.entries(bisa).forEach(([k, v]) => { $(`[data-t=${k}]`, p).disabled = !v; });
    };
    pasangHitungan(p, N, { r: [0, 9], p: [0, 18], s: [0, 20] }, gbr);
    p.addEventListener('click', (e) => { const t = e.target.closest('[data-t]')?.dataset.t; if (!t) return; const u = { sp: ['s', -10, 'p', 1], ps: ['p', -1, 's', 10], pr: ['p', -10, 'r', 1], rp: ['r', -1, 'p', 10] }[t]; N[u[0]] += u[1]; N[u[2]] += u[3]; gbr(); });
    gbr();
    const sama = (v) => (nilai() === v ? true : `Sekarang nilainya ${n(nilai())}. ${nilai() < v ? 'Masih kurang.' : 'Terlalu banyak.'}`);
    return { tugas: [
      { teks: 'Buat bilangan 34.', cek: () => sama(34) },
      { teks: 'Buat bilangan 208.', cek: () => sama(208) },
      { teks: 'Buat 41 dengan tepat 11 satuan.', cek: () => (sama(41) !== true ? sama(41) : N.s === 11 ? true : 'Nilainya sudah 41. Pecah 1 puluhan supaya satuannya menjadi 11.') },
      { teks: 'Buat 60 hanya dengan puluhan dan satuan, satuannya harus 10.', cek: () => (sama(60) !== true ? sama(60) : N.s === 10 && N.r === 0 ? true : 'Nilainya sudah 60, tetapi satuannya belum 10.') },
      { teks: 'Buat 130 tanpa memakai ratusan.', cek: () => (sama(130) !== true ? sama(130) : N.r === 0 ? true : 'Nilainya sudah 130. Pecah ratusannya menjadi puluhan.') }] };
  },
};
