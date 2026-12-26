// Adegan besar dan gambar yang mengikuti data: pembuka beranda, perahu mapel, dan perhentian di jalur misi.
import { kancil, ikon, BENDA } from './gambar.js';

const CELAH = 'M14.5 3C8 6 4.500 14 6 22.500 7 28 13 29 14.300 24.500 15.500 19 15.500 9 14.500 3zM17.500 3C24 6 27.500 14 26 22.500 25 28 19 29 17.700 24.500 16.500 19 16.500 9 17.500 3z';
/** Jejak kaki di sepanjang kurva Bézier. b = [[x,y] × 4]. */
function langkahKaki(b, jumlah, warna, u = 0.62, pudar = 1) {
  const B = (t, i) => (1 - t) ** 3 * b[0][i] + 3 * (1 - t) ** 2 * t * b[1][i] + 3 * (1 - t) * t * t * b[2][i] + t ** 3 * b[3][i];
  return Array.from({ length: jumlah }, (_, i) => {
    const t = i / Math.max(1, jumlah - 1), e = 0.01, x = B(t, 0), y = B(t, 1), s = Math.atan2(B(Math.min(1, t + e), 1) - B(Math.max(0, t - e), 1), B(Math.min(1, t + e), 0) - B(Math.max(0, t - e), 0)) * 180 / Math.PI + 90, k = u * (1 - t * 0.32 * pudar);
    return `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${s.toFixed(0)}) translate(${i % 2 ? 7 : -7} 0) scale(${k.toFixed(2)}) translate(-16 -16)" d="${CELAH}" fill="${warna}"/>`;
  }).join('');
}
const palem = (x, y, s, b = 1) => `<g transform="translate(${x} ${y}) scale(${s * b} ${s})"><path d="M-5 0Q-2-34 12-66L20-64Q9-32 7 0z" fill="#8A5A2B"/><path d="M1-14l8 1M3-28l8 1M6-42l8 2M10-54l7 2" stroke="#6B4320" stroke-width="2"/><path d="M15-65Q-14-90-32-54-10-66 15-65z" fill="#1F7A43"/><path d="M15-66Q2-100-28-88-2-86 15-66z" fill="#2E9A57"/><path d="M16-66Q26-102 56-86 30-84 16-66z" fill="#7CC96B"/><path d="M16-65Q50-84 60-46 40-64 16-65z" fill="#1F7A43"/><path d="M15-64Q30-52 26-28 14-44 15-64z" fill="#17683A"/><circle cx="12" cy="-60" r="5" fill="#8A4B20"/><circle cx="21" cy="-58" r="5" fill="#6B3714"/></g>`;
const pantai = (cx, cy, rx, ry) => `<g><ellipse cx="${cx}" cy="${cy + ry * 0.3}" rx="${rx * 1.34}" ry="${ry * 1.5}" fill="#3DB6B5" opacity=".45"/><ellipse cx="${cx}" cy="${cy + ry * 0.24}" rx="${rx * 1.17}" ry="${ry * 1.26}" fill="#BFEBE4" opacity=".6"/><ellipse cx="${cx}" cy="${cy + ry * 0.16}" rx="${rx}" ry="${ry}" fill="#E3BE6B"/><ellipse cx="${cx - rx * 0.02}" cy="${cy}" rx="${rx * 0.985}" ry="${ry * 0.93}" fill="#F8DF9B"/></g>`;

