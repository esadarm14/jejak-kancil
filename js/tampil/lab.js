// Galeri lab dan bingkai satu lab: panggung di kiri, tantangan di kanan.
import { $, $$ } from '../alat.js';
import { ikon, kancil } from '../gambar.js';
import { MAPEL, BAB } from '../kurikulum.js';
import { LAB, LAB3, cariLab, kartuBesar, kartuLab } from '../lab/semua.js';
import { ombak, remah } from '../ui.js';
import { bunyi, suasana, ucapkan, bisaBicara, diam } from '../suara.js';
import { teksBaca } from '../alat.js';
import { pasangBahan } from '../lab/bahan.js';
import { pasangLentur } from '../lab/lentur.js';
import { bicara, hentikan } from '../suara-guru.js';
import { TAMAT } from '../lab/naskah.js';
import { catatAngka, profil, suaraNyala, aturSuara } from '../simpan.js';
import { lanjutan } from '../maju.js';
import { jatahStiker } from '../stiker.js';

export function galeriLab() {
  const M = Object.keys(MAPEL).filter((m) => LAB.some((l) => l.mapel === m));
  const html = `<section class="panji">${remah([['Beranda', '#beranda'], ['Lab']])}<div><h1>Lab dan permainan</h1><p>Masuk ke dalam lambung, meluncur bersama sel darah, atau berdiri di Bulan saat gerhana.</p></div><h2 class="tersembunyi">Lab 3D</h2><div class="deret-besar">${LAB3.map(kartuBesar).join('')}</div></section><section class="pita buih">${ombak('var(--buih)')}<div class="kepala"><h2>Lab lainnya</h2></div><div class="saring" role="group" aria-label="Saring menurut mata pelajaran"><button type="button" data-m="" aria-pressed="true">Semua</button>${M.map((m) => `<button type="button" data-m="${m}" aria-pressed="false">${MAPEL[m].nama}</button>`).join('')}</div><div class="galeri-lab">${LAB.filter((l) => !l.tiga).map(kartuLab).join('')}</div></section>`;
  return { judul: 'Lab', html, pasang(el) { pasangBahan(); $('.saring', el).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('.saring button', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); $$('.kartu-lab, .kartu-besar', el).forEach((k) => { k.hidden = Boolean(b.dataset.m) && k.dataset.mapel !== b.dataset.m; }); }); } };
}
/** Tombol layar penuh. Di peramban tanpa mode layar penuh (iPhone), lab tetap memenuhi jendela. */
function pasangPenuh(el, bingkai) {
  const b = $('[data-penuh]', el), akar = document.documentElement; let nyala = false;
  const tulis = () => { const k = nyala ? 'Kecilkan' : 'Layar penuh', bulat = b.classList.contains('bulat3'); b.innerHTML = `${ikon(nyala ? 'kecil' : 'penuh', bulat ? 24 : 20)}${bulat ? '' : k}`; b.setAttribute('aria-label', nyala ? 'Kecilkan, keluar dari layar penuh' : k); };
  const atur = (x) => { if (nyala === x) return; nyala = x; bingkai.classList.toggle('layar-penuh', x); document.body.classList.toggle('sedang-penuh', x); tulis(); };
  const klik = () => { if (!nyala) { atur(true); akar.requestFullscreen?.({ navigationUI: 'hide' })?.catch(() => {}); } else { atur(false); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } };
  const berubah = () => { if (!document.fullscreenElement) atur(false); }, tuts = (e) => { if (e.key === 'Escape' && nyala && !document.fullscreenElement) atur(false); };
  tulis(); b.addEventListener('click', klik); document.addEventListener('fullscreenchange', berubah); document.addEventListener('keydown', tuts);
  return () => { document.removeEventListener('fullscreenchange', berubah); document.removeEventListener('keydown', tuts); atur(false); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); };
}
export function halamanLab(id) {
  const L = cariLab(id); if (!L) return null;
  const l = lanjutan(), kelas = profil().kelas ?? l?.bab.kelas, asal = BAB.find((b) => b.lab.includes(id) && b.id === l?.bab.id) || BAB.find((b) => b.lab.includes(id) && b.kelas === kelas) || BAB.find((b) => b.lab.includes(id));
  const penuh = Boolean(L.tiga);
  const html = penuh ? `<section class="dunia3"><div class="panggung"><p class="muat3" role="status">${kancil('halo')}Menyiapkan labnya…</p></div><div class="atas3"><a class="bulat3" href="#lab" aria-label="Kembali ke daftar lab">${ikon('kembali', 26)}</a><h1>${L.judul}</h1><button type="button" class="bulat3" data-bunyi></button><button type="button" class="bulat3" data-penuh></button></div><div class="zum3"><button type="button" data-zum=".8" aria-label="Perbesar">+</button><button type="button" data-zum="1.25" aria-label="Perkecil">−</button></div><div class="pandu3">${kancil('halo')}<aside class="tugas-lab" aria-label="Tantangan"></aside></div></section>` : `<div class="bingkai-lab"><section class="panji" style="background:var(--m);padding-bottom:40px">${remah([['Lab', '#lab'], [L.judul]])}<div><h1>${L.judul}</h1><p>${L.bantu}</p><p style="margin-top:12px"><button type="button" class="tb garis kecil" data-bunyi></button> <button type="button" class="tb garis kecil" data-penuh></button></p></div></section><section class="pita" style="background:var(--m-muda);padding-top:34px">${ombak('var(--m-muda)')}<div class="meja-lab"><div class="panggung"></div><aside class="tugas-lab" aria-label="Tantangan"></aside></div>${asal ? `<p style="margin-top:28px"><a class="taut" href="#bab-${asal.id}">Ke bab ${asal.judul}</a></p>` : ''}</section></div>`;
  return { judul: L.judul, mapel: L.mapel, html, pasang(el) {
    pasangBahan(); let hidup = true;
    // Suara: tombolnya berlaku untuk seluruh situs, suara latar baru mulai setelah layar disentuh.
    const tb = $('[data-bunyi]', el); let latar = null; const sentuh = () => { if (L.suasana && !latar && suaraNyala()) latar = suasana(L.suasana); }, matikan = () => { latar?.(); latar = null; };
    const tulisBunyi = () => { if (penuh) { tb.innerHTML = ikon(suaraNyala() ? 'suara' : 'senyap', 24); tb.setAttribute('aria-label', 'Suara'); tb.setAttribute('aria-pressed', suaraNyala()); return; } tb.innerHTML = `${ikon(suaraNyala() ? 'suara' : 'senyap', 20)}Suara ${suaraNyala() ? 'nyala' : 'mati'}`; tb.setAttribute('aria-pressed', suaraNyala()); }; tulisBunyi();
    tb.addEventListener('click', () => { aturSuara(!suaraNyala()); tulisBunyi(); if (suaraNyala()) { bunyi.klik(); sentuh(); } else { matikan(); diam(); } });
    const lepasPenuh = pasangPenuh(el, $('.dunia3, .bingkai-lab', el));
    const P0 = $('.panggung', el), lepasLentur = penuh ? () => {} : pasangLentur(P0); let geserLalu = 0; P0.addEventListener('pointerdown', sentuh);
    P0.addEventListener('click', (e) => { sentuh(); const b = e.target.closest('button, [role=button], [data-b]'); if (b && !L.bunyiSendiri) bunyi[/^(1|tambah)$/.test(b.dataset.d || '') || b.dataset.petik !== undefined ? 'petik' : 'klik'](); });
    P0.addEventListener('input', () => { sentuh(); const k = performance.now(); if (k - geserLalu > 60) { geserLalu = k; bunyi.geser(); } });
    const mulai = (pasang) => {
    const A = pasang($('.panggung', el)) || {}, papan = $('.tugas-lab', el), T = A.tugas || []; let i = 0; const beres = [], ajar = T.some((t) => t.guru); if (ajar) { $('.dunia3', el).classList.add('ajar'); tb.remove(); }
    A.siap?.();
    const kepala = () => `<h2>Tantangan</h2><ol class="titik-tugas">${T.map((_, k) => `<li class="${beres[k] ? 'beres' : k === i ? 'kini' : ''}">${T[k].guru ? `<button type="button" data-ke-tugas="${k}" aria-label="${k + 1}, ${T[k].nama}${beres[k] ? ', selesai' : ''}" title="${T[k].nama}">` : ''}${beres[k] ? ikon('centang', 18) : k + 1}${T[k].guru ? '</button>' : `<span class="tersembunyi">${beres[k] ? ', selesai' : ''}</span>`}</li>`).join('')}</ol>`;
    let oto = 0; const lepasOto = () => clearTimeout(oto);
    // Setelah satu bagian beres: ke bagian berikutnya yang belum, termasuk yang tadi dilompati.
    const maju = () => { const urut = T.map((_, k) => (i + 1 + k) % T.length), k = urut.find((x) => !beres[x]); if (k === undefined) return tamat(); i = k; buka(); };
    const berhasil = (kata) => { lepasOto(); if (beres[i]) return; beres[i] = true; bunyi.benar(); if (ajar) bicara(`Betul! ${kata}`); catatAngka('lab', id, beres.filter(Boolean).length); const habis = T.every((_, k) => beres[k]); papan.innerHTML = `${kepala()}<p class="tugas">${T[i].teks}</p><p class="umpan" role="status">Betul! ${kata || ''}</p><p class="aksi"><button type="button" class="tb" data-lanjut>${habis ? 'Selesai' : 'Berikutnya'}</button></p>`; const b = $('[data-lanjut]', papan); b.addEventListener('click', maju); b.focus({ preventScroll: true }); };
    let tutupGuru = null; const buka = (awal) => {
      const t = T[i]; lepasOto(); tutupGuru?.(); tutupGuru = null; t.siap?.();
      // Pelajaran terpandu mengurus isi gelembungnya sendiri dan melapor saat selesai.
      if (t.guru) { papan.innerHTML = `${kepala()}<div class="guru3"></div>`; const k = i; tutupGuru = t.guru($('.guru3', papan), () => { if (!hidup || i !== k) return; beres[i] = true; catatAngka('lab', id, beres.filter(Boolean).length); maju(); }); return; }
      papan.innerHTML = `${kepala()}<p class="tugas" tabindex="-1">${t.teks}</p>${!ajar && (t.dengar || bisaBicara()) ? `<p class="baca-tugas"><button type="button" class="tb garis kecil" data-dengar>${ikon('suara', 20)}<span>Dengarkan</span></button></p>` : ''}${t.opsi ? `<div class="tumpuk" style="margin-top:12px;gap:10px">${t.opsi.map((o, k) => [o, k]).sort((a, b) => ((a[1] * 7 + i * 3) % 5) - ((b[1] * 7 + i * 3) % 5)).map(([o, k]) => `<button type="button" class="tb kedua" data-o="${k}">${o}</button>`).join('')}</div>` : `${t.oto ? '' : '<p class="aksi"><button type="button" class="tb" data-cek>Periksa</button></p>'}`}<p class="umpan" role="status"></p>`;
      $('[data-dengar]', papan)?.addEventListener('click', () => (t.dengar ? t.dengar() : ucapkan(`${teksBaca(t.teks)}${t.opsi ? ` Pilihannya: ${t.opsi.map(teksBaca).join('. ')}.` : ''}`))); if (t.dengar && !awal) t.dengar();
      $('[data-cek]', papan)?.addEventListener('click', () => { const h = t.cek(); if (h === true || h?.kata) berhasil(h.kata); else { bunyi.salah(); $('.umpan', papan).textContent = h; } });
      $$('[data-o]', papan).forEach((b) => b.addEventListener('click', () => { if (Number(b.dataset.o) === t.benar) berhasil(t.jelas); else { bunyi.salah(); b.disabled = true; $('.umpan', papan).textContent = 'Belum tepat. Coba pilihan lain.'; } }));
      if (ajar) bicara(t.teks); if (!awal) $('.tugas', papan).focus({ preventScroll: true });
    };
    papan.addEventListener('click', (e) => { const b = e.target.closest('[data-ke-tugas]'); if (b) { bunyi.klik(); i = Number(b.dataset.keTugas); buka(); } });
    const tamat = () => { tutupGuru?.(); tutupGuru = null; bunyi.selesai(); if (ajar) bicara(TAMAT); A.bebas?.(); papan.innerHTML = `${kepala()}<p class="tugas" tabindex="-1">${T.length === 5 ? 'Kelima' : 'Semua'} tantangan beres!</p><p>${A.akhir || 'Sekarang labnya bebas dimainkan, atau lanjut ke misinya.'}</p><div class="tumpuk">${jatahStiker() ? '<a class="tb" href="#album">Buka peti stikermu</a>' : ''}${asal ? `<a class="tb" href="#bab-${asal.id}">Ke ${asal.judul}</a>` : ''}<button type="button" class="tb kedua" data-lagi>Ulangi tantangannya</button></div>`; $('[data-lagi]', papan).addEventListener('click', () => { i = 0; beres.length = 0; A.siap?.(); buka(); }); $('.tugas', papan).focus({ preventScroll: true }); };
    // Ukuran panggung menentukan ukuran tulisan di gambar; lab yang tata letaknya berubah di layar sempit digambar ulang.
    const panggung = $('.panggung', el); let lebar = 0;
    const ukur = () => { const s = $('svg', panggung)?.getBoundingClientRect().width; if (!s || Math.abs(s - lebar) < 2) return; const pertama = !lebar; lebar = s; panggung.style.setProperty('--lebar', Math.round(s)); if (!pertama) A.gambar?.(); };
    const amat = new ResizeObserver(ukur); amat.observe(panggung); ukur();
    // Di lab 3D, tantangan selesai sendiri begitu keadaannya tercapai; petunjuk muncul kalau hasilnya belum pas.
    panggung.addEventListener('lab-ubah', () => { const k = i, t = T[k]; if (!t?.oto || beres[k]) return; lepasOto(); if (t.cek()?.kata || t.cek() === true) oto = setTimeout(() => { const h = t.cek(); if (hidup && i === k && (h === true || h?.kata)) berhasil(h.kata); }, t.tunda ?? 700); else if (t.bisik) { const u = $('.umpan', papan), h = t.cek(); u.classList.add('belum'); if (h && u.textContent !== h) bunyi.salah(); u.textContent = h; } });
    $$('[data-zum]', el).forEach((b) => b.addEventListener('click', () => A.zum?.(Number(b.dataset.zum)))); $('.zum3', el)?.toggleAttribute('hidden', !A.zum); if (penuh) el.querySelector('.dunia3').classList.toggle('datar', !A.dunia);
    if (T.length) buka(true); return () => { lepasOto(); tutupGuru?.(); hentikan(); amat.disconnect(); A.bersih?.(); };
    };
    let tutup = null; const pakai = (f) => { $('.muat3', el)?.remove(); tutup = mulai(f); };
    if (!penuh) pakai((p) => L.pasang(p));
    else Promise.all([L.tiga(), import('../tiga/panggung.js')]).then(([m, d]) => { if (!hidup) return; if (!d.bisaTiga()) return pakai((p) => L.pasang(p)); pakai(m.pasang); }).catch((e) => { console.warn(e); if (hidup && !tutup) pakai((p) => { p.innerHTML = ''; return L.pasang(p); }); });
    return () => { hidup = false; matikan(); diam(); lepasPenuh(); lepasLentur(); tutup?.(); };
  } };
}
