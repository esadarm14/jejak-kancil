// Alat kecil untuk halaman 3D yang boleh dimuat tanpa ikut memuat pustaka 3D.
/** Alamat berkas. Di versi satu berkas, isinya sudah ikut di dalam halaman. */
export const aset = (p) => globalThis.__ASET?.[p] ?? p;
let bisa = null;
export function bisaTiga() { if (bisa === null) { try { bisa = Boolean(document.createElement('canvas').getContext('webgl2')); } catch { bisa = false; } } return bisa; }
