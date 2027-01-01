// Kancil sebagai guru: menerangkan satu langkah, mengajak mencoba, lalu bertanya. Materinya di js/lab/pelajaran.js.
import { $ } from '../alat.js';
import { ikon } from '../gambar.js';
import { JENIS } from '../lab/pelajaran.js';
import { SALAH, URUT_AWAL, betul, kalimat, urutLanjut } from '../lab/naskah.js';
import { bunyi } from '../suara.js';
import { bicara, hentikan, siapkanSuara } from '../suara-guru.js';

const acakTetap = (n) => Array.from({ length: n }, (_, i) => i).sort((a, b) => ((a * 5 + 3) % 7) - ((b * 5 + 3) % 7));
/** Takarir: satu kalimat terlihat, sisanya tetap ada untuk pembaca layar. */
export const takarir = (t) => `<p class="tugas takarir" tabindex="-1">${kalimat(t).map((k) => `<span>${k} </span>`).join('')}</p>`;
/** Mengucapkan t sambil menggeser takarirnya. Saat suara belum diizinkan peramban, seluruh teks ditampilkan. */
export function terangkan(el, t, selesai) {
  const S = [...el.querySelectorAll('.takarir span')], G = el.closest('.pandu3'), p = $('.takarir', el); G?.classList.add('bicara');
  bicara(t, { saat: (k) => { p?.classList.toggle('utuh', k < 0); S.forEach((s, i) => s.classList.toggle('kini', i === Math.max(0, k))); }, selesai: () => { G?.classList.remove('bicara'); selesai?.(); } });
}
export const ketKosong = (nama, teks) => `<p class="ket-guru"><b>${nama}</b></p>${takarir(teks)}`;

