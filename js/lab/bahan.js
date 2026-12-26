// Bahan untuk gambar SVG di lab: warna datar diganti gradien dan tekstur, tanpa mengubah gambar tiap lab.
import { kayu, awan, tekstur } from './kanvas.js';

const T = 'http://www.w3.org/2000/svg';
const gradien = (id, a, b, c, miring) => `<linearGradient id="${id}" x1="0" y1="0" x2="${miring ? 1 : 0}" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
const pola = (id, k, w, h) => `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><image href="${k.toDataURL('image/jpeg', 0.82)}" width="${w}" height="${h}" preserveAspectRatio="none"/></pattern>`;
/** warna di gambar -> bahan */
const WARNA = [['#0A7C8C', '#2FB0BE', '#0A7C8C', '#065866'], ['#3DB6B5', '#7ADBD6', '#3DB6B5', '#1F8F8F'], ['#FFC62E', '#FFE58A', '#FFC62E', '#E09A00'], ['#D8402B', '#F27B61', '#D8402B', '#A42817'], ['#C93A26', '#EE7259', '#C93A26', '#96230F'], ['#3B4BA8', '#6C7DDB', '#3B4BA8', '#26327A'], ['#1F7A43', '#45AC6C', '#1F7A43', '#12542C'], ['#B52B62', '#E0648F', '#B52B62', '#7F1840'], ['#6F3A8E', '#A06DC0', '#6F3A8E', '#4B2263'], ['#A9561E', '#DB8A4C', '#A9561E', '#77380D'], ['#E7B9CF', '#F9DDEA', '#E7B9CF', '#CB8FAC'], ['#8FB7C4', '#E6F5FA', '#8FB7C4', '#5E8C9B'], ['#7F9CA3', '#D5E2E6', '#7F9CA3', '#52707A'], ['#2E9A57', '#5DC583', '#2E9A57', '#1B6E3A'], ['#43AF69', '#7BD696', '#43AF69', '#2A874B'], ['#4BA84F', '#83D27F', '#4BA84F', '#2C7D36'], ['#7CC96B', '#B0EC9A', '#7CC96B', '#4F9E43']];
const LATAR = ['#F1FAF9', '#DDF5F1', '#E6F6E4', '#DDF3DF'];
let siap = false;
export function pasangBahan() {
  if (siap || !globalThis.document) return; siap = true;
  const A = awan(3), tanah = tekstur('tanah', 128, 128, (u, v) => { const n = A(u, v, 8, 4), k = 0.72 + n * 0.55; return [132 * k, 82 * k, 44 * k]; });
  const id = (w) => `bh-${w.slice(1)}`, s = document.createElementNS(T, 'svg'); s.setAttribute('width', 0); s.setAttribute('height', 0); s.setAttribute('aria-hidden', 'true'); s.style.position = 'absolute';
  s.innerHTML = `<defs>${WARNA.map(([w, a, b, c]) => gradien(id(w), a, b, c)).join('')}${gradien('bh-latar', '#FBFFFF', '#E6F4F5', '#C6E1E4')}${pola('bh-kayu', kayu('muda', [201, 142, 88]), 220, 110)}${pola('bh-kayutua', kayu('tua', [140, 82, 40]), 200, 100)}${pola('bh-kayuterang', kayu('terang', [240, 205, 150]), 220, 110)}${pola('bh-tanah', tanah, 120, 120)}<filter id="bh-timbul" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="2.200" flood-color="#0B2A33" flood-opacity=".32"/></filter></defs>`;
  const di = (w) => `:is(.panggung, .tajuk) svg [fill="${w}" i]:not(text)`, isi = [...WARNA.map(([w]) => `${di(w)}{fill:url(#${id(w)})}`), ...LATAR.map((w) => `.panggung svg [fill="${w}" i]:not(text){fill:url(#bh-latar)}`), ...['#C98B4B', '#B27638'].map((w) => `${di(w)}{fill:url(#bh-kayu)}`), `${di('#E7C08B')}{fill:url(#bh-kayuterang)}`, ...['#8A5A2B', '#8A4B20'].map((w) => `${di(w)}{fill:url(#bh-kayutua)}`), `${di('#A46A34')}{fill:url(#bh-tanah)}`].join('');
  const g = document.createElement('style'); g.textContent = isi; document.body.append(s, g);
}
