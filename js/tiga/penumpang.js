// Nasi yang benar-benar berbutir.
import { T } from './panggung.js';
import { tekstur } from './tekstur.js';

/** Sekepal nasi berbutir. r: jari-jari kepalan, butir: panjang satu butir, padat 0 sampai 1 membuatnya makin lumat. */
const BUTIR = new T.SphereGeometry(1, 9, 7).scale(0.42, 0.42, 1);
export function nasi(r, benih = 1, warna = '#FFF9EA', butir = 0.13) {
  const n = Math.min(170, Math.max(14, Math.round((r / butir) ** 2 * 17))), m = new T.MeshPhysicalMaterial({ color: warna, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.3, envMapIntensity: 0.3, emissive: warna, emissiveIntensity: 0.06 }), I = new T.InstancedMesh(BUTIR, m, n), M = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), w = new T.Color(), a = (k) => { const s = Math.sin(benih * 91.7 + k * 12.9898) * 43758.5453; return s - Math.floor(s); };
  for (let i = 0; i < n; i++) { const y = 1 - ((i + 0.5) / n) * 2, k = Math.sqrt(1 - y * y), f = i * 2.39996 + benih, d = r * (0.72 + a(i) * 0.3), s = butir * (0.85 + a(i + 500) * 0.35); q.setFromEuler(e.set(a(i + 90) * 6, a(i + 180) * 6, a(i + 270) * 6)); M.compose(new T.Vector3(Math.cos(f) * k * d, y * d * 0.85, Math.sin(f) * k * d), q, new T.Vector3(s, s, s)); I.setMatrixAt(i, M); I.setColorAt(i, w.setScalar(0.86 + a(i + 360) * 0.14)); }
  const inti = new T.Mesh(new T.SphereGeometry(r * 0.72, 18, 14).scale(1, 0.85, 1), new T.MeshPhysicalMaterial({ color: warna, roughness: 0.8 })); inti.material.color.multiplyScalar(0.72); I.add(inti); return I;
}
