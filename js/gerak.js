// Pengatur gerak: jeda dan putar, berhenti saat tidak terlihat, sapuan ombak antarhalaman, dan percikan saat benar.

// Berkas ini juga dimuat oleh uji di Node, yang tidak punya halaman.
const KUNCI = 'jejak-kancil:gerak', akar = globalThis.document?.documentElement, kurangi = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)') ?? { matches: false };
let mati = false; try { mati = localStorage.getItem(KUNCI) === 'mati'; } catch { /* tanpa simpanan pun tetap jalan */ }
const pendengar = new Set();
/** Benar bila perangkat meminta sedikit gerak, atau gerak dijeda lewat tombol. */
export const diamSaja = () => kurangi.matches || mati;
export const bisaBergerak = () => !kurangi.matches;
export const saatGerak = (f) => { pendengar.add(f); return () => pendengar.delete(f); };
const terapkan = () => { akar.classList.toggle('jeda', mati); pendengar.forEach((f) => f(!diamSaja())); };
export function aturGerak(nyala) { mati = !nyala; try { localStorage.setItem(KUNCI, mati ? 'mati' : 'nyala'); } catch { /* cukup untuk kunjungan ini */ } terapkan(); }
kurangi.addEventListener?.('change', terapkan); akar?.classList.toggle('jeda', mati);

/** Memanggil f(terlihat) saat elemen masuk atau keluar layar, atau saat tab disembunyikan. */
export function pantau(el, f) {
  let ada = false; const lapor = () => f(ada && !document.hidden);
  const o = new IntersectionObserver((e) => { ada = e[e.length - 1].isIntersecting; lapor(); }, { rootMargin: '60px' });
  o.observe(el); document.addEventListener('visibilitychange', lapor);
  return () => { o.disconnect(); document.removeEventListener('visibilitychange', lapor); };
}
/** Ombak yang surut dari layar setelah halaman berganti. Isi halaman sudah siap di baliknya. */
let sapuan;
export function sapu() {
  if (diamSaja() || !akar.animate) return;
  sapuan?.remove(); const d = sapuan = document.createElement('div'); d.className = 'sapuan'; d.setAttribute('aria-hidden', 'true');
  const tepi = (w) => `<svg viewBox="0 0 1200 60" preserveAspectRatio="none"><path fill="${w}" d="M0 0H1200V26Q1150 60 1100 30T1000 30 900 30 800 30 700 30 600 30 500 30 400 30 300 30 200 30 100 30 0 30z"/></svg>`;
  d.innerHTML = `<i style="background:#BFEBE4">${tepi('#BFEBE4')}</i><i style="background:#3DB6B5">${tepi('#3DB6B5')}</i><i style="background:#07596B">${tepi('#07596B')}</i>`;
  document.body.append(d);
  const a = [...d.children].map((x, i) => x.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(calc(-100% - 70px))' }], { duration: 560 + (2 - i) * 130, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' }));
  Promise.allSettled(a.map((x) => x.finished)).then(() => d.remove());
}

const WARNA = ['#FFC62E', '#D8402B', '#2E9A57', '#3DB6B5', '#fff', '#F28C28'];
/** Percikan kerang dan daun dari tengah sebuah elemen. */
export function percik(el, banyak = 26, jauh = 170) {
  if (!el || diamSaja() || !el.animate) return;
  const k = el.getBoundingClientRect(); if (!k.width) return;
  const w = document.createElement('div'); w.className = 'percikan'; w.setAttribute('aria-hidden', 'true'); w.style.left = `${k.left + k.width / 2}px`; w.style.top = `${k.top + Math.min(k.height / 2, innerHeight / 2)}px`; document.body.append(w);
  const a = Array.from({ length: banyak }, (_, i) => {
    const b = document.createElement('i'), s = (i / banyak) * Math.PI * 2 + Math.random() * 0.5, r = jauh * (0.45 + Math.random() * 0.75), x = Math.cos(s) * r * 1.25, y = Math.sin(s) * r * 0.8 - 60, p = Math.random() * 720 - 360, u = 8 + Math.random() * 10;
    b.style.cssText = `width:${u}px;height:${u * (i % 3 ? 1 : 0.55)}px;background:${WARNA[i % WARNA.length]};border-radius:${['50%', '3px', '80% 0'][i % 3]}`; w.append(b);
    return b.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: `translate(${x}px,${y}px) rotate(${p * 0.6}deg) scale(1)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${x * 1.15}px,${y + 230}px) rotate(${p}deg) scale(.8)`, opacity: 0 }], { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' });
  });
  Promise.allSettled(a.map((x) => x.finished)).then(() => w.remove());
}
