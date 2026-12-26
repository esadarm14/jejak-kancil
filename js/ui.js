// Bagian antarmuka yang dipakai banyak halaman: elemen dari teks, dialog, pesan singkat, dan jalur jejak.
import { ikon, jejak } from './gambar.js';
import { $, $$, aman } from './alat.js';
import { diamSaja } from './gerak.js';

export const dalamBingkai = (() => { try { return window.self !== window.top; } catch { return true; } })();
export const tenang = diamSaja;
export const h = (s) => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; };
export const ombak = (warna, balik = false) => `<svg class="ombak${balik ? ' balik' : ''}" viewBox="0 0 1200 36" preserveAspectRatio="none" aria-hidden="true"><path class="o-jauh" fill="${warna}" opacity=".45" d="M-200 12Q-150-4-100 12T0 12 100 12 200 12 300 12 400 12 500 12 600 12 700 12 800 12 900 12 1000 12 1100 12 1200 12 1300 12 1400 12V37H-200z"/><path class="o-dekat" fill="${warna}" d="M-200 18Q-150 0-100 18T0 18 100 18 200 18 300 18 400 18 500 18 600 18 700 18 800 18 900 18 1000 18 1100 18 1200 18 1300 18 1400 18V37H-200z"/></svg>`;

/** Dialog sendiri (alert/confirm bawaan tidak jalan di dalam bingkai). Kembali nilai tombol, atau null bila ditutup. */
export function dialog({ judul, isi = '', tombol = [{ teks: 'Tutup', nilai: null }], kelas = '', pasang }) {
  return new Promise((selesai) => {
    const asal = document.activeElement, id = 'dj' + Math.random().toString(36).slice(2, 7);
    const d = h(`<dialog class="dialog ${kelas}" aria-labelledby="${id}"><form method="dialog"><header><h2 id="${id}">${judul}</h2><button type="button" class="bulat tutup" aria-label="Tutup">${ikon('tutup')}</button></header><div class="isi-dialog">${isi}</div><footer>${tombol.map((t, i) => `<button type="button" class="tb ${t.kelas || (i ? 'kedua' : '')}" data-i="${i}">${t.teks}</button>`).join('')}</footer></form></dialog>`);
    let nilai = null; const tutup = (v) => { nilai = v; d.close(); };
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.tutup')) return tutup(null); const b = e.target.closest('footer [data-i]'); if (b) { const t = tombol[b.dataset.i], v = typeof t.nilai === 'function' ? t.nilai(d) : t.nilai; if (v !== undefined) tutup(v); } });
    d.addEventListener('submit', (e) => { e.preventDefault(); $('footer .tb', d)?.click(); });
    d.addEventListener('close', () => { d.remove(); if (asal?.isConnected) asal.focus({ preventScroll: true }); selesai(nilai); });
    document.body.append(d); d.showModal(); pasang?.(d, tutup);
  });
}
let papanPesan, jadwal;
export function pesan(teks) {
  papanPesan ||= document.body.appendChild(h('<div class="pesan" role="status" aria-live="polite"></div>'));
  papanPesan.textContent = teks; papanPesan.classList.add('tampak'); clearTimeout(jadwal); jadwal = setTimeout(() => papanPesan.classList.remove('tampak'), 3600);
}

/** Kurva halus melewati titik-titik (Catmull-Rom). */
function kurva(t) {
  if (t.length < 2) return '';
  let d = `M${t[0][0]} ${t[0][1]}`;
  for (let i = 0; i < t.length - 1; i++) { const a = t[i - 1] || t[i], b = t[i], c = t[i + 1], e = t[i + 2] || c, k = 0.19; d += `C${b[0] + (c[0] - a[0]) * k} ${b[1] + (c[1] - a[1]) * k} ${c[0] - (e[0] - b[0]) * k} ${c[1] - (e[1] - b[1]) * k} ${c[0]} ${c[1]}`; }
  return d;
}
/**
 * Menyusun .henti di dalam .jalur berkelok seperti ular, lalu menggambar jejak kaki di antaranya.
 * data-lewat pada .jalur = banyak perhentian yang sudah dilewati.
 */
