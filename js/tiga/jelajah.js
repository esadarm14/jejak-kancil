// Kerangka lab tubuh: tubuh tembus pandang yang bisa diputar, nama organ, dan organ yang bisa dimasuki.
// Isi tiap lab (organ, ruang, tantangan) datang dari cerna.js dan darah.js.
import { $, $$ } from '../alat.js';
import { ikon } from '../gambar.js';
import { bunyi } from '../suara.js';
import { diamSaja } from '../gerak.js';
import { T, dunia } from './panggung.js';
import { U_TUBUH } from './tubuh.js';
import { masuk } from './dalam.js';
import { kapsul } from './reaksi.js';
import { guru, ketKosong, terangkan } from './guru.js';
import { SUAP } from '../lab/naskah.js';
import { hentikan, lamaSuara, sedangBicara, siapkanSuara } from '../suara-guru.js';
import { tanda } from './ruang.js';
import { kancil } from '../gambar.js';
import { catatBintang, punyaBintang } from '../simpan.js';
import { GAMBAR_BINTANG } from '../lab/semua.js';

export function jelajah(p, X) {
  const { ORGAN, RUANG } = X, N = { pilih: null, ruang: null, tujuan: null, nama: false, alur: Boolean(X.alurAwal), kuis: false, sibuk: false, beres: {}, siapMasuk: true };
  p.innerHTML = `<div class="nama-nama"><svg aria-hidden="true"></svg>${Object.entries(ORGAN).map(([id, o]) => `<button type="button" class="nama3" data-organ="${id}" hidden>${o.nama}</button>`).join('')}</div>
<div class="kartu3 kartu-organ" data-kartu hidden></div>
<div class="alat3" data-luar>${X.alat}<div class="deret3"><button type="button" data-a="nama" aria-pressed="false">Nama organ</button><button type="button" data-a="alur" aria-pressed="false">${X.namaAlur}</button><button type="button" data-a="semua">Lihat semua</button></div><button type="button" class="tb kecil" data-a="lagi" hidden></button></div>
<div class="alat3 alat-dalam" data-dalam hidden><p class="nama-ruang"><b data-nama-ruang></b><span data-hitung></span></p><div class="bar3"><i></i></div><p class="sari3" data-sari hidden></p><button type="button" class="tb kecil" data-a="bantu"></button><button type="button" class="tb kedua kecil" data-a="keluar">Keluar organ</button></div><div class="kapsul3" hidden></div><div class="tirai3"></div>`;
  const v = new T.Vector3(); let R = null, hidup = true, G = null, jalan = null, tunjuk = [];
  const tegak = () => p.clientWidth < p.clientHeight * 0.8, PUSAT = new T.Vector3(0, tegak() ? 0.5 : 1.15, 0), JAUH = () => (tegak() ? 16.6 : 14), W = dunia(p, { label: X.label, fov: 30, paparan: 0.86, lebarAcuan: 0.62, kamera: { th: 0, ph: 1.5, r: JAUH(), pusat: PUSAT, minR: 3, maksR: 20, minPh: 0.7, maksPh: 2.2 }, langkah }), { S } = W, el = W.el;
  // Latar: laguna senja dengan titik cahaya melayang
  S.add(new T.Mesh(new T.SphereGeometry(60, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;void main(){float y=normalize(d).y;vec3 c=mix(vec3(.93,.42,.3),vec3(.03,.35,.42),smoothstep(-.32,.04,y));c=mix(c,vec3(.01,.13,.22),smoothstep(-.02,.34,y));gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' })));
  { const n = 130, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([(Math.random() - 0.5) * 16, (Math.random() - 0.5) * 12, -2 - Math.random() * 8], i * 3); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); S.add(new T.Points(g, new T.PointsMaterial({ color: '#BFFBF2', size: 0.045, transparent: true, opacity: 0.6, depthWrite: false }))); }
  const B = X.buat({ W, N, p, masuk: (id) => (N.saatMasuk ? N.saatMasuk(id) : keDalam(id)), tulis: () => tulis() }); S.add(B.G, new T.HemisphereLight('#D6F6FF', '#C4583A', 0.6)); const surya = new T.DirectionalLight('#FFF0DA', 1.9), tepi = new T.DirectionalLight('#7FF0FF', 1.2); surya.position.set(-3, 5, 6); tepi.position.set(4, 1, -5); S.add(surya, tepi);
  const tirai = $('.tirai3', p), kartu = $('[data-kartu]', p), svg = $('.nama-nama svg', p), nama = $$('.nama3', p).map((b) => ({ b, id: b.dataset.organ, o: ORGAN[b.dataset.organ], w: 0, garis: svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'path')), titik: svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'circle')) }));
  const ubah = () => p.dispatchEvent(new CustomEvent('lab-ubah'));
  const tulis = () => {
    $('[data-luar]', p).hidden = Boolean(N.ruang) || N.jalur !== undefined && N.jalur !== null; p.toggleAttribute('data-berguru', Boolean(N.guru)); $('.kapsul3', p).hidden = !(N.guru && N.ruang); $('[data-dalam]', p).hidden = !N.ruang; p.toggleAttribute('data-ruang', Boolean(N.ruang)); p.toggleAttribute('data-bernama', N.nama || Boolean(N.pilih) || Boolean(N.jalur));
    $('[data-a=nama]', p).setAttribute('aria-pressed', N.nama); $('[data-a=alur]', p).setAttribute('aria-pressed', N.alur); const lg = $('[data-a=lagi]', p); lg.hidden = !N.tujuan || !(N.siapMasuk || N.bolehMasuk); if (N.tujuan) lg.textContent = `Masuk ke ${ORGAN[N.tujuan].nama.toLowerCase()}`; B.tulis?.();
    const o = ORGAN[N.pilih]; kartu.hidden = !o || Boolean(N.ruang) || N.kuis || Boolean(N.jalur);
    if (o) kartu.innerHTML = `<button type="button" class="tutup3" data-a="tutup" aria-label="Tutup">${ikon('tutup', 22)}</button><b>${o.nama}</b><p>${o.tugas}</p>${o.lama ? `<span>Lamanya ${o.lama}</span>` : ''}${RUANG[N.pilih] ? `<button type="button" class="tb kecil" data-masuk="${N.pilih}">Masuk ke sini</button>` : ''}`;
    for (const [id, a] of Object.entries(B.organ)) for (const x of a) x.tuju = id === N.pilih ? 0.75 : 0;
    W.label(N.ruang ? RUANG[N.ruang].nama : `${X.label}.${o ? ` Terpilih: ${o.nama}.` : ''}`); W.minta();
  };
  const semua = () => { PUSAT.y = tegak() ? 0.5 : 1.15; Object.assign(W.K, { r: JAUH(), ph: 1.5 }); W.K.pusat.copy(PUSAT); W.K.th = Math.round(W.K.th / (Math.PI * 2)) * Math.PI * 2; W.minta(); };
  const pilih = (id, dekat = true) => { N.pilih = N.pilih === id && !N.kuis ? null : id; if (N.pilih) { bunyi.petik(); if (dekat && !N.kuis) { W.K.pusat.set(...ORGAN[id].letak).multiplyScalar(0.85); W.K.r = Math.min(W.K.r, 8); } } tulis(); if (N.pilih) ubah(); };
  // Masuk dan keluar organ
  const tukar = (f) => { N.sibuk = true; tirai.classList.add('tutup'); setTimeout(() => { if (!hidup) return; f(); tirai.classList.remove('tutup'); setTimeout(() => { N.sibuk = false; }, 200); W.minta(); }, diamSaja() ? 30 : 420); };
  const lepasRuang = () => { tunjukkan([]); W.adegan = null; R?.bersih(); R = null; N.ruang = null; };
  const hitung = (n) => { const r = RUANG[N.ruang]; $('[data-hitung]', p).textContent = n >= r.perlu ? 'selesai' : `${n} dari ${r.perlu}`; $('.bar3 i', p).style.width = `${(n / r.perlu) * 100}%`; };
  const tunjukkan = (T2) => { tunjuk.forEach((q) => q.t.buang()); tunjuk = T2.map(([k, l]) => ({ k, l, t: tanda(p, l) })); };
  const keDalam = (id, sesudah) => { if (N.ruang === id && !R?.tamat() && !sesudah) return; B.batal?.(); tukar(() => { lepasRuang(); N.ruang = id; N.pilih = null; N.siapMasuk = true; const aksi = sesudah && X.PELAJARAN[id].langkah.find((s) => s.aksi && !s.mode); N.jalur = null; R = masuk(id, { pelajaran: Boolean(sesudah), ruang: aksi ? { ...RUANG[id], perlu: aksi.perlu } : RUANG[id], bangun: X.bangun?.[id], warna: X.warna?.(N), env: S.environment, maju: (n) => (G ? G.hitung() : hitung(n)), usai: () => { N.beres[id] = true; W.terus(); setTimeout(() => { if (hidup) ubah(); }, 500); } }); const b = el.getBoundingClientRect(); R.ukuran(b.width, b.height); W.adegan = R; $('[data-nama-ruang]', p).textContent = RUANG[id].nama; $('[data-a=bantu]', p).textContent = RUANG[id].aksi; { const s = $('[data-sari]', p), k = RUANG[id].kunci; s.hidden = !k || Boolean(sesudah && RUANG[id].tanpaKunci); s.innerHTML = (k || []).map(([n, w]) => `<span><i style="background:${w}"></i>${n}</span>`).join(''); } hitung(0); tulis(); bunyi[RUANG[id].bunyi || 'glek'](); sesudah?.(); }); };
  const keLuar = () => { if (!N.ruang) return; tukar(() => { lepasRuang(); semua(); tulis(); }); };
  W.ukuran = (a, b) => R?.ukuran(a, b);
  // Sentuhan: seret untuk melihat, ketuk untuk memilih atau membantu
  let turun = null; W.tangkap = { turun: (e) => { turun = { x: e.clientX, y: e.clientY, j: 0, t: performance.now() }; }, gerak: (e, dx, dy) => { if (turun) turun.j += Math.abs(dx) + Math.abs(dy); if (!R) return false; R.putar(dx, dy); W.minta(); return true; }, naik: (e) => { const q = turun; turun = null; if (!q || q.j > 12 || performance.now() - q.t > 700 || N.sibuk) return; if (R) { R.ketuk(e, el); W.terus(); return; } if (B.sibuk?.()) return; const k = W.sinar(e, B.sentuh); if (k) pilih(k.object.userData.id); else if (N.pilih) { N.pilih = null; tulis(); } } };
  p.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !p.contains(b)) return; const d = b.dataset;
    if (d.organ) pilih(d.organ); else if (B.klik?.(d)) return; else if (d.masuk) keDalam(d.masuk); else if (d.a === 'nama') { N.nama = !N.nama; tulis(); } else if (d.a === 'alur') { N.alur = !N.alur; tulis(); } else if (d.a === 'semua') { N.pilih = null; semua(); tulis(); } else if (d.a === 'lagi') keDalam(N.tujuan); else if (d.a === 'tutup') { N.pilih = null; tulis(); } else if (d.a === 'bantu') { if (!N.sibuk) R?.bantu(); W.minta(); } else if (d.a === 'keluar') keLuar(); });

  // Nama organ dengan garis penunjuk, disusun di kiri dan kanan supaya tidak bertumpuk
  let batas = null, umur = 0; const susun = () => {
    const l = el.clientWidth, t = el.clientHeight, sempit = l < 961; if (!batas || --umur < 0) { umur = 25; const a = el.getBoundingClientRect(), k = (s, r = document) => { const x = s && r.querySelector(s); return x && !x.hidden && x.offsetParent !== null ? x.getBoundingClientRect() : null; }, pd = k('.pandu3'), at = k('[data-luar]', p), kt = k('[data-kartu]', p); batas = { atas: sempit ? (at ? at.bottom - a.top + 30 : 180) : 96, kiri: (pd ? pd.top - a.top : t) - 26, kanan: sempit ? (pd ? pd.top - a.top : t) - 26 : (at ? at.top - a.top : t) - 26, kartu: kt ? kt.left - a.left : null, kartuBawah: kt ? kt.bottom - a.top : 0 }; }
    const cx = v.copy(W.kini.pusat).project(W.C).x, u = Math.cos(W.kini.th) >= 0 ? 1 : -1, fx = new T.Vector3(Math.cos(W.kini.th), 0, -Math.sin(W.kini.th)).multiplyScalar(1.2).add(W.kini.pusat).project(W.C).x, bh = (Math.abs(fx - cx) / 2) * l, mx = ((cx + 1) / 2) * l, sisi = { '-1': [], 1: [] };
    for (const q of nama) { const tampil = !R && !B.sibuk?.() && (N.jalur ? N.jalur.includes(q.id) : N.pilih === q.id || (N.nama && !(sempit && N.pilih))); v.set(...q.o.letak).project(W.C); q.x = ((v.x + 1) / 2) * l; q.y = ((1 - v.y) / 2) * t; const ada = tampil && q.x > -20 && q.x < l + 20 && q.y > 40 && q.y < t; q.b.hidden = !ada; q.garis.style.display = q.titik.style.display = ada ? '' : 'none'; if (ada) { q.w ||= q.b.offsetWidth; sisi[q.o.sisi * u].push(q); } }
    for (const s of [-1, 1]) { const D = sisi[s].sort((a, b) => a.y - b.y), dasar = s < 0 ? batas.kiri : batas.kanan, jarak = Math.min(50, (dasar - batas.atas) / Math.max(1, D.length - 1)); let y = -999; const Y = D.map((q) => (y = Math.max(batas.atas, q.y, y + jarak))); for (let i = D.length - 1, b = dasar; i >= 0; i--) { Y[i] = Math.min(Y[i], b); b = Y[i] - jarak; }
      D.forEach((q, i) => { let x = s < 0 ? Math.max(8, mx - bh - 14 - q.w) : Math.min(l - 8 - q.w, mx + bh + 14); if (s > 0 && batas.kartu !== null && !sempit && Y[i] < batas.kartuBawah + 24) x = Math.min(x, batas.kartu - 10 - q.w); q.lx = q.lx === undefined ? x : q.lx + (x - q.lx) * 0.35; q.ly = q.ly === undefined ? Y[i] : q.ly + (Y[i] - q.ly) * 0.35; q.b.style.transform = `translate(${q.lx.toFixed(1)}px, ${q.ly.toFixed(1)}px) translateY(-50%)`; const px = s < 0 ? q.lx + q.w : q.lx; q.garis.setAttribute('d', `M${px.toFixed(1)} ${q.ly.toFixed(1)}L${q.x.toFixed(1)} ${q.y.toFixed(1)}`); q.titik.setAttribute('cx', q.x.toFixed(1)); q.titik.setAttribute('cy', q.y.toFixed(1)); q.b.setAttribute('aria-pressed', N.pilih === q.id); }); }
  };
  function langkah(dt, t) {
    if (R) { R.maju(dt, t); const lain = []; for (const q of tunjuk) { const f = R.titik(q.k), l = q.l || R.namaLup()[{ zat: 'labelZat', enzim: 'labelEnzim', hasil: 'labelHasil' }[q.k]] || ''; if (q.t.el.textContent !== l) q.t.el.textContent = l; const o = f?.(v); if (o) q.t.pada(o, R.C, !N.sibuk, lain); else q.t.el.hidden = true; } return; }
    if (jalan) { jalan.t = Math.min(1, jalan.t + dt / (diamSaja() ? 0.3 : jalan.lama)); W.terus(); const k = jalan.t * jalan.t * (3 - 2 * jalan.t); B.jalan(jalan.dari, jalan.ke, k, kaps.position); kaps.position.y += B.G.position.y; B.jalan(jalan.dari, jalan.ke, Math.min(1, k + 0.02), v); v.sub(kaps.position); if (v.lengthSq() > 1e-6) kaps.quaternion.slerp(putar.setFromUnitVectors(ATAS, v.normalize()), Math.min(1, dt * 6)); W.K.pusat.copy(kaps.position).multiplyScalar(0.8); if (jalan.t >= 1 && !N.sibuk && (!sedangBicara() || performance.now() > jalan.batas)) { const f = jalan.f; jalan = null; f(); } }
    kaps.visible = Boolean(jalan);
    U_TUBUH.uT.value = t; for (const a of Object.values(B.organ)) for (const x of a) { const k = (x.tuju || 0) * (0.8 + 0.2 * Math.sin(t * 4)); x.u.uN.value += (k - x.u.uN.value) * Math.min(1, dt * 8); }
    const kd = t % 4.3; for (const m of B.mata) m.scale.y = kd > 4.12 ? 0.12 : 1;
    B.G.position.y = Math.sin(t * 1.5) * 0.012; B.langkah(dt, t);
    susun();
  }
  const kaps = kapsul(), putar = new T.Quaternion(), ATAS = new T.Vector3(0, 1, 0), pin = document.createElement('div'); kaps.scale.setScalar(0.72); kaps.visible = false; S.add(kaps); pin.className = 'pin3 pin-kapsul'; pin.innerHTML = `<span>${kancil('halo')}</span>`; W.titik(pin, (o) => o.copy(kaps.position).add(v.set(0, 0.04, 0)), () => Boolean(jalan)); tulis();
  // Pelajaran satu organ: kapsul berjalan dari organ sebelumnya, masuk, lalu Kancil menerangkan langkah demi langkah.
  const URUT = Object.keys(X.PELAJARAN), belajar = (id) => ({ teks: X.PELAJARAN[id].nama, nama: X.PELAJARAN[id].nama, guru: (kotak, selesai) => {
    const P = X.PELAJARAN[id], dari = URUT[URUT.indexOf(id) - 1]; let batal = false; Object.assign(N, { guru: true, kuis: false, pilih: null, tujuan: null, nama: false, alur: Boolean(X.alurAwal) });
    const K = { langkah: (s, aktif) => { if (s.luar || !R) return; tunjukkan(s.tunjuk || []); if (s.mode) { if (aktif) R.kaca(s.mode); } else R.kaca(null); R.mode(aktif && s.aksi && !s.mode ? 'utama' : null); W.minta(); }, jalan: () => { if (!N.sibuk) R?.bantu(); W.minta(); }, ulang: (s) => { if (s.mode) R.kaca(null); }, selesai: () => { R?.akhiri(); tunjukkan([]); G = null; if (RUANG[id]) hadiah(id); selesai(); } };
    const ajar = (L) => { if (batal || !hidup) return; const E = L.filter((s) => s.lebih), inti = E.length ? L.filter((s) => !s.lebih) : L; if (!E.length) { G = guru(kotak, P.nama, L, K); return; }
      // Langkah inti dulu. Pendalaman berakhir dengan tombol yang sama seperti langkah inti terakhir.
      const dalami = () => { G?.tutup(); G = guru(kotak, P.nama, E.map((s, i) => ({ ...s, lanjut: i === E.length - 1 ? inti.at(-1).lanjut : s.lanjut })), K); }; G = guru(kotak, P.nama, inti, { ...K, lebih: dalami }); };
    const awal = P.langkah.filter((s) => s.luar), isi = P.langkah.filter((s) => !s.luar), keRuang = () => { if (!batal) keDalam(id, () => ajar(isi)); };
    const berangkat = () => { N.jalur = [dari, id]; tulis(); N.nama = false; Object.assign(W.K, { r: tegak() ? 10 : 7.5, ph: 1.5 }); W.K.pusat.copy(B.jalan(dari, id, 0, v)).multiplyScalar(0.8); jalan = { dari, ke: id, t: 0, lama: Math.min(10, Math.max(4.2, lamaSuara(P.jalan) - 0.6)), batas: performance.now() + 12000, f: () => { N.jalur = null; if (RUANG[id]) keRuang(); else { if (X.petaAkhir) N.nama = N.alur = true; semua(); tulis(); ajar(isi); } } }; };
    if (awal.length) { if (N.ruang) keLuar(); else { semua(); tulis(); } G = guru(kotak, 'Mulai', awal, { ...K, selesai: () => { G = null; if (!B.makan) return keRuang(); N.saatMasuk = keRuang; kotak.innerHTML = ketKosong(P.nama, SUAP); terangkan(kotak, SUAP); if (N.sibuk) setTimeout(() => { if (!batal) B.makan(); }, 700); else B.makan(); } }); if (B.makan) siapkanSuara([SUAP]); }
    else { kotak.innerHTML = ketKosong(P.nama, P.jalan); terangkan(kotak, P.jalan); siapkanSuara([isi[0].teks]); if (dari && B.jalan) { if (N.ruang) tukar(() => { lepasRuang(); berangkat(); }); else berangkat(); } else keRuang(); }
    return () => { batal = true; jalan = null; B.batal?.(); hentikan(); N.jalur = null; N.saatMasuk = null; G?.tutup(); G = null; tunjukkan([]); };
  } });
  // Satu bintang untuk tiap organ yang selesai. Bintangnya tersimpan, perayaannya muncul lagi di setiap putaran baru.
  const dirayakan = new Set(), dapat = (id) => punyaBintang(X.bintang, id), BINTANG = Object.keys(RUANG).filter((id) => X.PELAJARAN[id]), rak = document.createElement('div'); rak.className = 'bintang3'; rak.hidden = !X.bintang; rak.setAttribute('role', 'img'); p.append(rak);
  const GB = GAMBAR_BINTANG;
  const tulisRak = () => { rak.innerHTML = BINTANG.map((id) => `<i class="${dapat(id) ? 'dapat' : ''}">${GB}</i>`).join(''); rak.setAttribute('aria-label', `${BINTANG.filter(dapat).length} dari ${BINTANG.length} bintang`); }; tulisRak();
  function hadiah(id) { if (!X.bintang) return; const baru = catatBintang(X.bintang, id); if (!baru && dirayakan.has(id)) return; dirayakan.add(id); tulisRak(); bunyi.benar(); if (diamSaja()) return; const f = document.createElement('div'); f.className = 'hadiah3'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = `<b>${GB}</b>${Array.from({ length: 12 }, (_, i) => `<i style="--a:${i * 30}deg;--j:${i % 2 ? 150 : 110}px">${GB}</i>`).join('')}`; p.append(f); setTimeout(() => f.remove(), 1700); }
  const kuis = ({ organ, teks, kata }) => ({ teks, oto: true, bisik: true, tunda: 350, siap: () => { N.guru = false; N.tujuan = null; N.kuis = true; N.pilih = null; N.nama = false; if (N.ruang) keLuar(); else { semua(); tulis(); } }, cek: () => (!N.pilih ? '' : organ.some(([o]) => o === N.pilih) ? { kata: `Itu ${ORGAN[N.pilih].nama.toLowerCase()}. ${kata}` } : `Itu ${ORGAN[N.pilih].nama.toLowerCase()}. Coba cari organ yang lain.`) });
  return {
    bersih: () => { hidup = false; lepasRuang(); W.bersih(); }, zum: W.dekat, dunia: W, pilih, keDalam, keadaan: N,
    siap: () => { dirayakan.clear(); tulisRak(); Object.assign(N, { guru: false, jalur: null, pilih: null, kuis: false, nama: false, alur: Boolean(X.alurAwal), beres: {}, tujuan: X.awal, siapMasuk: true }); if (X.bukaAwal) N.bolehMasuk = true; if (N.ruang) keLuar(); else { semua(); tulis(); } },
    bebas: () => { Object.assign(N, { guru: false, jalur: null, kuis: false, nama: true, alur: true, pilih: null, tujuan: null, siapMasuk: true }); if (!N.ruang) semua(); tulis(); }, akhir: 'Sekarang ketuk organ mana saja, lalu masuk dan jelajahi sesukamu.', tamat: X.tamat,
    tugas: X.tugas(belajar, kuis),
  };
}