/** Pembuka: jejak bercabang. Cabang kunyit sampai ke 34, cabang merah buntu di karang 46. */
export function adeganBeranda() {
  const gelombang = (x, y, w = 46) => `<path d="M${x} ${y}q${w / 4}-9 ${w / 2} 0t${w / 2} 0" stroke="#BFEBE4" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".5"/>`;
  return `<svg class="adegan" viewBox="0 0 820 640" role="img" aria-label="Kancil berdiri di pulau dengan papan soal 72 kurang 38. Jejak kuning menuju pulau berbendera 34. Jejak merah buntu di karang bertanda 46.">
<ellipse cx="610" cy="330" rx="420" ry="250" fill="#0F8E9A" opacity=".55"/>
${[[60, 150], [330, 120], [90, 400], [250, 210], [470, 95], [760, 330], [700, 420], [30, 300]].map(([x, y]) => gelombang(x, y)).join('')}
<g opacity=".78"><ellipse cx="404" cy="70" rx="74" ry="17" fill="#3DB6B5" opacity=".6"/><path d="M344 68q22-30 48-24 18-26 40-4 24 2 34 28z" fill="#3C9F86"/><path d="M392 44q18-26 40-4 24 2 34 28h-62z" fill="#2C8674"/></g>
<g><ellipse cx="634" cy="214" rx="170" ry="52" fill="#3DB6B5" opacity=".5"/>${pantai(634, 200, 126, 36)}<path d="M530 196q20-30 60-26 30-26 74-10 48 0 72 34 12 10-102 14T530 196z" fill="#2E9A57"/><path d="M640 158q12-4 24 2 48 0 72 34 8 8-46 12 6-34-50-48z" fill="#1F7A43"/>${palem(560, 186, 0.92)}${palem(716, 192, 0.86, -1)}
<path d="M640 180V64" stroke="#5E2F10" stroke-width="7" stroke-linecap="round"/><path d="M643 62h92q-14 26 0 52h-92z" fill="#fff"/><path d="M643 62h26v52h-26z" fill="#1F8A4C"/><text x="703" y="100" font-family="Grandstander,sans-serif" font-weight="800" font-size="36" fill="#12323B" text-anchor="middle">34</text><path d="M649 88l5 6 9-12" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
<g><ellipse cx="150" cy="292" rx="128" ry="36" fill="#3DB6B5" opacity=".5"/><ellipse cx="150" cy="290" rx="100" ry="25" fill="#BFEBE4" opacity=".55"/><path d="M70 288l20-34 22-8 14 22 18-12 22 14 18-20 24 14 22 26-4 10H72z" fill="#6E8790"/><path d="M112 246l14 22 8 30h-26l-6-28zM184 250l24 14 22 26-4 10h-40l-10-30z" fill="#52697A"/><path d="M62 300q22-11 44 0t44 0 44 0 44 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M150 272V196" stroke="#5E2F10" stroke-width="7" stroke-linecap="round"/><g transform="rotate(-6 150 178)"><rect x="98" y="150" width="106" height="54" rx="8" fill="#D8402B"/><path d="M98 190h106v6q0 8-8 8h-90q-8 0-8-8z" fill="#AE2D1C"/><text x="138" y="189" font-family="Grandstander,sans-serif" font-weight="800" font-size="35" fill="#fff" text-anchor="middle">46</text><path d="M170 167l18 18M188 167l-18 18" stroke="#fff" stroke-width="5.500" stroke-linecap="round"/></g></g>
${langkahKaki([[418, 470], [404, 430], [372, 396], [366, 350]], 5, '#FFC62E', 0.86, 0.6)}
${langkahKaki([[372, 322], [380, 262], [440, 246], [510, 232]], 7, '#FFC62E', 0.72, 0.6)}
${langkahKaki([[348, 328], [322, 306], [290, 300], [254, 298]], 5, '#FF6A52', 0.7, 0.4)}
<ellipse cx="560" cy="622" rx="470" ry="146" fill="#3DB6B5" opacity=".45"/><ellipse cx="560" cy="620" rx="410" ry="122" fill="#BFEBE4" opacity=".6"/>
<path d="M176 640q16-86 170-112 130-26 274-14 176 12 240 126z" fill="#F8DF9B"/><path d="M540 508q50 0 80 6 176 12 240 126H640q30-90-100-132z" fill="#EBCB82"/>
<path d="M300 640q-4-62 92-80 130-22 246-8 140 14 190 88z" fill="#2E9A57"/><path d="M560 548q46 0 78 4 140 14 190 88H640q24-62-80-92z" fill="#1F7A43"/><path d="M326 612q8-30 72-42" stroke="#7CC96B" stroke-width="9" fill="none" stroke-linecap="round"/>
<g><path d="M282 590V470M388 590V470" stroke="#5E2F10" stroke-width="11" stroke-linecap="round"/><rect x="238" y="412" width="196" height="86" rx="10" fill="#A46A34"/><path d="M238 478h196v10q0 10-10 10H248q-10 0-10-10z" fill="#7E4B1E"/><path d="M246 430q90-8 180 0M246 462q90 8 180 0" stroke="#8A5524" stroke-width="2.500" fill="none"/><text x="336" y="470" font-family="Grandstander,sans-serif" font-weight="800" font-size="42" fill="#fff" text-anchor="middle">72 − 38</text></g>
<svg x="496" y="222" width="258" height="387" viewBox="20 0 200 300">${kancil('lup').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>
<g fill="#7CC96B"><path d="M452 610q-2-22-14-30 18 2 22 18 6-18 22-20-12 12-12 32zM786 612q-2-20-14-28 18 2 22 16 6-16 20-18-10 12-10 30z"/></g>
</svg>`;
}

