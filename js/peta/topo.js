// Membaca data peta yang dipadatkan: garis batas yang sama hanya disimpan sekali.
/** D: { BUSUR, TETAPAN }. Mengembalikan fungsi yang mengubah daftar busur menjadi daftar poligon [[cincin luar, lubang...], ...] berisi [bujur, lintang]. */
export function pembaca({ BUSUR, TETAPAN: { scale: [a, b], translate: [c, d] } }) {
  const B = BUSUR.map((q) => { let x = 0, y = 0; return q.map(([u, v]) => { x += u; y += v; return [x * a + c, y * b + d]; }); });
  const cincin = (I) => { const o = []; for (const i of I) { const q = i < 0 ? [...B[~i]].reverse() : B[i]; o.push(...(o.length ? q.slice(1) : q)); } return o; };
  return (A) => A.map((p) => p.map(cincin));
}
const dalamCincin = (x, y, R) => { let c = false; for (let i = 0, j = R.length - 1; i < R.length; j = i++) { const [a, b] = R[i], [d, e] = R[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
export const diDalam = (x, y, P) => P.some((p) => dalamCincin(x, y, p[0]) && !p.slice(1).some((h) => dalamCincin(x, y, h)));
export const luas = (R) => Math.abs(R.reduce((s, p, i) => { const q = R[(i + 1) % R.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
export const kotakPeta = (P) => { const k = [1e9, 1e9, -1e9, -1e9]; for (const p of P) for (const [x, y] of p[0]) { k[0] = Math.min(k[0], x); k[1] = Math.min(k[1], y); k[2] = Math.max(k[2], x); k[3] = Math.max(k[3], y); } return k; };
/** Titik yang pasti di dalam bagian terluas: tengah ruas terpanjang dari beberapa garis mendatar. */
export function tengah(P) {
  const p = [...P].sort((a, b) => luas(b[0]) - luas(a[0]))[0], [, y0, , y1] = kotakPeta([p]); let B = null;
  for (let k = 3; k < 12; k++) { const y = y0 + (y1 - y0) * k / 14, X = []; for (const R of p) for (let i = 0, j = R.length - 1; i < R.length; j = i++) { const [a, b] = R[i], [c, d] = R[j]; if ((b > y) !== (d > y)) X.push((c - a) * (y - b) / (d - b) + a); } X.sort((m, n) => m - n); for (let i = 0; i + 1 < X.length; i += 2) if (!B || X[i + 1] - X[i] > B[2]) B = [(X[i] + X[i + 1]) / 2, y, X[i + 1] - X[i]]; }
  return B ? [B[0], B[1]] : p[0][0];
}
