import { $ } from '../alat.js';
import { svg, tajuk, teks, BUIH, CABAI } from './alat-lab.js';
import { satuan, puluhan } from './blok.js';

const SOAL = [[43, 15], [52, 27], [72, 38], [60, 24], [81, 46]];
export default {
  id: 'pinjam', tiga: () => import('../tiga/hitung.js').then((m) => ({ pasang: m.pasang('pinjam') })), foto: 'gambar/lab/pinjam.webp', judul: 'Pinjam puluhan', mapel: 'mtk', untuk: 'Kelas 2 sampai 4', ket: 'Kurangi dengan balok. Pecah satu puluhan saat satuannya tidak cukup.', bantu: 'Ambil balok sebanyak bilangan pengurangnya. Kalau satuannya tidak cukup, pecah 1 puluhan dulu.',
  gambar: tajuk(`<rect width="320" height="180" fill="#FBE9DA"/>${puluhan(40, 34, 11)}${puluhan(62, 34, 11)}${puluhan(84, 34, 11)}<path d="M122 90h52M160 74l16 16-16 16" stroke="#C93A26" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${Array.from({ length: 10 }, (_, i) => satuan(204 + (i % 2) * 24, 32 + Math.floor(i / 2) * 24, 20)).join('')}`),
  pasang(p) {
    let k = 0, a, b, P, S, ap, as;
    const mulai = (i) => { k = i; [a, b] = SOAL[i]; P = Math.floor(a / 10); S = a % 10; ap = 0; as = 0; gbr(''); };
    p.innerHTML = `<p class="bacaan" data-s style="margin:0 0 10px"></p><div data-g1></div><p class="bacaan" data-i aria-live="polite" style="font-size:20px"></p><div class="setel"><button type="button" class="tb" data-a="s">Ambil 1 satuan</button><button type="button" class="tb" data-a="p">Ambil 1 puluhan</button><button type="button" class="tb kedua" data-a="pecah">Pecah 1 puluhan</button><button type="button" class="tb kedua" data-a="ulang">Ulang</button></div>`;
    const gbr = (kata) => {
      let isi = ''; for (let i = 0; i < P; i++) isi += puluhan(22 + i * 24, 40, 15); for (let i = 0; i < S; i++) isi += satuan(244 + (i % 5) * 28, 40 + Math.floor(i / 5) * 28, 23);
      for (let i = 0; i < ap; i++) isi += puluhan(420 + i * 14, 60, 9); for (let i = 0; i < as; i++) isi += satuan(480 + (i % 5) * 20, 60 + Math.floor(i / 5) * 20, 16);
      $('[data-g1]', p).innerHTML = svg(600, 210, `<rect width="600" height="210" rx="18" fill="${BUIH}"/><rect x="402" y="10" width="188" height="190" rx="14" fill="#FFE8E1"/>${teks(20, 28, 'Sisa', { a: 'start', u: 17 })}${teks(416, 34, 'Diambil', { a: 'start', u: 17, w: CABAI })}${isi}`, `Sisa ${P} puluhan ${S} satuan. Diambil ${ap} puluhan ${as} satuan.`);
      $('[data-s]', p).innerHTML = `${a} − ${b}<small>Ambil ${Math.floor(b / 10)} puluhan dan ${b % 10} satuan. Sudah diambil ${ap} puluhan dan ${as} satuan.</small>`; $('[data-i]', p).textContent = kata;
    };
    p.addEventListener('click', (e) => {
      const t = e.target.closest('[data-a]')?.dataset.a; if (!t) return;
      if (t === 'ulang') return mulai(k);
      if (t === 's') { if (as >= b % 10) return gbr('Satuannya sudah cukup diambil.'); if (!S) return gbr('Satuannya habis. Pecah 1 puluhan dulu.'); S--; as++; return gbr(''); }
      if (t === 'p') { if (ap >= Math.floor(b / 10)) return gbr('Puluhannya sudah cukup diambil.'); if (!P) return gbr('Puluhannya sudah habis.'); P--; ap++; return gbr(''); }
      if (!P) return gbr('Tidak ada puluhan yang bisa dipecah.'); if (S > 9) return gbr('Satuannya sudah lebih dari 9. Belum perlu memecah lagi.'); P--; S += 10; gbr('1 puluhan menjadi 10 satuan. Nilainya tetap sama.');
    });
    mulai(0);
    return { tugas: SOAL.map(([x, y], i) => ({ teks: `Hitung ${x} − ${y} dengan balok.`, siap: () => mulai(i), cek: () => (ap * 10 + as === b ? { kata: `${x} − ${y} = ${x - y}. Sisanya ${P} puluhan dan ${S} satuan.` } : `Yang diambil baru ${ap * 10 + as}. Harus ${b}.`) })) };
  },
};
