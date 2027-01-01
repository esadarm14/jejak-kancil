// Suara: membacakan soal lewat suara bawaan perangkat, dan bunyi kecil untuk benar/salah.
import { suaraNyala } from './simpan.js';

const bicara = globalThis.speechSynthesis;
let daftar = [];
const ambil = () => { try { daftar = bicara?.getVoices() || []; } catch { daftar = []; } };
ambil(); try { bicara?.addEventListener?.('voiceschanged', ambil); } catch { /* perangkat lama */ }
const cariSuara = (b) => { const s = daftar.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(b.slice(0, 2))); return s.find((v) => /google|natural|premium/i.test(v.name)) || s[0] || null; };
export const bisaBicara = () => Boolean(bicara && globalThis.SpeechSynthesisUtterance);

/** bagian: teks, atau daftar [{ teks, bahasa }]. Kembali false bila perangkat tidak bisa membacakan. */
export function ucapkan(bagian, { bahasa = 'id-ID', pelan = false, selesai } = {}) {
  if (!bisaBicara()) return false;
  try {
    bicara.cancel(); if (!daftar.length) ambil();
    const l = (Array.isArray(bagian) ? bagian : [{ teks: bagian, bahasa }]).filter((x) => x.teks);
    l.forEach((x, i) => { const u = new SpeechSynthesisUtterance(x.teks); u.lang = x.bahasa || bahasa; const v = cariSuara(u.lang); if (v) u.voice = v; u.rate = pelan ? 0.65 : 0.92; if (i === l.length - 1) { u.onend = () => selesai?.(); u.onerror = () => selesai?.(); } bicara.speak(u); });
    return true;
  } catch { return false; }
}
export const diam = () => { try { bicara?.cancel(); } catch { /* tidak apa-apa */ } };