export function pasangJalur(el) {
  const svg = h('<svg class="jejak-jalur" aria-hidden="true"></svg>'); el.prepend(svg);
  const perahu = el.closest('.peta') ? el.appendChild(h('<span class="perahu-jalur" aria-hidden="true"><svg viewBox="0 0 80 80"><path d="M38 60V8" stroke="#5E2F10" stroke-width="3.500"/><path d="M35 12Q14 34 14 54 26 50 35 53z" fill="#fff"/><path d="M41 8Q70 30 68 54 54 49 41 53z" fill="#FFC62E"/><path d="M6 58Q40 68 74 56 70 72 60 74H20Q9 72 6 58z" fill="#8A4B20"/><path d="M2 74q7-6 14 0t14 0 14 0 14 0 14 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg></span>')) : null;
  const henti = $$('.henti', el), lewat = Number(el.dataset.lewat || 0);
  const susun = () => {
    const L = el.clientWidth; if (!L) return;
    const kol = Math.max(2, Math.min(Number(el.dataset.kol || 5), Math.floor(L / Number(el.dataset.lebar || 190)))); el.style.setProperty('--kol', kol);
    henti.forEach((x, i) => { x.style.setProperty('--i', i); const b = Math.floor(i / kol), k = i % kol; x.style.gridRow = b + 1; x.style.gridColumn = b % 2 ? kol - k : k + 1; x.style.setProperty('--geser', `${(i % 2 ? 1 : -1) * (kol > 2 ? 14 : 8)}px`); });
    const kotak = el.getBoundingClientRect(), titik = henti.map((x) => { const p = $('.pijak', x).getBoundingClientRect(); return [p.left - kotak.left + p.width / 2, p.top - kotak.top + p.height * 0.62]; });
    svg.setAttribute('viewBox', `0 0 ${kotak.width} ${kotak.height}`); svg.setAttribute('width', kotak.width); svg.setAttribute('height', kotak.height);
    const ns = 'http://www.w3.org/2000/svg', jalan = document.createElementNS(ns, 'path'); jalan.setAttribute('d', kurva(titik)); jalan.setAttribute('fill', 'none'); svg.replaceChildren(jalan); if (perahu) perahu.style.offsetPath = `path('${kurva(titik.map(([x, y]) => [x, y + 26]))}')`;
    const total = jalan.getTotalLength(), jarak = 25; let batas = 0;
    if (lewat > 1) { const p = document.createElementNS(ns, 'path'); p.setAttribute('d', kurva(titik.slice(0, lewat))); batas = Math.min(total, p.getTotalLength()); }
    let out = '';
    for (let s = jarak / 2, i = 0; s < total; s += jarak, i++) { const a = jalan.getPointAtLength(s), b2 = jalan.getPointAtLength(Math.min(total, s + 2)), sudut = Math.atan2(b2.y - a.y, b2.x - a.x) * 180 / Math.PI, sisi = i % 2 ? 4 : -4; out += `<g transform="translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${(sudut + 90).toFixed(1)}) translate(${sisi} 0) scale(.5) translate(-16 -16)" class="${s < batas ? 'sudah' : ''}"><path style="--l:${(i * 0.022).toFixed(2)}s" d="M14.5 3C8 6 4.5 14 6 22.5 7 28 13 29 14.3 24.5 15.5 19 15.5 9 14.5 3zM17.5 3C24 6 27.5 14 26 22.5 25 28 19 29 17.7 24.500 16.500 19 16.500 9 17.500 3z"/></g>`; }
    if (svg.dataset.isi !== out) { svg.dataset.isi = out; svg.innerHTML = out; }
  };
  susun(); const ro = new ResizeObserver(susun); ro.observe(el); document.fonts?.ready.then(susun); return () => ro.disconnect();
}
export const jejakMaju = (jumlah, sekarang, hasil = []) => `<span class="jejak-maju" role="img" aria-label="Soal ${Math.min(sekarang + 1, jumlah)} dari ${jumlah}">${Array.from({ length: jumlah }, (_, i) => `<span class="${hasil[i] === true ? 'benar' : hasil[i] === false ? 'salah' : i === sekarang ? 'kini' : ''}">${jejak(24)}</span>`).join('')}</span>`;
export const remah = (l) => `<nav class="remah" aria-label="Letak halaman"><ol>${l.map(([t, u]) => `<li>${u ? `<a href="${u}">${aman(t)}</a>` : `<span aria-current="page">${aman(t)}</span>`}</li>`).join('')}</ol></nav>`;

/** Menyimpan berkas: lewat kemampuan unduh halaman bila dibingkai, lewat tautan biasa bila berdiri sendiri. */
export async function unduh(namaBerkas, isi, jenis = 'text/plain') {
  const gumpal = new Blob([isi], { type: jenis });
  if (dalamBingkai && window.claude?.use) {
    const u = await Promise.race([window.claude.use('downloads').catch(() => null), new Promise((r) => { setTimeout(() => r(null), 8000); })]);
    if (!u) { pesan('Unduhan tidak tersedia di tampilan ini.'); return false; }
    try { await u.save({ filename: namaBerkas, data: gumpal }); return true; } catch { pesan('Unduhan dibatalkan.'); return false; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(gumpal); a.download = namaBerkas; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); return true;
}
