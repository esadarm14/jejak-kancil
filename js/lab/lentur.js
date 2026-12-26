// Gerak halus untuk lab SVG. Lab menggambar ulang gambarnya setiap berubah; di sini gambar lama dan baru dibandingkan,
// lalu angkanya digerakkan dari yang lama ke yang baru. Benda yang baru muncul diberi gerakan kecil.
import { diamSaja } from '../gerak.js';

const ANGKA = /-?\d*\.?\d+(?:e-?\d+)?/gi, SIFAT = ['d', 'x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry', 'transform', 'points'];
const pisah = (s) => [s.replace(ANGKA, '#'), (s.match(ANGKA) || []).map(Number)];
const semua = (l) => [...l].flatMap((n) => (n.nodeType === 1 ? [n, ...n.querySelectorAll('*')] : []));
const BENDA = new Set(['g', 'rect', 'circle', 'path', 'image', 'ellipse']);

export function pasangLentur(panggung) {
  let id = 0, akhir = 0;
  const gerakkan = (T) => { cancelAnimationFrame(id); const mulai = performance.now(); const jalan = (kini) => { const k = Math.min(1, (kini - mulai) / 260), e = 1 - (1 - k) ** 3; for (const [el, sifat, bentuk, a, b, asli] of T) { if (k === 1) { el.setAttribute(sifat, asli); continue; } let i = 0; el.setAttribute(sifat, bentuk.replace(/#/g, () => { const v = a[i] + (b[i] - a[i]) * e; i++; return v.toFixed(2); })); } if (k < 1) id = requestAnimationFrame(jalan); }; jalan(mulai); };
  const banding = (lama, baru) => {
    const L = semua(lama), B = semua(baru); if (!B.length || !L.length) return;
    if (L.length === B.length && L.every((x, i) => x.tagName === B[i].tagName)) {
      const T = []; B.forEach((el, i) => { for (const s of SIFAT) { const a = L[i].getAttribute(s), b = el.getAttribute(s); if (!a || !b || a === b) continue; const [fa, na] = pisah(a), [fb, nb] = pisah(b); if (fa !== fb || na.length !== nb.length || (s === 'd' && /a/i.test(b))) continue; T.push([el, s, fb, na, nb, b]); } });
      if (T.length && T.length < 260) gerakkan(T); return;
    }
    const ada = new Map(); L.forEach((x) => { const k = x.outerHTML; ada.set(k, (ada.get(k) || 0) + 1); });
    const muncul = []; for (const x of B) { if (!BENDA.has(x.tagName) || x.parentElement?.closest('[data-muncul]')) continue; const k = x.outerHTML, n = ada.get(k) || 0; if (n) { ada.set(k, n - 1); continue; } if (x.querySelector('g, rect, circle, ellipse') && x.children.length > 6) continue; x.dataset.muncul = ''; muncul.push(x); }
    muncul.forEach((x, i) => { delete x.dataset.muncul; if (muncul.length > 24) return; x.style.transformBox = 'fill-box'; x.style.transformOrigin = '50% 100%'; x.animate?.([{ scale: 0.4, opacity: 0, translate: '0 -14px' }, { scale: 1.08, opacity: 1, translate: '0 0', offset: 0.65 }, { scale: 1, opacity: 1 }], { duration: 300, delay: Math.min(i * 14, 160), easing: 'cubic-bezier(.3,.9,.4,1)', fill: 'backwards' }); });
  };
  const o = new MutationObserver((M) => {
    if (diamSaja()) return; const cepat = performance.now() - akhir < 45; akhir = performance.now(); if (cepat) return;
    for (const m of M) { const l = [...m.removedNodes].filter((n) => n.namespaceURI?.endsWith('svg')), b = [...m.addedNodes].filter((n) => n.namespaceURI?.endsWith('svg')); if (l.length && b.length) banding(l, b); }
  });
  o.observe(panggung, { childList: true, subtree: true });
  return () => { o.disconnect(); cancelAnimationFrame(id); };
}