let ctx = null;
function nada(urutan, jenis = 'sine', keras = 0.12) {
  if (!suaraNyala()) return;
  try {
    ctx ||= new (globalThis.AudioContext || globalThis.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume();
    urutan.forEach(([f, mulai, lama]) => { const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + mulai; o.type = jenis; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(keras, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + lama); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + lama + 0.02); });
  } catch { /* tanpa bunyi pun aplikasi tetap jalan */ }
}
/** Desis pendek yang disaring: dasar untuk bunyi air, daun, kayu, dan dadu. */
let derau = null;
function desis({ lama = 0.2, dari = 1200, ke = dari, q = 1, keras = 0.12, mulai = 0, jenis = 'bandpass' }) {
  if (!suaraNyala()) return;
  try {
    siapkan(); const t = ctx.currentTime + mulai, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = isiDerau(); f.type = jenis; f.Q.value = q; f.frequency.setValueAtTime(dari, t); f.frequency.exponentialRampToValueAtTime(ke, t + lama);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(keras, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + lama);
    s.connect(f).connect(g).connect(ctx.destination); s.start(t, Math.random()); s.stop(t + lama + 0.03);
  } catch { /* tanpa bunyi pun aplikasi tetap jalan */ }
}
const siapkan = () => { ctx ||= new (globalThis.AudioContext || globalThis.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); };
const isiDerau = () => { if (!derau) { derau = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = derau.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return derau; };
/** Nada yang meluncur dari satu frekuensi ke frekuensi lain. */
function luncur(dari, ke, lama, { keras = 0.1, jenis = 'sine', mulai = 0 } = {}) {
  if (!suaraNyala()) return;
  try { siapkan(); const t = ctx.currentTime + mulai, o = ctx.createOscillator(), g = ctx.createGain(); o.type = jenis; o.frequency.setValueAtTime(dari, t); o.frequency.exponentialRampToValueAtTime(ke, t + lama); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(keras, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + lama); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + lama + 0.03); } catch { /* tanpa bunyi pun aplikasi tetap jalan */ }
}
const acak = (a, b) => a + Math.random() * (b - a);
export const bunyi = {
  klik: () => { desis({ lama: 0.05, dari: 2600, ke: 900, keras: 0.07 }); luncur(420, 300, 0.06, { keras: 0.04, jenis: 'triangle' }); },
  geser: () => desis({ lama: 0.035, dari: 3200, q: 3, keras: 0.035 }),
  tik: () => desis({ lama: 0.03, dari: 4200, q: 5, keras: 0.09 }),
  tumpuk: () => { luncur(210, 120, 0.09, { keras: 0.13, jenis: 'triangle' }); desis({ lama: 0.05, dari: 1500, ke: 600, keras: 0.08 }); },
  petik: () => { luncur(520, 900, 0.07, { keras: 0.09 }); desis({ lama: 0.12, dari: 3000, ke: 5200, keras: 0.03, mulai: 0.02 }); },
  cemplung: (k = 1) => { desis({ lama: 0.32, dari: 900, ke: 2600, keras: 0.05 + 0.14 * k, q: 0.7 }); luncur(320, 90, 0.2, { keras: 0.16 * k }); luncur(260, 620, 0.12, { keras: 0.08 * k, mulai: 0.17 }); },
  gelembung: () => { const f = acak(260, 620); luncur(f, f * 1.9, 0.07, { keras: 0.035 }); },
  dug: () => { luncur(130, 60, 0.13, { keras: 0.18 }); desis({ lama: 0.05, dari: 500, keras: 0.07 }); },
  garam: () => { for (let i = 0; i < 9; i++) desis({ lama: 0.06, dari: acak(4500, 7500), q: 3, keras: 0.03, mulai: i * 0.07 }); },
  dadu: () => { for (let i = 0; i < 6; i++) { desis({ lama: 0.05, dari: acak(900, 2200), q: 2, keras: 0.16 - i * 0.02, mulai: i * 0.105 + acak(0, 0.03) }); } },
  sakelar: () => { desis({ lama: 0.03, dari: 3200, q: 2, keras: 0.16 }); luncur(900, 200, 0.05, { keras: 0.08, jenis: 'square' }); },
  koin: () => nada([[1568, 0, 0.12], [2093, 0.05, 0.3]], 'triangle', 0.07),
  kertas: () => desis({ lama: 0.16, dari: 2200, ke: 5200, q: 0.8, keras: 0.06 }),
  letus: () => { desis({ lama: 4.5, dari: 420, ke: 60, keras: 0.5, q: 0.4, jenis: 'lowpass' }); luncur(90, 28, 1.6, { keras: 0.3 }); for (let i = 0; i < 6; i++) desis({ lama: 0.7, dari: acak(200, 500), ke: 70, keras: 0.22, jenis: 'lowpass', mulai: 0.7 + i * 0.6 }); },
  detak: () => { luncur(62, 40, 0.13, { keras: 0.13 }); luncur(54, 36, 0.15, { keras: 0.09, mulai: 0.2 }); },
  glek: () => { luncur(170, 420, 0.11, { keras: 0.12 }); luncur(300, 110, 0.16, { keras: 0.12, mulai: 0.12 }); },
  lompat: () => { luncur(260, 560, 0.13, { keras: 0.09 }); luncur(160, 90, 0.08, { keras: 0.12, mulai: 0.24 }); },
  angklung: (f) => { for (let i = 0; i < 9; i++) { luncur(f, f * 0.995, 0.09, { keras: 0.075 * (1 - i * 0.07), jenis: 'triangle', mulai: i * 0.062 }); luncur(f * 2, f * 2, 0.05, { keras: 0.03, mulai: i * 0.062 + 0.03 }); } },
  sasando: (f, mulai = 0) => { luncur(f, f * 0.998, 0.9, { keras: 0.1, jenis: 'triangle', mulai }); luncur(f * 2, f * 1.998, 0.5, { keras: 0.035, mulai }); },
  tifa: (mulai = 0) => { luncur(210, 92, 0.24, { keras: 0.3, mulai }); desis({ lama: 0.06, dari: 1100, ke: 400, keras: 0.16, mulai }); },
  tepuk: (mulai = 0) => { desis({ lama: 0.07, dari: 1500, ke: 900, q: 0.8, keras: 0.28, mulai }); desis({ lama: 0.05, dari: 2300, q: 1, keras: 0.14, mulai: mulai + 0.012 }); },
  cak: (mulai = 0) => { luncur(520, 300, 0.07, { keras: 0.09, jenis: 'sawtooth', mulai }); desis({ lama: 0.05, dari: 1900, ke: 1000, q: 2, keras: 0.15, mulai }); },
  genta: () => { for (let i = 0; i < 3; i++) nada([[392, i * 0.75, 1.1], [784, i * 0.75, 0.8], [1046, i * 0.75, 0.5]], 'sine', 0.07); },
  kring: () => nada([[1319, 0, 0.5], [1760, 0.08, 0.6], [2637, 0.16, 0.7]], 'sine', 0.05),
  burung: () => { const f = acak(2100, 2900); luncur(f, f * 1.35, 0.09, { keras: 0.03 }); luncur(f * 1.2, f * 0.85, 0.12, { keras: 0.03, mulai: 0.12 }); },
  katak: () => { for (let i = 0; i < 2; i++) { luncur(190, 120, 0.13, { keras: 0.07, jenis: 'sawtooth', mulai: i * 0.2 }); } },
  jangkrik: () => { for (let i = 0; i < 4; i++) luncur(4300, 4200, 0.03, { keras: 0.014, mulai: i * 0.05 }); },
  benar: () => nada([[587, 0, 0.16], [880, 0.1, 0.28]], 'triangle'),
  salah: () => nada([[247, 0, 0.16], [196, 0.12, 0.26]], 'sine', 0.1),
  langkah: () => nada([[392, 0, 0.09]], 'triangle', 0.06),
  selesai: () => nada([[523, 0, 0.16], [659, 0.12, 0.16], [784, 0.24, 0.16], [1047, 0.36, 0.4]], 'triangle'),
};

/** Suara latar lab, berulang pelan sampai fungsi hasilnya dipanggil. */
export function suasana(jenis) {
  let hidup = true, tunda = 0, s = null;
  const lagi = (f, a, b) => { const ulang = () => { if (!hidup) return; if (!document.hidden) f(); tunda = setTimeout(ulang, acak(a, b)); }; ulang(); };
  if (jenis === 'sawah') lagi(() => { const r = Math.random(); bunyi[r < 0.6 ? 'jangkrik' : r < 0.85 ? 'burung' : 'katak'](); }, 700, 2600);
  else if (jenis === 'sungai' && suaraNyala()) { try { siapkan(); s = ctx.createBufferSource(); const f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = isiDerau(); s.loop = true; f.type = 'lowpass'; f.frequency.value = 620; g.gain.value = 0.022; s.connect(f).connect(g).connect(ctx.destination); s.start(); } catch { s = null; } }
  return () => { hidup = false; clearTimeout(tunda); try { s?.stop(); } catch { /* sudah berhenti */ } };
}
