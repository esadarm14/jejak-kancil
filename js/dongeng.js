// Pembuka beranda: dongeng Kancil dan Buaya. Tiap punggung buaya adalah satu langkah dari 72 − 38.
import { $, $$ } from './alat.js';
import { kancil } from './gambar.js';
import { palem, pantai } from './adegan.js';
import { diamSaja, pantau, saatGerak } from './gerak.js';
import { pasangLaut } from './laut.js';

const HURUF = 'font-family="Grandstander,sans-serif" font-weight="800" text-anchor="middle"';
// Tempat berpijak: x, y kaki, dan besar tubuh. Yang jauh lebih kecil.
const PIJAK = { awal: [168, 520, 0.76], a: [316, 541, 0.74], salah: [470, 440, 0.55], b: [500, 562, 0.77], c: [668, 524, 0.72], tujuan: [706, 440, 0.64] };

const buaya = (nama, s, balik = 1) => { const [x, y, u] = PIJAK[nama]; return `<g transform="translate(${x + 14 * balik} ${y + 2}) scale(${s * balik} ${s})"><g class="d-buaya" data-buaya="${nama}" style="--t:${(x % 7) * -0.4}s"><g class="d-apung">
<ellipse cx="0" cy="26" rx="118" ry="17" fill="#045062" opacity=".32"/><path class="d-ekor" d="M-58 14Q-92 14-122-16-116 22-70 28z" fill="#3E7F38"/>
<path d="M-84 26Q-86 0-50-3 0-9 44-1L48 26z" fill="#62A948"/><path d="M-84 26Q-60 12 0 13T48 12L48 26z" fill="#3E7F38"/><path d="M-70 4l9-13 8 11 9-14 9 12 9-14 9 13 9-13 9 13 9-12 8 13z" fill="#3E7F38"/>
<path d="M34 12L98 14Q104 26 88 28L34 28z" fill="#3E7F38"/><path d="M40 11h56l-2 7H40z" fill="#8E2A1B"/><path d="M58 18l4-7 4 7zM74 18l4-7 4 7z" fill="#fff"/>
<g class="d-rahang"><path d="M30 14Q32-4 42-8 46-21 58-20 69-19 69-6L90-3Q106-2 104 13z" fill="#75BC57"/><path d="M36 13Q60 6 104 9L104 13z" fill="#4C9140"/><path d="M50 13l4 7 4-7zM66 13l4 7 4-7zM82 13l4 7 4-7zM95 13l3 6 3-6z" fill="#fff"/><circle cx="96" cy="0" r="3" fill="#2B5E2A"/><circle cx="56" cy="-10" r="8.500" fill="#fff"/><circle class="d-bola" cx="58" cy="-9" r="4.600" fill="#1F120C"/><circle cx="56" cy="-11.500" r="1.600" fill="#fff"/><path d="M46-15q9-9 20-2" stroke="#3E7F38" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<path d="M-108 26q9-8 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0" stroke="#E6FBF7" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/></g></g></g>`; };
const awan = (x, y, s, d) => `<svg class="awan" style="left:${x}%;top:${y}%;width:${s}px;--d:${d}s" viewBox="0 0 200 80"><path d="M30 74Q4 74 6 54 8 38 28 38 30 14 58 16 72-4 100 6 122 8 128 28 146 18 160 32 170 40 168 48 196 48 194 64 192 74 172 74z" fill="#fff"/><path d="M30 74Q4 74 6 54 20 66 60 62T130 60 194 60Q194 74 172 74z" fill="#D4EFEE"/></svg>`;
const camar = '<svg class="camar" viewBox="0 0 60 26"><path class="sayap" d="M4 14Q16 2 30 14 44 2 56 14" stroke="#12323B" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export const htmlDongeng = () => `<div class="langit" aria-hidden="true"><div class="surya"><i></i><b></b></div>${awan(33, 3, 150, -10)}${awan(50, 9, 220, -46)}${awan(74, 25, 150, -28)}<div class="kawanan">${camar}${camar}${camar}</div></div>
<div class="samudra" aria-hidden="true"><canvas></canvas><svg class="cakrawala" viewBox="0 0 1200 70" preserveAspectRatio="xMidYMax slice"><g transform="translate(400 0)"><path d="M60 70Q120 34 180 44 220 8 290 40 340 44 380 70z" fill="#5FB4AE"/><path d="M220 24Q250 12 290 40 340 44 380 70H250Q270 46 220 24z" fill="#4A9F9C"/></g><path d="M880 70Q930 44 980 50 1020 26 1070 52 1120 54 1150 70z" fill="#7CC5BC"/></svg>
<svg class="layar-jauh" viewBox="0 0 80 80"><path d="M38 60V8" stroke="#5E2F10" stroke-width="3"/><path d="M35 12Q14 34 14 54 26 50 35 53z" fill="#fff"/><path d="M41 8Q70 30 68 54 54 49 41 53z" fill="#D8402B"/><path d="M6 58Q40 68 74 56 70 72 60 74H20Q9 72 6 58z" fill="#8A4B20"/></svg>
<svg class="ikan-loncat" viewBox="0 0 64 64"><path d="M6 32Q22 10 44 28L58 16Q54 32 58 48L44 36Q22 54 6 32z" fill="#F28C28"/><path d="M6 32q20 10 38 4l14 12q-2-8-3-14l-9-1Q22 54 6 32z" fill="#C96510"/><circle cx="17" cy="29" r="4" fill="#fff"/><circle cx="16" cy="29" r="2.200" fill="#12323B"/></svg></div>
<svg class="adegan" viewBox="0 0 900 640" role="img" aria-label="Kancil menyeberang laut lewat punggung buaya untuk menghitung 72 kurang 38. Buaya yang salah langkah menyelam ke papan 46. Jalan yang benar sampai ke pulau berbendera 34.">
<g class="d-lapis" style="--j:-6"><g transform="translate(92 0)"><ellipse cx="528" cy="352" rx="92" ry="17" fill="#BFEBE4" opacity=".6"/><path d="M466 350l14-24 17-6 10 16 14-9 17 10 13-15 18 10 17 18z" fill="#6E8790"/><path d="M516 330l8-3 17 10 13-15 18 10 17 18h-62z" fill="#52697A"/><g class="d-papan46"><path d="M524 336V286" stroke="#5E2F10" stroke-width="6" stroke-linecap="round"/><rect x="482" y="244" width="86" height="46" rx="8" fill="#D8402B"/><path d="M482 278h86v4q0 8-8 8h-70q-8 0-8-8z" fill="#AE2D1C"/><text x="514" y="278" ${HURUF} font-size="30" fill="#fff">46</text><path d="M541 259l14 14M555 259l-14 14" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></g></g>
<g class="d-lapis" style="--j:-10">${pantai(766, 440, 124, 34)}<g transform="translate(-24 0)"><path d="M694 434q22-30 62-26 32-24 76-8 40 4 66 34 10 10-94 13T694 434z" fill="#2E9A57"/><path d="M800 398q16-4 32 2 40 4 66 34 6 8-42 10 2-32-56-46z" fill="#1F7A43"/></g>${palem(838, 432, 0.95, -1)}<path d="M786 428V236" stroke="#5E2F10" stroke-width="8" stroke-linecap="round"/><circle cx="786" cy="232" r="7" fill="#FFC62E"/>
<g class="d-bendera"><g class="d-kibar"><path d="M790 242h106q-14 29 0 58H790z" fill="#fff"/><path d="M790 242h30v58h-30z" fill="#1F8A4C"/><text x="854" y="285" ${HURUF} font-size="38" fill="#12323B">34</text><path d="M797 271l6 7 11-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g></g>
${buaya('salah', 0.62)}
<g class="d-lapis" style="--j:-20">${pantai(112, 526, 146, 38)}<path d="M8 520q30-30 90-26 80-6 118 24 8 14-104 14T8 520z" fill="#2E9A57"/><path d="M120 494q66 0 96 24 6 12-60 14 14-26-36-38z" fill="#1F7A43"/><path d="M34 520V420M104 520V420" stroke="#5E2F10" stroke-width="10" stroke-linecap="round"/><rect x="-6" y="368" width="150" height="72" rx="10" fill="#A46A34"/><path d="M-6 422h150v8q0 10-10 10H4q-10 0-10-10z" fill="#7E4B1E"/><path d="M4 384q66-8 130 0" stroke="#C08850" stroke-width="3" fill="none"/><text x="69" y="416" ${HURUF} font-size="33" fill="#fff">72 − 38</text></g>
${buaya('c', 0.86)}${buaya('a', 0.9)}${buaya('b', 0.98)}
<g class="d-cipratan">${[-40, -22, -6, 12, 28, 42].map((x, i) => `<path data-tetes="${x}" d="M0-12Q9 2 0 7-9 2 0-12z" fill="${i % 2 ? '#fff' : '#BFEBE4'}"/>`).join('')}</g>
<g class="d-kancil"><g class="d-jongkok"><g class="d-hadap">${[['halo', 'halo'], ['pikir', 'pikir'], ['sorak', 'sorak']].map(([p, k], i) => `<g data-pose="${p}"${i ? ' style="display:none"' : ''}>${kancil(k).replace('<svg ', '<svg x="-100" y="-286" width="200" height="300" ')}</g>`).join('')}</g></g></g>
<g class="d-balon"><g class="d-isi-balon"><path d="M-9-10L4 12 16-10z" fill="#fff"/><rect x="-60" y="-62" width="120" height="54" rx="20" fill="#fff"/><text y="-25" ${HURUF} font-size="29" fill="#12323B"></text></g></g></svg>`;

/** Menjalankan dongeng berulang selama terlihat. Diam di gambar akhir bila gerak dijeda sejak awal. */
export function pasangDongeng(el) {
  const svg = $('.adegan', el), K = $('.d-kancil', svg), J = $('.d-jongkok', svg), H = $('.d-hadap', svg), B = $('.d-balon', svg), I = $('.d-isi-balon', svg), bendera = $('.d-bendera', svg), papan = $('.d-papan46', svg), C = $('.d-cipratan', svg);
  const jalan = new Set(); let hidup = true, lihat = false, mulai = false, di = PIJAK.awal;
  const letak = ([x, y, s]) => `translate(${x}px, ${y}px) scale(${s})`;
  const main = (e, kf, o) => { const a = e.animate(kf, { fill: 'forwards', ...o }); jalan.add(a); if (!lihat || diamSaja()) a.pause(); return a.finished.finally(() => jalan.delete(a)); };
  const tunggu = (ms) => main(C, [{ opacity: 0 }, { opacity: 0 }], { duration: ms, fill: 'none' });
  const pose = (p) => $$('[data-pose]', svg).forEach((g) => { g.style.display = g.dataset.pose === p ? '' : 'none'; });
  const kata = (t, warna = '#12323B') => {
    if (!t) return main(I, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.3)', opacity: 0 }], { duration: 130 });
    const w = t.length * 15.5 + 44, x = Math.max(w / 2 + 6 - di[0], Math.min(0, 890 - w / 2 - di[0])), e = $('text', I), r = $('rect', I); e.textContent = t; e.setAttribute('fill', warna); e.setAttribute('x', x); r.setAttribute('width', w); r.setAttribute('x', x - w / 2);
    B.style.transform = `translate(${di[0]}px, ${di[1] - 262 * di[2] - 16}px)`; return main(I, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.08)', opacity: 1, offset: 0.7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, easing: 'ease-out' });
  };
  const jongkok = (kf, ms) => main(J, kf.map(([x, y]) => ({ transform: `scale(${x}, ${y})` })), { duration: ms, easing: 'ease-in-out' });
  const lompat = async (nama, tinggi = 120, ms = 620) => {
    const ke = PIJAK[nama], dari = di; H.style.transform = ke[0] < dari[0] ? 'scaleX(-1)' : '';
    await jongkok([[1, 1], [1.12, 0.84]], 150);
    const kf = Array.from({ length: 13 }, (_, i) => { const t = i / 12, l = (k) => dari[k] + (ke[k] - dari[k]) * t; return { transform: letak([l(0), l(1) - 4 * tinggi * t * (1 - t), l(2)]) }; });
    jongkok([[1.12, 0.84], [0.92, 1.1], [1, 1], [0.96, 1.05]], ms).catch(() => {}); await main(K, kf, { duration: ms }); di = ke;
    const b = $(`[data-buaya=${nama}]`, svg); if (b && nama !== 'salah') main(b, [{ transform: 'translateY(0)' }, { transform: 'translateY(13px)' }, { transform: 'translateY(-4px)' }, { transform: 'translateY(0)' }], { duration: 560, easing: 'ease-out', fill: 'none' }).catch(() => {});
    if (b) ciprat(ke[0], ke[1] + 22, 0.55); await jongkok([[0.96, 1.05], [1.14, 0.82], [0.97, 1.04], [1, 1]], 300); H.style.transform = '';
  };
  const ciprat = (x, y, s) => { C.style.transform = `translate(${x}px, ${y}px) scale(${s})`; C.style.opacity = 1; $$('path', C).forEach((p, i) => { const d = Number(p.dataset.tetes); main(p, [{ transform: `translate(${d}px, 0) scale(.4)`, opacity: 1 }, { transform: `translate(${d * 2.1}px, ${-70 - (i % 3) * 26}px) scale(1.3)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${d * 2.8}px, 16px) scale(.6)`, opacity: 0 }], { duration: 760, easing: 'ease-out' }).catch(() => {}); }); };
  const rahang = (nama) => main($(`[data-buaya=${nama}] .d-rahang`, svg), [0, -17, 0, -13, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 720, fill: 'none' }).catch(() => {});
  const awal = () => { di = PIJAK.awal; K.style.transform = letak(di); H.style.transform = ''; I.style.opacity = 0; bendera.style.transform = 'translateY(120px)'; bendera.style.opacity = 0; C.style.opacity = 0; };
  const akhir = () => { di = PIJAK.b; K.style.transform = letak(di); pose('halo'); I.style.opacity = 1; kataDiam('12 − 8 = 4'); };
  const kataDiam = (t) => { const w = t.length * 15.5 + 44, r = $('rect', I); $('text', I).textContent = t; r.setAttribute('width', w); r.setAttribute('x', -w / 2); B.style.transform = `translate(${di[0]}px, ${di[1] - 262 * di[2] - 16}px)`; };

  async function kisah() {
    while (hidup) {
      jalan.forEach((a) => a.cancel()); [K, J, I, bendera, papan, C, ...$$('.d-buaya', svg), ...$$('path', C)].forEach((e) => e.getAnimations?.().forEach((a) => { if (!(globalThis.CSSAnimation && a instanceof CSSAnimation)) a.cancel(); }));
      awal(); pose('pikir'); await main(K, [{ opacity: 0 }, { opacity: 1 }], { duration: 260, fill: 'none' }); await tunggu(500);
      await kata('2 dikurangi 8?'); await tunggu(1300); await kata(''); pose('halo'); await lompat('a'); await tunggu(150);
      await kata('Dibalik saja: 8 − 2'); await tunggu(1200); await kata(''); await lompat('salah', 90);
      // Salah langkah: buayanya menyelam, papannya bergoyang.
      const s = $('[data-buaya=salah]', svg); pose('pikir'); main(papan, [0, -9, 8, -6, 4, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 700, fill: 'none' }).catch(() => {}); kata('Lho, buntu!', '#B3301D').catch(() => {});
      main(s, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(20px)', opacity: 1, offset: 0.6 }, { transform: 'translateY(46px)', opacity: 0 }], { duration: 1100, easing: 'ease-in' }).catch(() => {});
      await main(K, [{ transform: letak(di) }, { transform: letak([di[0], di[1] + 20, di[2]]) }], { duration: 760, easing: 'ease-in' }); di = [di[0], di[1] + 20, di[2]]; ciprat(di[0], di[1], 0.9); await kata(''); pose('halo'); await lompat('a', 150, 700);
      main(s, [{ transform: 'translateY(46px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 900, delay: 500, easing: 'ease-out' }).catch(() => {});
      await kata('Pinjam 1 puluhan'); rahang('a'); await tunggu(1300); await kata(''); await lompat('b'); await kata('12 − 8 = 4', '#1F7A43'); rahang('b'); await tunggu(1300); await kata('');
      await lompat('c'); await kata('6 − 3 = 3', '#1F7A43'); rahang('c'); await tunggu(1300); await kata(''); await lompat('tujuan', 110);
      pose('sorak'); main(bendera, [{ transform: 'translateY(120px)', opacity: 0 }, { transform: 'translateY(96px)', opacity: 1, offset: 0.15 }, { transform: 'translateY(-6px)', opacity: 1, offset: 0.85 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 800, easing: 'ease-out' }).catch(() => {});
      ['a', 'b', 'c'].forEach(rahang); for (let i = 0; i < 3; i++) await main(K, [0, 1, 2, 3, 4, 5, 6].map((k) => ({ transform: letak([di[0], di[1] - 38 * 4 * (k / 6) * (1 - k / 6), di[2]]) })), { duration: 420 });
      await tunggu(5200); await main(K, [{ opacity: 1 }, { opacity: 0 }], { duration: 260 });
    }
  }
  const atur = () => { const j = lihat && !diamSaja(); if (j && !mulai) { mulai = true; kisah().catch(() => {}); } jalan.forEach((a) => (j ? a.play() : a.pause())); };
  const lepas = [pasangLaut($('canvas', el), { matahari: 0.72 }), pantau(svg, (t) => { lihat = t; atur(); }), saatGerak(atur)];
  if (diamSaja()) akhir(); else awal();
  svg.addEventListener('click', (e) => { const b = e.target.closest('[data-buaya]'); if (b && !diamSaja()) { rahang(b.dataset.buaya); ciprat(PIJAK[b.dataset.buaya][0], PIJAK[b.dataset.buaya][1] + 22, 0.6); } });
  // Lapisan bergeser sedikit mengikuti penunjuk, hanya untuk tetikus.
  let raf = 0; const geser = (e) => { if (e.pointerType !== 'mouse' || diamSaja() || raf) return; raf = requestAnimationFrame(() => { raf = 0; el.style.setProperty('--px', ((e.clientX / innerWidth - 0.5) * 2).toFixed(3)); }); };
  el.addEventListener('pointermove', geser);
  return () => { hidup = false; cancelAnimationFrame(raf); lepas.forEach((f) => f()); [...jalan].forEach((a) => a.cancel()); };
}
