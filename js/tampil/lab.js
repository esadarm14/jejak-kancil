// Galeri lab dan bingkai satu lab: panggung di kiri, tantangan di kanan.
import { $, $$ } from '../alat.js';
import { ikon } from '../gambar.js';
import { MAPEL, BAB } from '../kurikulum.js';
import { LAB, cariLab, kartuLab } from '../lab/semua.js';
import { ombak, remah } from '../ui.js';
import { bunyi, suasana, ucapkan, bisaBicara, diam } from '../suara.js';
import { teksBaca } from '../alat.js';
import { pasangBahan } from '../lab/bahan.js';
import { pasangLentur } from '../lab/lentur.js';
import { catatAngka, profil, suaraNyala, aturSuara } from '../simpan.js';
import { lanjutan } from '../maju.js';
import { jatahStiker } from '../stiker.js';

export function galeriLab() {
  const M = Object.keys(MAPEL).filter((m) => LAB.some((l) => l.mapel === m));
  const html = `<section class="panji">${remah([['Beranda', '#beranda'], ['Lab']])}<div><h1>Lab dan permainan</h1><p>Jaga warung, seberangi sungai, atau ubah sawah. Tiap lab punya lima tantangan kecil.</p></div></section><section class="pita buih">${ombak('var(--buih)')}<div class="saring" role="group" aria-label="Saring menurut mata pelajaran"><button type="button" data-m="" aria-pressed="true">Semua</button>${M.map((m) => `<button type="button" data-m="${m}" aria-pressed="false">${MAPEL[m].nama}</button>`).join('')}</div><h2 class="tersembunyi">Daftar lab</h2><div class="galeri-lab">${LAB.map(kartuLab).join('')}</div></section>`;
  return { judul: 'Lab', html, pasang(el) { pasangBahan(); $('.saring', el).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('.saring button', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); $$('.kartu-lab', el).forEach((k) => { k.hidden = Boolean(b.dataset.m) && k.dataset.mapel !== b.dataset.m; }); }); } };
}
export function halamanLab(id) {
  const L = cariLab(id); if (!L) return null;
  const l = lanjutan(), kelas = profil().kelas ?? l?.bab.kelas, asal = BAB.find((b) => b.lab.includes(id) && b.id === l?.bab.id) || BAB.find((b) => b.lab.includes(id) && b.kelas === kelas) || BAB.find((b) => b.lab.includes(id));
  const html = `<section class="panji" style="background:var(--m);padding-bottom:40px">${remah([['Lab', '#lab'], [L.judul]])}<div><h1>${L.judul}</h1><p>${L.bantu}</p><p style="margin-top:12px"><button type="button" class="tb garis kecil" data-bunyi></button></p></div></section><section class="pita" style="background:var(--m-muda);padding-top:34px">${ombak('var(--m-muda)')}<div class="meja-lab"><div class="panggung"></div><aside class="tugas-lab" aria-label="Tantangan"></aside></div>${asal ? `<p style="margin-top:28px"><a class="taut" href="#bab-${asal.id}">Ke bab ${asal.judul}</a></p>` : ''}</section>`;
  return { judul: L.judul, mapel: L.mapel, html, pasang(el) {
    pasangBahan();
    // Suara: tombolnya berlaku untuk seluruh situs, suara latar baru mulai setelah layar disentuh.
    const tb = $('[data-bunyi]', el); let latar = null; const sentuh = () => { if (L.suasana && !latar && suaraNyala()) latar = suasana(L.suasana); }, matikan = () => { latar?.(); latar = null; };
    const tulisBunyi = () => { tb.innerHTML = `${ikon(suaraNyala() ? 'suara' : 'senyap', 20)}Suara ${suaraNyala() ? 'nyala' : 'mati'}`; tb.setAttribute('aria-pressed', suaraNyala()); }; tulisBunyi();
    tb.addEventListener('click', () => { aturSuara(!suaraNyala()); tulisBunyi(); if (suaraNyala()) { bunyi.klik(); sentuh(); } else { matikan(); diam(); } });
    const P0 = $('.panggung', el), lepasLentur = pasangLentur(P0); let geserLalu = 0; P0.addEventListener('pointerdown', sentuh);
    P0.addEventListener('click', (e) => { sentuh(); const b = e.target.closest('button, [role=button], [data-b]'); if (b && !L.bunyiSendiri) bunyi[/^(1|tambah)$/.test(b.dataset.d || '') || b.dataset.petik !== undefined ? 'petik' : 'klik'](); });
    P0.addEventListener('input', () => { sentuh(); const k = performance.now(); if (k - geserLalu > 60) { geserLalu = k; bunyi.geser(); } });
    const A = L.pasang($('.panggung', el)) || {}, papan = $('.tugas-lab', el), T = A.tugas || []; let i = 0; const beres = [];
    A.siap?.();
    const kepala = () => `<h2>Tantangan</h2><ol class="titik-tugas">${T.map((_, k) => `<li class="${beres[k] ? 'beres' : k === i ? 'kini' : ''}">${beres[k] ? ikon('centang', 18) : k + 1}<span class="tersembunyi">${beres[k] ? ', selesai' : ''}</span></li>`).join('')}</ol>`;
    const berhasil = (kata) => { beres[i] = true; bunyi.benar(); catatAngka('lab', id, beres.filter(Boolean).length); const habis = i >= T.length - 1; papan.innerHTML = `${kepala()}<p class="tugas">${T[i].teks}</p><p class="umpan" role="status">Betul! ${kata || ''}</p><p class="aksi"><button type="button" class="tb" data-lanjut>${habis ? 'Selesai' : 'Berikutnya'}</button></p>`; const b = $('[data-lanjut]', papan); b.addEventListener('click', () => { i++; if (habis) tamat(); else buka(); }); b.focus({ preventScroll: true }); };
    const buka = (awal) => {
      const t = T[i]; t.siap?.();
      papan.innerHTML = `${kepala()}<p class="tugas" tabindex="-1">${t.teks}</p>${t.dengar || bisaBicara() ? `<p class="baca-tugas"><button type="button" class="tb garis kecil" data-dengar>${ikon('suara', 20)}<span>Dengarkan</span></button></p>` : ''}${t.opsi ? `<div class="tumpuk" style="margin-top:12px;gap:10px">${t.opsi.map((o, k) => [o, k]).sort((a, b) => ((a[1] * 7 + i * 3) % 5) - ((b[1] * 7 + i * 3) % 5)).map(([o, k]) => `<button type="button" class="tb kedua" data-o="${k}">${o}</button>`).join('')}</div>` : `<p class="aksi"><button type="button" class="tb" data-cek>Periksa</button></p>`}<p class="umpan" role="status"></p>`;
      $('[data-dengar]', papan)?.addEventListener('click', () => (t.dengar ? t.dengar() : ucapkan(`${teksBaca(t.teks)}${t.opsi ? ` Pilihannya: ${t.opsi.map(teksBaca).join('. ')}.` : ''}`))); if (t.dengar && !awal) t.dengar();
      $('[data-cek]', papan)?.addEventListener('click', () => { const h = t.cek(); if (h === true || h?.kata) berhasil(h.kata); else { bunyi.salah(); $('.umpan', papan).textContent = h; } });
      $$('[data-o]', papan).forEach((b) => b.addEventListener('click', () => { if (Number(b.dataset.o) === t.benar) berhasil(t.jelas); else { bunyi.salah(); b.disabled = true; $('.umpan', papan).textContent = 'Belum tepat. Coba pilihan lain.'; } }));
      if (!awal) $('.tugas', papan).focus({ preventScroll: true });
    };
    const tamat = () => { bunyi.selesai(); A.bebas?.(); papan.innerHTML = `${kepala()}<p class="tugas" tabindex="-1">Kelima tantangan beres!</p><p>Sekarang labnya bebas dimainkan, atau lanjut ke misinya.</p><div class="tumpuk">${jatahStiker() ? '<a class="tb" href="#album">Buka peti stikermu</a>' : ''}${asal ? `<a class="tb" href="#bab-${asal.id}">Ke ${asal.judul}</a>` : ''}<button type="button" class="tb kedua" data-lagi>Ulangi tantangannya</button></div>`; $('[data-lagi]', papan).addEventListener('click', () => { i = 0; beres.length = 0; A.siap?.(); buka(); }); $('.tugas', papan).focus({ preventScroll: true }); };
    // Ukuran panggung menentukan ukuran tulisan di gambar; lab yang tata letaknya berubah di layar sempit digambar ulang.
    const panggung = $('.panggung', el); let lebar = 0;
    const ukur = () => { const s = $('svg', panggung)?.getBoundingClientRect().width; if (!s || Math.abs(s - lebar) < 2) return; const pertama = !lebar; lebar = s; panggung.style.setProperty('--lebar', Math.round(s)); if (!pertama) A.gambar?.(); };
    const amat = new ResizeObserver(ukur); amat.observe(panggung); ukur();
    if (T.length) buka(true); return () => { matikan(); diam(); lepasLentur(); amat.disconnect(); A.bersih?.(); };
  } };
}
