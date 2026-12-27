// Suara Kancil di pelajaran terpandu: rekaman alami dari suara/kancil, dengan takarir yang mengikuti ucapannya.
// Kalau rekamannya tidak bisa diambil, suara bawaan perangkat menggantikan.
import { diam, ucapkan } from './suara.js';
import { kalimat, sidik } from './lab/naskah.js';
import { REKAMAN } from './lab/suara-kancil.js';

const SENYAP = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
const satuBerkas = () => Boolean(globalThis.__ASET);
let el = null, siap = false, giliran = 0, kini = null, tunggu = null; const simpanan = new Map();
const alat = () => { if (!el) { el = new Audio(); el.preload = 'auto'; } return el; };
/** Peramban baru mengizinkan suara setelah layar disentuh, jadi pemutarnya dibangunkan pada sentuhan pertama. */
const bangun = () => { if (tunggu) { const f = tunggu; tunggu = null; f(); return; } if (siap || kini) return; const a = alat(); a.src = SENYAP; a.play().then(() => { siap = true; }).catch(() => {}); };
globalThis.document?.addEventListener('click', bangun, true);
globalThis.document?.addEventListener('visibilitychange', () => { if (document.hidden) el?.pause(); else if (kini?.main) el?.play().catch(() => {}); });

const ambil = (id) => { if (!simpanan.has(id)) { const j = fetch(`suara/kancil/${id}.mp3`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); }).then((b) => URL.createObjectURL(b.type ? b : new Blob([b], { type: 'audio/mpeg' }))); j.catch(() => simpanan.delete(id)); simpanan.set(id, j); } return simpanan.get(id); };
/** Mengambil rekaman lebih dulu supaya langkah berikutnya tidak menunggu. */
export const siapkanSuara = (daftar) => { if (!satuBerkas()) daftar.filter(Boolean).map(sidik).filter((id) => REKAMAN[id]).forEach((id) => { ambil(id).catch(() => {}); }); };
export const lamaSuara = (t) => REKAMAN[sidik(t)]?.at(-1) ?? t.length * 0.075;
export const sedangBicara = () => Boolean(kini);
export function hentikan() { giliran++; kini?.beres?.(); kini = null; tunggu = null; el?.pause(); diam(); }

/** Mengucapkan t. saat(k): kalimat ke-k mulai; selesai(): ucapannya habis, tidak dipanggil bila dihentikan. */
export function bicara(t, { saat, selesai } = {}) {
  hentikan(); const g = giliran, id = sidik(t), W = REKAMAN[id], K = kalimat(t); saat?.(0);
  const habis = () => { if (g !== giliran) return; kini?.beres?.(); kini = null; selesai?.(); };
  const cadangan = () => { if (g !== giliran) return; let k = 0; const satu = () => { if (g !== giliran) return; if (k >= K.length) return habis(); saat?.(k); const n = k++; let sudah = false; const lanjut = () => { if (!sudah) { sudah = true; clearTimeout(j); satu(); } }, j = setTimeout(lanjut, 1500 + K[n].length * 110); if (!ucapkan(K[n], { selesai: lanjut })) { clearTimeout(j); setTimeout(lanjut, 700 + K[n].length * 65); } }; kini = {}; satu(); };
  if (!W || satuBerkas()) return cadangan();
  kini = {}; const a = alat();
  ambil(id).then((src) => { if (g !== giliran) return;
    let k = 0, raf = 0; const ikut = () => { if (g !== giliran) return; while (k < W.length - 1 && a.currentTime >= W[k]) { k++; saat?.(k); } raf = requestAnimationFrame(ikut); };
    kini = { main: true, beres: () => { cancelAnimationFrame(raf); a.onended = a.onerror = null; } }; a.src = src; a.onended = habis; a.onerror = cadangan;
    const main = () => a.play().then(() => { siap = true; if (g === giliran) ikut(); }).catch((e) => { if (g !== giliran) return; if (e.name === 'NotAllowedError') { tunggu = main; saat?.(-1); } else if (e.name !== 'AbortError') cadangan(); }); main();
  }).catch(cadangan);
}
