// Ringkasan bab: inti tiap topik, tabel kata atau kelompok, dan satu contoh soal yang dikerjakan.
import { $, $$, aman } from '../alat.js';
import { ikon } from '../gambar.js';
import { KELAS, namaMapel, cariBab } from '../kurikulum.js';
import { kartu } from '../kartu.js';
import { buatSoal } from '../soal/mesin.js';
import { ombak, remah, tenang } from '../ui.js';
import { bagianUcap } from '../soal-ui.js';
import { ucapkan, bisaBicara } from '../suara.js';
import { bacakan, hentikan } from '../suara-guru.js';
import { caraSuara, inggris, ucapanKartu } from '../soal/ucapan.js';
import { catatAngka, data, suaraNyala } from '../simpan.js';
import { hentiBab } from '../maju.js';
import { namaLab } from '../lab/semua.js';

const besar = (t) => t[0].toUpperCase() + t.slice(1);
const tabelKata = (S, dengar) => `<div class="kata-kata">${S.data.slice(0, S.kartu).map(([a, b, u]) => (S.inggris ? (dengar ? `<button type="button" class="pasang-kata" data-en="${aman(a)}"><b lang="en">${aman(a)}</b><span>${aman(b)}</span>${ikon('suara', 20)}</button>` : `<div class="pasang-kata"><b lang="en">${aman(a)}</b><span>${aman(b)}, dibaca "${aman(u)}"</span></div>`) : `<div class="pasang-kata"><b>${aman(S.balikTabel ? b : besar(a))}</b><span>${aman(b)}</span></div>`)).join('')}</div>`;
const tabelGrup = (G) => `<div class="grup-grup">${Object.entries(G).map(([nama, g]) => `<div><h3>${besar(nama)}</h3><p>${besar(g.ket)}.</p><ul>${g.isi.slice(0, 4).map(([x]) => `<li>${besar(x)}</li>`).join('')}</ul></div>`).join('')}</div>`;
/** Contoh yang sama setiap kali dibuka supaya bisa dirujuk bersama guru atau orang tua. */
function contoh(r, p) {
  const q = buatSoal(r, p, 4321);
  return `<div class="contoh-soal"><small class="redup">Contoh</small><div class="soalnya">${q.tanya}</div>${q.bahas ? `<div class="bahas">${q.bahas}</div>` : q.gambar ? `<div class="bahas">${q.gambar}</div>` : ''}<ol>${q.langkah.map((l) => `<li>${l}</li>`).join('')}</ol></div>`;
}
export function ringkasan(id) {
  const b = cariBab(id); if (!b) return null;
  const lihat = new Set(), K = [];
  for (const [r, p] of b.isi) { const k = kartu(r, p || {}); if (lihat.has(k.judul)) continue; lihat.add(k.judul); K.push([r, p || {}, k]); }
  const bersuara = caraSuara(b.kelas), dengar = bersuara || bisaBicara(), lanjut = hentiBab(b, namaLab)[1];
  const html = `<section class="panji" style="background:var(--m)">${remah([[namaMapel(b.mapel, b.kelas) + ' ' + KELAS[b.kelas].nama, `#mapel-${b.kelas}-${b.mapel}`], [b.judul, `#bab-${id}`], ['Ringkasan']])}<div><h1>Ringkasan ${b.judul}</h1><p>${K.length} topik. ${bersuara?.semua ? 'Kancil membacakannya untukmu.' : bersuara ? 'Ketuk pengeras suara untuk mendengarkan Kancil.' : 'Baca pelan-pelan, lalu tutup dan coba ingat lagi.'}</p></div></section>
<section class="pita" style="background:var(--m-muda)">${ombak('var(--m-muda)')}${K.map(([r, p, k], i) => { const luas = k.tabel || k.kelompok; return `<article class="kartu-ringkas"><div class="judulnya"><h2>${k.judul}</h2>${dengar ? `<button type="button" class="bulat" data-baca-kartu="${i}" aria-label="Dengarkan ringkasan ${aman(k.judul)}">${ikon('suara')}</button>` : ''}</div><div style="display:grid;gap:14px;align-content:start">${k.inti.length ? `<ul class="inti">${k.inti.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}${k.ingat ? `<p class="ingat"><b>Ingat:</b> ${k.ingat}</p>` : ''}</div>${contoh(r, p)}${k.tabel ? tabelKata(k.tabel, dengar) : ''}${k.kelompok ? tabelGrup(k.kelompok) : ''}</article>`.replace(luas && !k.inti.length ? /<div style="display:grid[^>]*><\/div>/ : /$^/, ''); }).join('')}
<div class="baris" style="margin-top:26px"><a class="tb" href="${lanjut.url}">Lanjut: ${lanjut.judul}</a><a class="tb kedua" href="#bab-${id}">Peta bab</a></div></section>`;
  return { judul: `Ringkasan ${b.judul}`, mapel: b.mapel, html, pasang(el) {
    if (!data().lab[`ringkas-${id}`]) catatAngka('lab', `ringkas-${id}`, 1);
    if (bersuara) {
      // Kancil membaca kartu demi kartu. Layarnya ikut bergeser sampai anak menggeser sendiri.
      const kartuEl = $$('.kartu-ringkas', el), B = K.map(([, , k], i) => ({ i, p: ucapanKartu(k, b.mapel === 'bing') })); let ikut = true; const lepas = () => { ikut = false; };
      const baca = (L) => bacakan(L, { saat: (k) => { const i = L[k]?.i ?? -1; kartuEl.forEach((x, j) => x.classList.toggle('disebut', j === i)); if (ikut && k > 0) kartuEl[i].scrollIntoView({ block: 'start', behavior: tenang() ? 'auto' : 'smooth' }); }, selesai: () => kartuEl.forEach((x) => x.classList.remove('disebut')) });
      for (const j of ['wheel', 'touchmove', 'keydown']) el.addEventListener(j, lepas, { passive: true });
      el.addEventListener('click', (e) => { const w = e.target.closest('[data-en]'), c = e.target.closest('[data-baca-kartu]'); if (w) bacakan([{ p: inggris(w.dataset.en) }]); else if (c) baca([B[c.dataset.bacaKartu]]); });
      if (bersuara.selalu || (bersuara.semua && suaraNyala())) baca(B); return hentikan;
    }
    $('.pita', el).addEventListener('click', (e) => { const w = e.target.closest('[data-en]'); if (w) return ucapkan(w.dataset.en, { bahasa: 'en-US' }); const c = e.target.closest('[data-baca-kartu]'); if (c) { const k = K[c.dataset.bacaKartu][2]; ucapkan([{ teks: k.judul + '.' }, ...k.inti.flatMap(bagianUcap), ...(k.ingat ? bagianUcap('Ingat: ' + k.ingat) : [])]); } });
  } };
}
