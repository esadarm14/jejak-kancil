// Mesin gambar bergerak untuk lab simulasi. Lab memberi langkah(dt) untuk fisikanya dan lukis(c, t, A) untuk gambarnya.
import { diamSaja, saatGerak, pantau } from '../gerak.js';

export function kanvas(wadah, { w, h, label = '', langkah = () => {}, lukis }) {
  const el = document.createElement('canvas'); el.setAttribute('role', 'img'); el.setAttribute('aria-label', label); el.style.cssText = `width:100%;aspect-ratio:${w}/${h};border-radius:18px`; wadah.replaceChildren(el);
  const c = el.getContext('2d'); let skala = 1, t = 0, lalu = 0, id = 0, tampak = true, habis = false;
  const A = {
    /** Tulisan yang di layar tidak pernah lebih kecil dari 13 px. */
    teks(x, y, isi, { u = 18, w: warna = '#12323B', a = 'center' } = {}) { c.save(); c.font = `800 ${Math.max(u, 13 / skala)}px Grandstander, sans-serif`; c.textAlign = a; c.fillStyle = warna; c.fillText(isi, x, y); c.restore(); },
  };
  const ukur = () => { const l = el.clientWidth; if (!l) return; const d = Math.min(2, globalThis.devicePixelRatio || 1); skala = l / w; el.width = Math.round(l * d); el.height = Math.round((l * h / w) * d); gambar(); };
  const gambar = () => { if (habis || !el.width) return; c.setTransform(el.width / w, 0, 0, el.height / h, 0, 0); c.clearRect(0, 0, w, h); lukis(c, t, A); };
  const putar = (kini) => { id = 0; if (habis || !tampak || diamSaja()) return; const dt = Math.min(0.04, (kini - lalu) / 1000 || 0.016); lalu = kini; t += dt; langkah(dt, t); gambar(); id = requestAnimationFrame(putar); };
  /** Tanpa gerak, simulasinya dijalankan sampai tenang lalu digambar sekali. */
  const minta = () => { if (habis) return; if (diamSaja()) { for (let i = 0; i < 500; i++) langkah(1 / 60, t, true); gambar(); } else if (!id && tampak) { lalu = performance.now(); id = requestAnimationFrame(putar); } };
  const lepas = [pantau(el, (x) => { tampak = x; if (x) minta(); }), saatGerak(minta)], o = new ResizeObserver(ukur); o.observe(el); ukur(); minta();
  document.fonts?.ready.then(gambar);
  return { el, minta, label: (x) => el.setAttribute('aria-label', x), bersih() { habis = true; cancelAnimationFrame(id); o.disconnect(); lepas.forEach((f) => f()); } };
}

// ---------- Bahan ----------
export const lin = (c, x0, y0, x1, y1, ...w) => { const g = c.createLinearGradient(x0, y0, x1, y1); w.forEach((x, i) => (Array.isArray(x) ? g.addColorStop(x[0], x[1]) : g.addColorStop(i / (w.length - 1), x))); return g; };
export const rad = (c, x, y, r, ...w) => { const g = c.createRadialGradient(x, y, 0, x, y, r); w.forEach((z, i) => (Array.isArray(z) ? g.addColorStop(z[0], z[1]) : g.addColorStop(i / (w.length - 1), z))); return g; };
export const kotak = (c, x, y, w, h, r = 0) => { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); };
/** Bola berkilau. */
export function bola(c, x, y, r, terang, warna, gelap) { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); g.addColorStop(0, terang); g.addColorStop(0.45, warna); g.addColorStop(1, gelap); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
export const elips = (c, x, y, a, b, w, s = 0) => { c.fillStyle = w; c.beginPath(); c.ellipse(x, y, a, b, s, 0, 7); c.fill(); };

/** Derau halus yang bisa diulang tanpa sambungan, 0..1. */
export function awan(benih = 1, n = 64) {
  const v = new Float32Array(n * n); let s = benih * 9301 + 49297; for (let i = 0; i < v.length; i++) { s = (s * 1103515245 + 12345) % 2147483648; v[i] = s / 2147483648; }
  const satu = (x, y, p) => { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, a = fx * fx * (3 - 2 * fx), b = fy * fy * (3 - 2 * fy), q = (i, j) => v[((((iy + j) % p) + p) % p) * n + ((((ix + i) % p) + p) % p)]; return (q(0, 0) * (1 - a) + q(1, 0) * a) * (1 - b) + (q(0, 1) * (1 - a) + q(1, 1) * a) * b; };
  return (x, y, p = 8, oktaf = 3) => { let j = 0, k = 0.5, m = 0; for (let i = 0; i < oktaf; i++) { j += satu(x * p, y * p, p) * k; m += k; p *= 2; k /= 2; } return j / m; };
}
const simpanan = new Map();
/** Kepingan tekstur sebagai kanvas; f(u, v) menghasilkan [r, g, b, a?]. */
export function tekstur(nama, w, h, f) {
  if (simpanan.has(nama)) return simpanan.get(nama);
  const k = document.createElement('canvas'); k.width = w; k.height = h; const c = k.getContext('2d'), d = c.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = f(x / w, y / h), i = (y * w + x) * 4; d.data[i] = p[0]; d.data[i + 1] = p[1]; d.data[i + 2] = p[2]; d.data[i + 3] = p[3] ?? 255; }
  c.putImageData(d, 0, 0); simpanan.set(nama, k); return k;
}
export const kayu = (nama, [r, g, b]) => { const A = awan(7); return tekstur(`kayu-${nama}`, 256, 128, (u0, v) => { const u = 1 - Math.abs(2 * u0 - 1), n = A(u * 0.25, v, 8, 3), s = Math.sin((v * 9 + n * 2.6) * Math.PI * 2) * 0.5 + 0.5, halus = A(u * 0.12, v * 3, 16, 2), k = 0.78 + s * 0.16 + halus * 0.2; return [r * k, g * k, b * k]; }); };
export const pola = (c, k, skala = 1) => { const p = c.createPattern(k, 'repeat'); p.setTransform?.(new DOMMatrix().scale(skala)); return p; };
/** Meja kayu di bagian bawah adegan, dengan cahaya jatuh dari kiri atas. */
export function meja(c, w, y, h, warna = [176, 118, 68]) { c.fillStyle = pola(c, kayu(warna.join(), warna), 1.4); c.fillRect(0, y, w, h); c.fillStyle = lin(c, 0, y, 0, y + h, 'rgba(255,235,200,.35)', 'rgba(60,25,5,.35)'); c.fillRect(0, y, w, h); c.fillStyle = 'rgba(50,20,5,.35)'; c.fillRect(0, y, w, 3); }
