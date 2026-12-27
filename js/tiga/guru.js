// Kancil sebagai guru: menerangkan satu langkah, mengajak mencoba, lalu bertanya. Materinya di js/lab/pelajaran.js.
import { $, $$, teksBaca } from '../alat.js';
import { ikon } from '../gambar.js';
import { JENIS } from '../lab/pelajaran.js';
import { bisaBicara, bunyi, diam, ucapkan } from '../suara.js';
import { suaraNyala } from '../simpan.js';

let bacakan = true; const sudahSentuh = () => navigator.userActivation?.hasBeenActive ?? true;
export const baca = (t) => { if (bacakan && suaraNyala() && sudahSentuh()) ucapkan(teksBaca(t)); };
const acakTetap = (n) => Array.from({ length: n }, (_, i) => i).sort((a, b) => ((a * 5 + 3) % 7) - ((b * 5 + 3) % 7));
export const ketKosong = (nama, teks) => `<p class="ket-guru"><b>${nama}</b></p><p class="tugas" tabindex="-1">${teks}</p>`;

/** K: { langkah(s, aktif), jalan(s), selesai() }. Mengembalikan { hitung(), maju(), tutup() }. */
export function guru(el, nama, L, K) {
  let i = 0, n = 0, hidup = true; const beres = L.map((s) => !(s.aksi || s.opsi || s.urut || s.tunggu));
  const maju = () => { if (!hidup) return; diam(); if (i >= L.length - 1) { hidup = false; return K.selesai(); } i++; tulis(true); };
  const umpan = (t, betul = true) => { const u = $('.umpan', el); u.textContent = t; u.classList.toggle('belum', !betul); };
  const tuntas = (t) => { beres[i] = true; bunyi.benar(); K.langkah(L[i], false); tulis(false, t); baca(t); };
  function tulis(baru, hasil) {
    const s = L[i], ok = beres[i], jawab = ok ? hasil ?? s.hasil ?? s.jelas ?? '' : ''; n = baru ? 0 : n;
    const isi = s.aksi && !ok ? `<p class="aksi coba"><button type="button" class="tb" data-aksi>${s.aksi}</button><span class="hitung3" data-n>0 dari ${s.perlu}</span></p>` : s.opsi && !ok ? `<div class="pilihan3">${s.opsi.map((o, k) => [o, k]).sort((a, b) => ((a[1] * 7 + i * 3) % 5) - ((b[1] * 7 + i * 3) % 5)).map(([o, k]) => `<button type="button" class="tb kedua kecil" data-o="${k}">${o}</button>`).join('')}</div>` : s.urut && !ok ? `<div class="pilihan3 urut3">${acakTetap(s.urut.length).map((k) => `<button type="button" class="tb kedua kecil" data-u="${k}">${s.urut[k]}</button>`).join('')}</div>` : '';
    el.innerHTML = `<p class="ket-guru"><b>${nama}</b>${s.jenis ? `<span class="jenis3 ${s.jenis}">${JENIS[s.jenis]}</span>` : ''}<span class="langkah-ke">${i + 1} dari ${L.length}</span>${bisaBicara() ? `<button type="button" data-bacakan aria-label="Suara guru" aria-pressed="${bacakan}">${ikon(bacakan ? 'suara' : 'senyap', 20)}</button>` : ''}</p><p class="tugas${jawab ? ' lewat' : ''}" tabindex="-1">${s.teks}</p>${isi}<p class="umpan" role="status">${jawab}</p>${ok ? `<p class="aksi">${i > 0 && !L[i - 1].luar ? '<button type="button" class="tb garis kecil" data-mundur>Ulangi</button>' : ''}<button type="button" class="tb" data-maju>${s.lanjut || 'Lanjut'}</button></p>` : ''}`;
    if (baru) { K.langkah(s, !ok); baca(s.teks); $('.tugas', el).focus({ preventScroll: true }); } else if (ok) $('[data-maju]', el)?.focus({ preventScroll: true });
  }
  const klik = (e) => {
    const b = e.target.closest('button'), s = L[i]; if (!b || !hidup) return; const d = b.dataset;
    if ('aksi' in d) K.jalan(s); else if ('maju' in d) maju(); else if ('mundur' in d) { diam(); if (s.aksi) { K.ulang?.(s); beres[i] = false; } else { i = Math.max(L[0].luar ? 1 : 0, i - 1); } tulis(true); } else if ('bacakan' in d) { bacakan = !bacakan; if (!bacakan) diam(); b.innerHTML = ikon(bacakan ? 'suara' : 'senyap', 20); b.setAttribute('aria-pressed', bacakan); if (bacakan) baca(s.teks); } else if (d.o !== undefined) { if (Number(d.o) === s.benar) tuntas(`Betul! ${s.jelas}`); else { bunyi.salah(); b.disabled = true; umpan('Belum tepat. Ingat lagi yang tadi kita lihat, lalu coba pilihan lain.', false); } }
    else if (d.u !== undefined) { if (Number(d.u) === n) { n++; bunyi.petik(); b.disabled = true; b.classList.add('pas'); b.innerHTML = `${n}. ${s.urut[n - 1]}`; umpan(''); if (n === s.urut.length) tuntas(s.hasil); } else { bunyi.salah(); umpan(n ? `Bukan itu. Apa yang ada setelah ${s.urut[n - 1].toLowerCase()}?` : 'Bukan itu. Dari mana perjalanannya mulai?', false); } }
  };
  el.addEventListener('click', klik); tulis(true);
  return { maju, kini: () => L[i], hitung() { const s = L[i]; if (!hidup || !s.aksi || beres[i]) return; n++; const q = $('[data-n]', el); if (q) q.textContent = `${n} dari ${s.perlu}`; if (n >= s.perlu) { K.langkah(s, false); setTimeout(() => { if (hidup && L[i] === s && !beres[i]) tuntas(s.hasil); }, 900); } }, tutup() { hidup = false; diam(); el.removeEventListener('click', klik); } };
}
