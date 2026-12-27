// Pembuat bentuk organik: permukaan halus dari fungsi jarak, dan tabung berlekuk di sepanjang jalur.
import { T } from './panggung.js';

/** Gabungan dua fungsi jarak dengan sambungan halus selebar k. */
export const lebur = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
export const telur = (x, y, z, c, r) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k0 = Math.hypot(a, b, d), k1 = Math.hypot(a / r[0], b / r[1], d / r[2]); return k1 < 1e-6 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1; };
export const ruas = (x, y, z, a, b, r1, r2 = r1) => { const u = b[0] - a[0], v = b[1] - a[1], w = b[2] - a[2], p = x - a[0], q = y - a[1], s = z - a[2], t = Math.max(0, Math.min(1, (p * u + q * v + s * w) / (u * u + v * v + w * w))); return Math.hypot(p - u * t, q - v * t, s - w * t) - (r1 + (r2 - r1) * t); };

/** Permukaan f = 0 di dalam kotak min..maks, dengan sel sebesar h. */
export function jaring(f, min, maks, h) {
  const n = [0, 1, 2].map((i) => Math.ceil((maks[i] - min[i]) / h) + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[id(i, j, k)] = f(min[0] + i * h, min[1] + j * h, min[2] + k * h);
  const nomor = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [], sisi = [];
  for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) sisi.push([a, a | b]);
  const sudut = (i, j, k, c) => V[id(i + (c & 1), j + ((c >> 1) & 1), k + ((c >> 2) & 1))];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let x = 0, y = 0, z = 0, m = 0;
    for (const [a, b] of sisi) { const u = sudut(i, j, k, a), v = sudut(i, j, k, b); if (u < 0 === v < 0) continue; const t = u / (u - v); x += (a & 1) + t * ((b & 1) - (a & 1)); y += ((a >> 1) & 1) + t * (((b >> 1) & 1) - ((a >> 1) & 1)); z += ((a >> 2) & 1) + t * (((b >> 2) & 1) - ((a >> 2) & 1)); m++; }
    if (m) { nomor[id(i, j, k)] = P.length / 3; P.push(min[0] + (i + x / m) * h, min[1] + (j + y / m) * h, min[2] + (k + z / m) * h); }
  }
  const segi = (a, b, c, d, balik) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (balik) I.push(a, c, b, a, d, c); else I.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const o = V[id(i, j, k)] < 0, q = (a, b, c) => nomor[id(i - a, j - b, k - c)];
    if (o !== V[id(i + 1, j, k)] < 0) segi(q(0, 1, 1), q(0, 0, 1), q(0, 0, 0), q(0, 1, 0), !o);
    if (o !== V[id(i, j + 1, k)] < 0) segi(q(1, 0, 1), q(1, 0, 0), q(0, 0, 0), q(0, 0, 1), !o);
    if (o !== V[id(i, j, k + 1)] < 0) segi(q(1, 1, 0), q(0, 1, 0), q(0, 0, 0), q(1, 0, 0), !o);
  }
  const N = new Float32Array(P.length), e = h * 0.35;
  for (let i = 0; i < P.length; i += 3) { const [x, y, z] = [P[i], P[i + 1], P[i + 2]], a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, c) || 1; N[i] = a / l; N[i + 1] = b / l; N[i + 2] = c / l; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setIndex(new T.BufferAttribute(new Uint32Array(I), 1)); return g;
}

/** Tabung mengikuti kurva. jari(s, sudut) memberi jari-jari; atribut aS berisi jarak dari pangkal. */
export function tabung(kurva, panjangRuas, sekeliling, jari) {
  const L = kurva.getLength(), n = panjangRuas, F = kurva.computeFrenetFrames(n, false), P = [], N = [], S = [], I = [], c = new T.Vector3(), p = new T.Vector3(), m = new T.Vector3();
  for (let i = 0; i <= n; i++) { const s = i / n; kurva.getPointAt(s, c); for (let j = 0; j <= sekeliling; j++) { const a = (j / sekeliling) * Math.PI * 2; m.set(0, 0, 0).addScaledVector(F.normals[i], Math.cos(a)).addScaledVector(F.binormals[i], Math.sin(a)); p.copy(c).addScaledVector(m, jari(s * L, a, s)); P.push(p.x, p.y, p.z); N.push(m.x, m.y, m.z); S.push(s * L); if (i < n && j < sekeliling) { const q = i * (sekeliling + 1) + j, r = q + sekeliling + 1; I.push(q, q + 1, r, r, q + 1, r + 1); } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(N), 3)); g.setAttribute('aS', new T.BufferAttribute(new Float32Array(S), 1)); g.setIndex(I); g.computeVertexNormals();
  // Rapikan jahitan di sudut 0 dan 360 derajat
  const q = g.attributes.normal; for (let i = 0; i <= n; i++) { const a = i * (sekeliling + 1), b = a + sekeliling; m.set(q.getX(a) + q.getX(b), q.getY(a) + q.getY(b), q.getZ(a) + q.getZ(b)).normalize(); q.setXYZ(a, m.x, m.y, m.z); q.setXYZ(b, m.x, m.y, m.z); }
  return g;
}
