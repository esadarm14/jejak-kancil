// Suara Kancil di pelajaran terpandu: rekaman alami dari suara/kancil, dengan takarir yang mengikuti ucapannya.
// Kalau rekamannya tidak bisa diambil, suara bawaan perangkat menggantikan.
import { diam, ucapkan } from './suara.js';
import { kalimat, sidik } from './lab/naskah.js';
import { REKAMAN } from './lab/suara-kancil.js';
import { idUcap } from './soal/ucapan.js';
import { UCAP } from './soal/rekaman-soal.js';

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
  putar(g, ambil(id), W, { saat, habis, cadangan });
}
/** Memutar satu rekaman. W: waktu berakhirnya tiap bagian, supaya takarir atau sorotannya ikut. */
function putar(g, sumber, W, { saat, habis, cadangan }) {
  kini = {}; const a = alat();
  sumber.then((src) => { if (g !== giliran) return;
    let k = 0, raf = 0; const ikut = () => { if (g !== giliran) return; while (k < W.length - 1 && a.currentTime >= W[k]) { k++; saat?.(k); } raf = requestAnimationFrame(ikut); };
    kini = { main: true, beres: () => { cancelAnimationFrame(raf); a.onended = a.onerror = null; } }; a.src = src; a.onended = habis; a.onerror = cadangan;
    const main = () => a.play().then(() => { siap = true; if (g === giliran) ikut(); }).catch((e) => { if (g !== giliran) return; if (e.name === 'NotAllowedError') { tunggu = main; saat?.(-1); } else if (e.name !== 'AbortError') cadangan(); }); main();
  }).catch(cadangan);
}

// ---------- Soal: potongan rekaman disambung menjadi satu ucapan ----------
const LAJU = 24000, gelombang = new Map(); let pembaca = null;
const urai = (id) => { if (!gelombang.has(id)) { const j = fetch(`suara/soal/${id}.mp3`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer(); }).then((b) => { pembaca ||= new (globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext)(1, 1, LAJU); return new Promise((ya, tidak) => pembaca.decodeAudioData(b, ya, tidak)); }).then((b) => rapat(b.getChannelData(0))); j.catch(() => gelombang.delete(id)); gelombang.set(id, j); } return gelombang.get(id); };
/** Membuang senyap di kedua ujung, yang ditambahkan oleh format mp3, supaya sambungannya tidak tersendat. */
function rapat(x) { let a = 0, b = x.length; while (a < b && Math.abs(x[a]) < 0.006) a++; while (b > a && Math.abs(x[b - 1]) < 0.006) b--; return x.slice(Math.max(0, a - 360), Math.min(x.length, b + 720)); }
function wav(x) {
  const d = new DataView(new ArrayBuffer(44 + x.length * 2)), s = (o, t) => [...t].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
  s(0, 'RIFF'); d.setUint32(4, 36 + x.length * 2, true); s(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, LAJU, true); d.setUint32(28, LAJU * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); s(36, 'data'); d.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) d.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
  return new Blob([d], { type: 'audio/wav' });
}
const terekam = (B) => !satuBerkas() && B.every((b) => b.p.every((p) => UCAP.has(idUcap(p))));
/** Mengambil potongan lebih dulu supaya soal berikutnya langsung terdengar. */
export const siapkanUcapan = (B) => { if (terekam(B)) B.forEach((b) => b.p.forEach((p) => { urai(idUcap(p)).catch(() => {}); })); };
/** Mengucapkan bagian-bagian [{ p: potongan }] berurutan. saat(k): bagian ke-k mulai. awal: jeda sebelum mulai, dalam detik. */
export function bacakan(B, { saat, selesai, awal = 0 } = {}) {
  hentikan(); const g = giliran; B = B.filter((b) => b.p.length); if (!B.length) return selesai?.();
  let url = null; const habis = () => { if (g !== giliran) return; kini?.beres?.(); kini = null; selesai?.(); };
  const cadangan = () => { if (g !== giliran) return; let k = 0; const satu = () => { if (g !== giliran) return; if (k >= B.length) return habis(); saat?.(k); const b = B[k++]; let sudah = false; const lanjut = () => { if (!sudah) { sudah = true; clearTimeout(j); satu(); } }, j = setTimeout(lanjut, 2500 + b.p.reduce((n, p) => n + p.t.length, 0) * 130); if (!ucapkan(b.p.map((p) => ({ teks: p.t, bahasa: p.en ? 'en-US' : 'id-ID' })), { selesai: lanjut })) { clearTimeout(j); saat?.(-1); habis(); } }; kini = {}; satu(); };
  if (!terekam(B)) return cadangan();
  const W = [];
  const sumber = Promise.all(B.map((b) => Promise.all(b.p.map((p) => urai(idUcap(p)))))).then((S) => {
    if (g !== giliran) return null;
    const isi = []; let n = Math.round(awal * LAJU); S.forEach((l, i) => { l.forEach((x, j) => { isi.push([n, x]); n += x.length + Math.round(B[i].p[j].jeda * LAJU); }); W.push(n / LAJU); });
    const x = new Float32Array(n); isi.forEach(([o, y]) => x.set(y, o)); url = URL.createObjectURL(wav(x)); setTimeout(() => URL.revokeObjectURL(url), 180000); return url;
  });
  putar(g, sumber, W, { saat, habis, cadangan }); saat?.(0);
}
