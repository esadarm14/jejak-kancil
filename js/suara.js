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
export const bunyi = {
  benar: () => nada([[587, 0, 0.16], [880, 0.1, 0.28]], 'triangle'),
  salah: () => nada([[247, 0, 0.16], [196, 0.12, 0.26]], 'sine', 0.1),
  langkah: () => nada([[392, 0, 0.09]], 'triangle', 0.06),
  selesai: () => nada([[523, 0, 0.16], [659, 0.12, 0.16], [784, 0.24, 0.16], [1047, 0.36, 0.4]], 'triangle'),
};
