// PR Kancil: anak menjadi pemeriksa. Pertama menilai benar atau keliru, lalu menunjuk langkah yang salah belok.
import { $, $$, aman, Acak } from '../alat.js';
import { kancil, ikon } from '../gambar.js';
import { cariBab, punyaLangkah } from '../kurikulum.js';
import { buatSoal, MELESET } from '../soal/mesin.js';
import { rute } from '../soal-ui.js';
import { jejakMaju, tenang } from '../ui.js';
import { bunyi } from '../suara.js';
import { catatAngka, suaraNyala } from '../simpan.js';
import { bisaPR, kelasSendiri } from '../maju.js';
import { bacakan, hentikan } from '../suara-guru.js';
import { LAIN, caraSuara, ucapanPR } from '../soal/ucapan.js';
import { ambilSesi, simpanSesi, hapusSesi } from '../sesi.js';

const JUMLAH = 5;
/** Lima pekerjaan Kancil: tiga keliru dengan kesalahan yang lazim, dua benar, urutannya diacak. */
export function buatPR(bab, benih) {
  const r = new Acak(benih), isi = bab.isi.filter(([x]) => punyaLangkah(x)), pola = r.kocok([true, true, true, false, false]), out = [], ada = new Set();
  for (let coba = 0; out.length < JUMLAH && coba < 200; coba++) {
    const [nama, p] = isi[out.length % isi.length], q = buatSoal(nama, p || {}, r.int(1, 2 ** 31)), sidik = q.tanya + (q.gambar || '');
    const pilihan = q.tipe === 'pg' ? q.jebakan.filter((x) => x.jelas !== MELESET && Number.isInteger(x.belok)) : [];
    if (!pilihan.length || ada.has(sidik)) continue;
    ada.add(sidik); const s = pola[out.length] ? r.pilih(pilihan) : null;
    out.push({ q, salah: s, jawab: q.opsi.findIndex((o) => (s ? !o.benar && o.teks === s.teks : o.benar)) });
  }
  return out;
}
export function prKancil(id) {
  const b = cariBab(id); if (!b || !bisaPR(b)) return null;
  const kunci = `pr-${id}`, S = ambilSesi(kunci) || { benih: Math.floor(Math.random() * 2 ** 31) + 1, i: 0, hasil: [] }, soal = buatPR(b, S.benih), N = soal.length;
  const html = `<div class="layar"><h1 class="tersembunyi">PR Kancil, ${aman(b.judul)}</h1><div class="palang"><div class="nama"><a class="bulat" href="#bab-${id}" aria-label="Keluar dari PR Kancil">${ikon('tutup')}</a><span>PR Kancil</span></div><div data-jejak></div><div></div></div><div class="tubuh"></div><div class="bawah"></div></div>`;
  return { judul: 'PR Kancil', mapel: b.mapel, fokus: true, fokusSendiri: true, html, pasang(el) {
    const tubuh = $('.tubuh', el), bawah = $('.bawah', el), simpan = () => simpanSesi(kunci, S), bersuara = caraSuara(b.kelas), bicara = () => bersuara && (bersuara.selalu || suaraNyala()), kata1 = (t) => { if (bicara()) bacakan([{ p: [{ t, jeda: 0.2 }] }], { awal: 0.45 }); };
    const jejaknya = () => { $('[data-jejak]', el).innerHTML = jejakMaju(N, S.i, S.hasil); };
    const tampilkan = () => {
      const { q, salah, jawab } = soal[S.i]; jejaknya(); bawah.className = 'bawah';
      tubuh.innerHTML = `<div class="kerja"><div class="soalnya" tabindex="-1">${q.tanya}</div>${q.gambar ? `<div class="gambar">${q.gambar}</div>` : ''}<div class="jawab-kancil">${kancil('tulis')}<div class="balon">Jawabanku<b>${q.opsi[jawab].teks}</b></div></div>${bersuara ? `<p style="margin:16px 0 0"><button type="button" class="tb dengar-kancil" data-ulang-ucap>${ikon('suara', 26)}Dengar lagi</button></p>` : ''}</div><div data-hasil></div>`;
      if (bersuara) { const baca = () => bacakan([{ p: ucapanPR(q, q.opsi[jawab]) }]); $('[data-ulang-ucap]', tubuh).addEventListener('click', baca); if (bicara()) baca(); }
      bawah.innerHTML = `<span class="kata-hasil">Kancil benar?</span><button type="button" class="tb kedua" data-nilai="keliru">Ada yang keliru</button><button type="button" class="tb" data-nilai="benar">Sudah benar</button>`;
      $$('[data-nilai]', bawah).forEach((t) => t.addEventListener('click', () => {
        const kiraSalah = t.dataset.nilai === 'keliru', ok = kiraSalah === Boolean(salah); S.hasil[S.i] = ok; simpan(); jejaknya(); bunyi[ok ? 'benar' : 'salah']();
        const hs = $('[data-hasil]', el); kata1(ok && salah ? LAIN.cari : ok ? LAIN.jeli : LAIN.belum);
        if (ok && salah) {
          hs.innerHTML = `<section class="penjelasan"><h2>Betul, ada yang keliru</h2><p>Ini langkah yang seharusnya. Di langkah mana Kancil mulai berbelok?</p><div class="pilih-langkah" style="margin-top:16px">${q.langkah.map((l, i) => `<button type="button" data-l="${i}">${l}</button>`).join('')}</div></section>`;
          bawah.className = 'bawah benar'; bawah.innerHTML = `<span class="kata-hasil" role="status">Mata yang jeli!</span><button type="button" class="tb kedua" data-buka>Tunjukkan saja</button>`;
          const buka = (pilih) => { const tepat = pilih === salah.belok; hs.innerHTML = akhir(q, salah, jawab, pilih == null ? 'Ini tempat Kancil berbelok' : tepat ? 'Tepat, di situ belokannya' : 'Belokannya ada di langkah lain'); if (pilih != null) bunyi[tepat ? 'benar' : 'salah'](); tombolMaju(tepat || pilih == null ? 'benar' : 'salah', tepat ? 'Ketemu!' : 'Lihat rutenya.'); hs.scrollIntoView({ block: 'start', behavior: tenang() ? 'auto' : 'smooth' }); };
          $('[data-buka]', bawah).addEventListener('click', () => buka(null)); $$('[data-l]', hs).forEach((x) => x.addEventListener('click', () => buka(Number(x.dataset.l))));
          hs.scrollIntoView({ block: 'start', behavior: tenang() ? 'auto' : 'smooth' });
        } else {
          hs.innerHTML = salah ? akhir(q, salah, jawab, 'Ada belokan yang terlewat') : `<section class="penjelasan"><h2>${ok ? 'Langkah Kancil sudah lurus' : 'Pekerjaan Kancil sebenarnya sudah benar'}</h2>${rute(q, { benar: true }, jawab)}</section>`;
          tombolMaju(ok ? 'benar' : 'salah', ok ? 'Betul!' : 'Belum tepat.'); if (!ok) hs.scrollIntoView({ block: 'start', behavior: tenang() ? 'auto' : 'smooth' });
        }
      }));
    };
    const akhir = (q, salah, jawab, judul) => `<section class="penjelasan gerak"><h2>${judul}</h2>${rute(q, { benar: false, belok: salah.belok, jelas: salah.jelas.replace(/\b(K|k)amu\b/g, 'Kancil').replace(/caramu/g, 'caranya') }, jawab, 'Kancil')}</section>`;
    const tombolMaju = (kelas, kata) => { bawah.className = `bawah ${kelas}`; bawah.innerHTML = `<span class="kata-hasil" role="status">${kata}</span><button type="button" class="tb" data-maju>${S.i + 1 >= N ? 'Lihat hasil' : 'Lanjut'}</button>`; const m = $('[data-maju]', bawah); m.addEventListener('click', maju); m.focus({ preventScroll: true }); };
    const maju = () => { if (bersuara) hentikan(); S.i++; simpan(); if (S.i >= N) tamat(); else { tampilkan(); $('.soalnya', tubuh).focus({ preventScroll: true }); } window.scrollTo(0, 0); };
    const tamat = () => { jejaknya(); const t = S.hasil.filter(Boolean).length; hapusSesi(kunci); catatAngka('pr', id, Math.max(1, t)); bunyi.selesai();
      tubuh.innerHTML = `<div class="hasil">${kancil(t >= 4 ? 'sorak' : 'halo')}<h2 tabindex="-1">Terima kasih sudah memeriksa!</h2><p>${t} dari ${N} pekerjaan Kancil kamu nilai dengan tepat.</p></div>`; bawah.className = 'bawah'; bawah.innerHTML = `<button type="button" class="tb kedua" data-ulang>${ikon('ulang', 20)}Periksa lagi</button>${kelasSendiri(b) ? '<a class="tb" href="#mulai">Lanjut belajar</a>' : `<a class="tb" href="#bab-${id}">Kembali ke peta bab</a>`}`;
      $('[data-ulang]', bawah).addEventListener('click', () => document.dispatchEvent(new Event('jk:ulang'))); $('h2', tubuh).focus({ preventScroll: true }); };
    if (S.i >= N) tamat(); else if (S.hasil[S.i] !== undefined) maju(); else tampilkan();
    if (bersuara) return hentikan;
  } };
}