// ---------- Perahu mapel ----------
export const WARNA = { mtk: ['#3B4BA8', '#2B387F', '#E6E9FA'], ipas: ['#1F7A43', '#155A31', '#DDF3DF'], bindo: ['#B52B62', '#8A1D49', '#FBE1EB'], bing: ['#6F3A8E', '#532869', '#F0E4F7'], ppkn: ['#A9561E', '#7F3F14', '#FBE9DA'] };
const LAMBANG = {
  mtk: '<path d="M84 44v18M75 53h18M98 72h16M100 46l12 12M112 46l-12 12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
  ipas: '<path d="M80 74Q76 42 116 40 118 76 86 74z" fill="#fff"/><path d="M78 80Q88 62 106 50" stroke="#1F7A43" stroke-width="3" fill="none" stroke-linecap="round"/>',
  bindo: '<path d="M95 48Q84 40 74 44V72Q84 68 95 76 106 68 116 72V44Q106 40 95 48z" fill="#fff"/><path d="M95 48V76" stroke="#B52B62" stroke-width="3"/><path d="M80 53q5-1 9 1M80 61q5-1 9 1M101 54q5-2 9-1M101 62q5-2 9-1" stroke="#B52B62" stroke-width="2.500" stroke-linecap="round"/>',
  bing: '<path d="M78 40h34q6 0 6 6v18q0 6-6 6H94l-10 9 1-9h-7q-6 0-6-6V46q0-6 6-6z" fill="#fff"/><text x="95" y="62" font-family="Grandstander,sans-serif" font-weight="800" font-size="19" fill="#6F3A8E" text-anchor="middle">Hi!</text>',
  ppkn: '<path d="M95 36l6.500 14 15.500 1.800-11.500 10.400 3.200 15.300L95 69.700 81.300 77.500l3.200-15.300L73 51.800 88.500 50z" fill="#fff"/>',
};
export const perahuMapel = (m) => { const [w, t] = WARNA[m]; return `<svg class="perahu-mapel" viewBox="0 0 150 140" aria-hidden="true"><ellipse cx="74" cy="124" rx="66" ry="10" fill="#06343F" opacity=".18"/><path d="M66 98V8" stroke="#5E2F10" stroke-width="5" stroke-linecap="round"/><path d="M62 16Q28 54 26 88 46 82 62 86z" fill="#fff"/><path d="M62 16Q52 50 54 84l8 2z" fill="#D5E3E4"/><path class="layar-m" d="M70 8Q128 42 126 90 98 82 70 88z" fill="${w}"/><path d="M96 24Q128 50 126 90l-14-3Q116 52 96 24z" fill="${t}"/>${LAMBANG[m]}<path d="M8 96Q74 114 140 92 134 122 114 126H36Q14 122 8 96z" fill="#8A4B20"/><path d="M84 107q30-3 56-15-6 30-26 34H88q12-8-4-19z" fill="#673413"/><path d="M10 101q64 17 128-4" stroke="#FFC62E" stroke-width="4" fill="none"/><path d="M4 126q9-7 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0" stroke="#BFEBE4" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`; };

// ---------- Cap paspor ----------
const segi = (n, r, putar = 0) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2 + putar; return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; }).join('L');
/** Tiap mapel punya bentuk cap sendiri. k = perbesaran, supaya garis luar dan garis dalamnya sebangun. */
const BENTUK_CAP = {
  mtk: (k) => `M${segi(6, 78 * k)}z`,
  ipas: (k) => `M0 ${-72 * k}A${72 * k} ${72 * k} 0 1 1 0 ${72 * k} ${72 * k} ${72 * k} 0 1 1 0 ${-72 * k}z`,
  bindo: (k) => `M${segi(4, 96 * k, Math.PI / 4)}z`,
  bing: (k) => `M${segi(8, 78 * k, Math.PI / 8)}z`,
  ppkn: (k) => `M${segi(5, 80 * k)}z`,
};
/** Cap sebuah bab. isi = { kelas, tanggal, emas } bila sudah tamat; tanpa isi, yang tampil tempat kosongnya. */
export function gambarCap(bab, isi) {
  const m = bab.mapel, [w, t] = WARNA[m], b = BENTUK_CAP[m], y = m === 'ppkn' ? 6 : 0, id = `cap-${bab.id}`;
  if (!isi) return `<svg class="cap kosong" viewBox="-85 -85 170 170" aria-hidden="true"><path d="${b(0.96)}" transform="translate(0 ${y})" fill="none" stroke="#9DBDC2" stroke-width="3" stroke-dasharray="9 8" stroke-linecap="round" stroke-linejoin="round"/><text y="${y + 7}" font-family="Grandstander,sans-serif" font-weight="700" font-size="20" fill="#47636B" text-anchor="middle">Bab ${bab.urut}</text></svg>`;
  const tinta = isi.emas ? t : w, tulis = `font-family="Grandstander,sans-serif" font-weight="800" font-size="18.5" fill="${tinta}" text-anchor="middle"`;
  return `<svg class="cap" viewBox="-85 -85 170 170" aria-hidden="true"><g transform="translate(0 ${y})"><path d="${b(1)}" fill="${isi.emas ? '#FFC62E' : '#fff'}" stroke="${tinta}" stroke-width="5" stroke-linejoin="round"/><path d="${b(0.9)}" fill="none" stroke="${tinta}" stroke-width="2" stroke-linejoin="round"/><path id="${id}-a" d="M-42 0A42 42 0 0 1 42 0" fill="none"/><path id="${id}-b" d="M-53.5 0A53.5 53.5 0 0 0 53.5 0" fill="none"/><text ${tulis}><textPath href="#${id}-a" startOffset="50%">${isi.kelas}</textPath></text><text ${tulis}><textPath href="#${id}-b" startOffset="50%">${isi.tanggal}</textPath></text><circle r="34" fill="${tinta}"/><g transform="translate(${m === 'bindo' ? '-79 -48.5' : m === 'ppkn' ? '-80 -48' : m === 'bing' ? '-79 -49.5' : m === 'mtk' ? '-79.4 -49.6' : '-79 -48'}) scale(.84)">${LAMBANG[m]}</g></g></svg>`;
}

