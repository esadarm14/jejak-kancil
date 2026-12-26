// Alat bersama untuk lab: tombol tambah-kurang, geser, dan gambar SVG yang disusun ulang setiap berubah.
import { $ } from '../alat.js';

export const T = '#12323B', LAUT = '#0A7C8C', KUNYIT = '#FFC62E', BUIH = '#DDF5F1', CABAI = '#D8402B', DAUN = '#1F7A43', MUDA = '#3DB6B5';
/** Lebar panggung yang dianggap sempit (ponsel tegak). */
export const sempit = (p) => p.clientWidth > 0 && p.clientWidth < 480;
export const svg = (w, h, isi, label = '', kelas = '') => `<svg class="${kelas}" viewBox="0 0 ${w} ${h}" width="100%" style="--vb:${w}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${isi}</svg>`;
/** Tulisan di dalam gambar. Di panggung lab ukurannya tidak pernah tampil di bawah 13 px (--kecil diatur di gaya.css); hias = boleh hilang di layar sempit. */
export const teks = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="Grandstander,sans-serif" font-weight="800" ${o.hias ? `class="hias" font-size="${o.u}"` : `style="font-size:max(${o.u || 18}px, var(--kecil, 0px))"`} fill="${o.w || T}" text-anchor="${o.a || 'middle'}">${t}</text>`;
/** Tajuk kartu lab: latar datar dengan satu gambar. */
export const tajuk = (isi) => `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${isi}</svg>`;

export const hitungan = (id, label, nilai) => `<span class="hitungan" role="group" aria-label="${label}"><span>${label}</span><button type="button" data-ubah="${id}" data-d="-1" aria-label="Kurangi ${label}">−</button><output data-o="${id}">${nilai}</output><button type="button" data-ubah="${id}" data-d="1" aria-label="Tambah ${label}">+</button></span>`;
/** Menghubungkan tombol hitungan ke nilai di N, dengan batas { id: [min, maks] }. */
export function pasangHitungan(el, N, batas, saat) {
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-ubah]'); if (!b) return; const id = b.dataset.ubah, [a, z] = batas[id], v = Math.min(z, Math.max(a, N[id] + Number(b.dataset.d))); if (v !== N[id]) { N[id] = v; tulisHitungan(el, N); saat(id); } });
}
export function tulisHitungan(el, N) { el.querySelectorAll('[data-o]').forEach((o) => { if (N[o.dataset.o] !== undefined) o.textContent = String(N[o.dataset.o]).replace('-', '−'); }); }
/** Menyeret di atas SVG: gerak(x, y) dalam satuan viewBox. pegang = penyeleksi benda yang boleh diseret. */
export function seret(wadah, pegang, gerak) {
  const titik = (e) => { const s = $('svg', wadah), p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(s.getScreenCTM().inverse()); return [q.x, q.y]; };
  let aktif = null;
  wadah.addEventListener('pointerdown', (e) => { const t = e.target.closest(pegang); if (!t) return; aktif = t.dataset.pegang || '1'; wadah.setPointerCapture(e.pointerId); gerak(...titik(e), aktif, true); e.preventDefault(); });
  wadah.addEventListener('pointermove', (e) => { if (aktif) gerak(...titik(e), aktif, false); });
  const lepas = () => { aktif = null; }; wadah.addEventListener('pointerup', lepas); wadah.addEventListener('pointercancel', lepas);
}
export const geser = (id, label, min, maks, nilai, langkah = 1) => `<label>${label}<input type="range" data-g="${id}" min="${min}" max="${maks}" step="${langkah}" value="${nilai}"></label>`;
export function pasangGeser(el, N, saat) { el.addEventListener('input', (e) => { const g = e.target.closest('[data-g]'); if (g) { N[g.dataset.g] = Number(g.value); saat(g.dataset.g); } }); }
