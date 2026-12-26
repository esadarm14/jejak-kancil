// Pekerjaan yang sedang berjalan (misi, PR, ujian) supaya bisa dilanjutkan bila halaman dimuat ulang.
const KUNCI = 'jejak-kancil:sesi';
let s = {};
try { s = JSON.parse(sessionStorage.getItem(KUNCI)) || {}; } catch { s = {}; }
const tulis = () => { try { sessionStorage.setItem(KUNCI, JSON.stringify(s)); } catch { /* cukup di ingatan halaman */ } };
export const ambilSesi = (k) => s[k];
export const simpanSesi = (k, v) => { s[k] = v; tulis(); };
export const hapusSesi = (k) => { delete s[k]; tulis(); };
export const semuaSesi = () => s;
export const isiSesi = (x) => { if (x && typeof x === 'object') { s = { ...x }; tulis(); } };