// ---------- Perhentian di jalur bab ----------
const TIANG = '<path d="M60 74V30" stroke="#5E2F10" stroke-width="5" stroke-linecap="round"/>';
/** jenis: ringkasan, lab, misi, pr, ujian. */
export function pulauHenti(jenis, { angka = '', warna = '#0A7C8C', selesai = false } = {}) {
  const papan = {
    misi: `${TIANG}<circle cx="60" cy="30" r="22" fill="${selesai ? '#1F8A4C' : warna}" stroke="#fff" stroke-width="4"/>${selesai ? '<path d="M50 31l7 7 14-16" stroke="#fff" stroke-width="5.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : `<text x="60" y="39" font-family="Grandstander,sans-serif" font-weight="800" font-size="25" fill="#fff" text-anchor="middle">${angka}</text>`}`,
    ringkasan: '<g transform="translate(60 46)"><path d="M0-14Q-16-26-32-20V16Q-16 10 0 22 16 10 32 16V-20Q16-26 0-14z" fill="#fff" stroke="#12323B" stroke-width="7" stroke-linejoin="round"/><path d="M0-14Q-16-26-32-20V16Q-16 10 0 22 16 10 32 16V-20Q16-26 0-14z" fill="#fff"/><path d="M0-14Q16-26 32-20V16Q16 10 0 22z" fill="#DDEDEE"/><path d="M-25-10q9-2 18 2M-25-1q9-2 18 2M7-8q9-4 18-2M7 1q9-4 18-2" stroke="#0A7C8C" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0-14V22" stroke="#12323B" stroke-width="2.500"/></g>',
    lab: '<path d="M48 14h24v5h-4v18l15 26q4 9-6 11H43q-10-2-6-11l15-26V19h-4z" fill="#EAF8F6"/><path d="M45 52h30l8 12q4 9-6 11H43q-10-2-6-11z" fill="#3DB6B5"/><path d="M66 52h9l8 12q4 9-6 11h-9q8-8-2-23z" fill="#1C8F92"/><circle cx="54" cy="62" r="4" fill="#fff" opacity=".8"/><circle cx="64" cy="57" r="2.600" fill="#fff" opacity=".8"/><path d="M48 14h24v5H48z" fill="#12323B"/>',
    pr: '<g transform="rotate(-8 60 44)"><path d="M36 14h40l10 10v50H36z" fill="#fff"/><path d="M76 14l10 10H76z" fill="#BFD9DC"/><path d="M44 32h24M44 43h32M44 54h18" stroke="#7F9CA3" stroke-width="3.500" stroke-linecap="round"/><path d="M62 60l5 6 11-14" stroke="#D8402B" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>',
    ujian: `<path d="M50 76V8" stroke="#5E2F10" stroke-width="6" stroke-linecap="round"/><path d="M53 9h48q-9 16 0 32H53z" fill="${selesai ? '#1F8A4C' : '#FFC62E'}"/><path d="M84 9h17q-9 16 0 32H84q8-16 0-32z" fill="${selesai ? '#15683A' : '#E2A100'}"/>${selesai ? '<path d="M62 25l6 6 11-13" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M66 16v18M66 16h10l-3 5 3 5H66" stroke="#12323B" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'}`,
  }[jenis];
  return `<svg class="pijak" viewBox="0 0 120 104" aria-hidden="true"><ellipse cx="60" cy="86" rx="58" ry="17" fill="#3DB6B5" opacity=".5"/><ellipse cx="60" cy="83" rx="50" ry="14" fill="#BFEBE4" opacity=".6"/><ellipse cx="60" cy="81" rx="43" ry="12" fill="#E3BE6B"/><ellipse cx="60" cy="79" rx="42" ry="11" fill="#F8DF9B"/><ellipse cx="60" cy="77" rx="31" ry="8" fill="#2E9A57"/>${papan}</svg>`;
}
export { ikon, BENDA };
