// Perahu batok kelapa berisi Kancil yang ikut di dalam organ, dan nasi yang benar-benar berbutir.
import { T } from './panggung.js';
import { kancil3 } from './kelas.js';
import { tekstur } from './tekstur.js';

/** Perahu batok kelapa bergelembung, berbaling-baling daun. Dipasang pada kamera supaya selalu terlihat dan memberi ukuran pada ruang organ. */
export function kapsulKancil() {
  const g = new T.Group(), batok = tekstur(new T.MeshPhysicalMaterial({ color: '#7A4520', roughness: 0.55, clearcoat: 0.35 }), 'serat', { skala: 2.2, timbul: 0.5, belang: 0.5 }), daging = new T.MeshPhysicalMaterial({ color: '#FFF4DC', roughness: 0.5 }), daun = new T.MeshPhysicalMaterial({ color: '#4FAE3A', roughness: 0.45, clearcoat: 0.5, side: T.DoubleSide });
  const mangkuk = new T.Mesh(new T.SphereGeometry(0.5, 40, 20, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), batok), bibir = new T.Mesh(new T.TorusGeometry(0.475, 0.035, 14, 56).rotateX(Math.PI / 2), daging), lantai = new T.Mesh(new T.CylinderGeometry(0.45, 0.45, 0.02, 40), daging); bibir.position.y = -0.08; lantai.position.y = -0.14;
  const kaca = new T.Mesh(new T.SphereGeometry(0.5, 40, 28), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n,v;void main(){float f=pow(1.-max(0.,dot(n,v)),3.),k=smoothstep(.975,.99,dot(n,normalize(vec3(-.5,.62,.6))));gl_FragColor=vec4(mix(vec3(.78,.96,1.),vec3(1.),k),.03+f*.5+k*.7);}' })); kaca.renderOrder = 8;
  const baling = new T.Group(); baling.position.y = 0.55; for (let i = 0; i < 3; i++) { const d = new T.Mesh(new T.SphereGeometry(0.17, 20, 10).scale(1, 0.08, 0.36).translate(0.18, 0, 0), daun), q = new T.Group(); d.rotation.x = 0.35; q.rotation.y = i * Math.PI * 2 / 3; q.add(d); baling.add(q); } baling.add(new T.Mesh(new T.SphereGeometry(0.045, 16, 12), batok));
  const k = kancil3(0.47, { warna: '#B8621F', jambul: '#7A3510' }); k.position.y = -0.14; k.rotation.y = 0.35; k.traverse((o) => { o.castShadow = o.receiveShadow = false; }); g.add(mangkuk, bibir, lantai, k, kaca, baling);
  return { g, kancil: k, langkah(t) { k.hidup(t); g.position.y = g.userData.y + Math.sin(t * 1.5) * 0.03; g.rotation.z = Math.sin(t * 1.1) * 0.06; baling.rotation.y = t * 7; } };
}

/** Sekepal nasi berbutir. r: jari-jari kepalan, butir: panjang satu butir, padat 0 sampai 1 membuatnya makin lumat. */
const BUTIR = new T.SphereGeometry(1, 9, 7).scale(0.42, 0.42, 1);
export function nasi(r, benih = 1, warna = '#FFF9EA', butir = 0.13) {
  const n = Math.min(170, Math.max(14, Math.round((r / butir) ** 2 * 17))), m = new T.MeshPhysicalMaterial({ color: warna, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.3, envMapIntensity: 0.3, emissive: warna, emissiveIntensity: 0.06 }), I = new T.InstancedMesh(BUTIR, m, n), M = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), w = new T.Color(), a = (k) => { const s = Math.sin(benih * 91.7 + k * 12.9898) * 43758.5453; return s - Math.floor(s); };
  for (let i = 0; i < n; i++) { const y = 1 - ((i + 0.5) / n) * 2, k = Math.sqrt(1 - y * y), f = i * 2.39996 + benih, d = r * (0.72 + a(i) * 0.3), s = butir * (0.85 + a(i + 500) * 0.35); q.setFromEuler(e.set(a(i + 90) * 6, a(i + 180) * 6, a(i + 270) * 6)); M.compose(new T.Vector3(Math.cos(f) * k * d, y * d * 0.85, Math.sin(f) * k * d), q, new T.Vector3(s, s, s)); I.setMatrixAt(i, M); I.setColorAt(i, w.setScalar(0.86 + a(i + 360) * 0.14)); }
  const inti = new T.Mesh(new T.SphereGeometry(r * 0.72, 18, 14).scale(1, 0.85, 1), new T.MeshPhysicalMaterial({ color: warna, roughness: 0.8 })); inti.material.color.multiplyScalar(0.72); I.add(inti); return I;
}
