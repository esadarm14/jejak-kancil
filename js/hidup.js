// Menghidupkan satu halaman setelah tampil: laut di bagian biru, dan tidur untuk bagian yang di luar layar.
import { $$ } from './alat.js';
import { pantau } from './gerak.js';
import { pasangLaut } from './laut.js';

/** Bagian halaman yang di luar layar ditidurkan supaya baterai tidak terbuang; yang pertama kali terlihat diberi kelas "tiba". */
export function hidupkan(utama) {
  const lepas = $$('.pita.laut, .panji:not([style])', utama).map((s) => { const k = document.createElement('canvas'); k.className = 'air'; k.setAttribute('aria-hidden', 'true'); s.prepend(k); return pasangLaut(k, { atas: true }); });
  lepas.push(...$$('.awal, .babak, .pita, .panji', utama).map((s) => { s.classList.add('lelap'); return pantau(s, (t) => { s.classList.toggle('lelap', !t); if (t) s.classList.add('tiba'); }); }));
  return () => lepas.forEach((f) => f());
}