/** K: { langkah(s, aktif), jalan(s), ulang(s), selesai(), lebih? }. lebih: dipanggil saat anak memilih Cari tahu lebih di langkah terakhir. Mengembalikan { hitung(), maju(), tutup() }. */
export function guru(el, nama, L, K) {
  let i = 0, n = 0, hidup = true, kini = ''; const beres = L.map((s) => !(s.aksi || s.opsi || s.urut || s.tunggu || s.coba));
  const maju = () => { if (!hidup) return; hentikan(); if (i >= L.length - 1) { hidup = false; return K.selesai(); } i++; tulis(true); };
  const ganti = (t, lalu) => { const p = $('.takarir', el); if (!p) return; p.outerHTML = takarir(t); terangkan(el, t, lalu); };
  // Setelah menegur, takarirnya kembali ke pertanyaan supaya anak tahu apa yang ditanya.
  const tegur = (t) => { bunyi.salah(); const s = L[i]; ganti(t, () => { const p = $('.takarir', el); if (hidup && L[i] === s && p) { p.outerHTML = takarir(s.teks); $('.takarir', el).lastElementChild.classList.add('kini'); } }); };
  const tuntas = (t) => { beres[i] = true; bunyi.benar(); K.langkah(L[i], false); tulis(false, t); };
  const pilihan = (s) => K.tombol(s).map(([k, t, samar]) => `<button type="button" class="tb kedua kecil${samar ? ' samar3' : ''}" data-k="${k}">${t}</button>`).join('');
  function tulis(baru, hasil) {
    const s = L[i], ok = beres[i]; kini = hasil ?? s.teks; if (baru) { n = 0; if (s.coba) K.langkah(s, !ok); }
    const isi = s.coba && !ok ? `<span class="hitung3" data-baca-coba>${K.baca(s)}</span><span class="pilihan3">${pilihan(s)}</span>` : s.bebas ? `<span class="pilihan3">${pilihan(s)}</span><button type="button" class="tb" data-maju>${s.lanjut || 'Selesai'}</button>` : s.aksi && !ok ? `<button type="button" class="tb" data-aksi>${s.aksi}</button><span class="hitung3" data-n>0 dari ${s.perlu}</span>` : s.opsi && !ok ? s.opsi.map((o, k) => [o, k]).sort((a, b) => ((a[1] * 7 + i * 3) % 5) - ((b[1] * 7 + i * 3) % 5)).map(([o, k]) => `<button type="button" class="tb kedua kecil" data-o="${k}">${o}</button>`).join('') : s.urut && !ok ? acakTetap(s.urut.length).map((k) => `<button type="button" class="tb kedua kecil" data-u="${k}">${s.urut[k]}</button>`).join('') : ok ? `<button type="button" class="tb" data-maju>${s.lanjut || 'Lanjut'}</button>${i > 0 && !L[i - 1].luar ? '<button type="button" class="tb garis kecil" data-mundur>Ulangi</button>' : ''}${K.lebih && i === L.length - 1 ? '<button type="button" class="tb garis kecil" data-lebih>Cari tahu lebih</button>' : ''}` : '';
    el.innerHTML = `<p class="ket-guru"><b>${nama}</b>${s.jenis ? `<span class="jenis3 ${s.jenis}">${JENIS[s.jenis]}</span>` : ''}<span class="langkah-ke">${i + 1} dari ${L.length}</span></p><div role="status">${takarir(kini)}</div><div class="aksi">${isi}<button type="button" class="dengar3" data-dengar-lagi aria-label="Dengar lagi" title="Dengar lagi">${ikon('suara', 22)}</button></div>`;
    if (baru) { if (!s.coba) K.langkah(s, !ok); $('.takarir', el).focus({ preventScroll: true }); } else if (ok) $('[data-maju]', el)?.focus({ preventScroll: true });
    terangkan(el, kini); const b = L[i + 1]; siapkanSuara([s.hasil, s.jelas && betul(s.jelas), s.opsi && SALAH, b?.teks, b?.hasil]);
  }
  // Tantangan bebas: anak mengubah adegannya, dan langkahnya tuntas begitu keadaannya sesuai.
  const segar = () => { const q = $('[data-baca-coba]', el); if (!q && !L[i].bebas) return; if (q) q.textContent = K.baca(L[i]); const b = $('.pilihan3', el); if (b && [...b.children].map((x) => x.dataset.k).join() !== K.tombol(L[i]).map((x) => x[0]).join()) { b.innerHTML = pilihan(L[i]); } };
  async function tekan(k) { const s = L[i]; if (!hidup) return;
    // Jelajah bebas: apa pun yang diketuk diterangkan, tidak ada yang salah.
    if (s.bebas) { bunyi.petik(); if (!await K.tekan(k, s) || L[i] !== s) return; segar(); const t = K.cek(s); if (typeof t === 'string') { kini = t; ganti(t); } return; }
    if (!s.coba || beres[i]) return; bunyi.petik(); const jadi = await K.tekan(k, s); if (!jadi || L[i] !== s || beres[i]) return; segar(); const h = K.cek(s); if (h === true) { K.langkah(s, false); tuntas(s.hasil); } else if (typeof h === 'string') tegur(h); }
  const klik = (e) => {
    const b = e.target.closest('button'), s = L[i]; if (!b || !hidup) return; const d = b.dataset;
    if (d.k !== undefined) tekan(d.k); else if ('aksi' in d) K.jalan(s); else if ('maju' in d) maju(); else if ('lebih' in d) K.lebih(); else if ('mundur' in d) { if (s.aksi || s.coba) { K.ulang?.(s); beres[i] = false; } else i = Math.max(L[0].luar ? 1 : 0, i - 1); tulis(true); } else if ('dengarLagi' in d) ganti(kini);
    else if (d.o !== undefined) { if (Number(d.o) === s.benar) tuntas(betul(s.jelas)); else { b.disabled = true; tegur(SALAH); } }
    else if (d.u !== undefined) { if (Number(d.u) === n) { n++; bunyi.petik(); b.disabled = true; b.classList.add('pas'); b.innerHTML = `${n}. ${s.urut[n - 1]}`; if (n === s.urut.length) tuntas(s.hasil); } else tegur(n ? urutLanjut(s.urut[n - 1]) : URUT_AWAL); }
  };
  el.addEventListener('click', klik); tulis(true);
  return { maju, tekan, segar, hitung() { const s = L[i]; if (!hidup || !s.aksi || beres[i]) return; n++; const q = $('[data-n]', el); if (q) q.textContent = `${n} dari ${s.perlu}`; if (n >= s.perlu) { K.langkah(s, false); setTimeout(() => { if (hidup && L[i] === s && !beres[i]) tuntas(s.hasil); }, 900); } }, tutup() { hidup = false; hentikan(); el.closest('.pandu3')?.classList.remove('bicara'); el.removeEventListener('click', klik); } };
}
