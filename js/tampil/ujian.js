// Ujian bab dan latihan sumatif: sepuluh soal pilihan ganda, dengan atau tanpa batas waktu.
import { kelasSendiri } from '../maju.js';
import { hentikan } from '../suara-guru.js';
import { caraSuara } from '../soal/ucapan.js';
import { KONFIG } from '../konfig.js';
import { $, $$, aman } from '../alat.js';
import { kancil, ikon } from '../gambar.js';
import { KELAS, namaMapel, cariBab, babSumatif, babTka, judulMisi } from '../kurikulum.js';
import { buatUjian, periksa } from '../soal/mesin.js';
import { htmlSoal, pasangSoal, jawaban, isikan, rute, jawabTampil } from '../soal-ui.js';
import { dialog } from '../ui.js';
import { bunyi, diam } from '../suara.js';
import { catatSoal, catatUjian, data } from '../simpan.js';
import { ambilSesi, simpanSesi, hapusSesi } from '../sesi.js';

/** Saat ujian, kelas 4 ke atas membaca sendiri. Tombol Dengarkan tetap ada. */
const caraUjian = (kelas) => { const c = caraSuara(kelas); return c && { ...c, otomatis: kelas <= 3 }; };
export function ujianBab(id) {
  const b = cariBab(id); if (!b) return null;
  return layarUjian({ id, judul: `Ujian ${b.judul}`, isi: b.isi, mapel: b.mapel, besar: b.kelas <= 2, pulang: `#bab-${id}`, bersuara: caraUjian(b.kelas), lanjut: kelasSendiri(b), cakupan: `Soalnya dari semua topik di bab ${b.judul}.` });
}
export function sumatif(kelas, m, jenis, sem = 0) {
  const pakai = babSumatif(kelas, m, jenis, sem); if (!pakai.length) return null;
  return layarUjian({ id: `s-${kelas}-${m}-${jenis}${sem ? `-${sem}` : ''}`, judul: `Latihan ${jenis.toUpperCase()}${sem ? ` semester ${sem}` : ''} ${namaMapel(m, kelas)} ${KELAS[kelas].nama}`, isi: pakai.flatMap((b) => b.isi), mapel: m, besar: kelas <= 2, pulang: `#mapel-${kelas}-${m}`, bersuara: caraUjian(kelas), cakupan: `Soalnya dari bab ${pakai.map((b) => b.judul).join(', ')}.` });
}
export function tka(kelas, m) {
  const B = babTka(kelas, m); if (!B.length) return null;
  return layarUjian({ id: `t-${kelas}-${m}`, judul: `Latihan TKA ${namaMapel(m, kelas)} ${KELAS[kelas].nama}`, isi: B.flatMap((b) => b.isi), mapel: m, besar: false, bersuara: caraUjian(kelas), pulang: '#tka', jumlah: KONFIG.soalTka, menitnya: KONFIG.menitTka, cakupan: `Soal campuran dari ${KELAS[kelas - 2].nama} sampai ${KELAS[kelas].nama}. Ini latihan buatan kami, bukan soal resmi.` });
}
const jamnya = (d) => `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`;

function layarUjian({ lanjut = false, bersuara = false, id, judul, isi, mapel, besar, pulang, cakupan, jumlah = KONFIG.soalPerUjian, menitnya = KONFIG.menitUjian }) {
  const kisi = [...new Set(isi.map(([r, p]) => judulMisi(r, p)))];
  const kunci = `ujian-${id}`, lama = data().ujian[id];
  const html = `<div class="layar"><h1 class="tersembunyi">${aman(judul)}</h1><div class="palang"><div class="nama"><a class="bulat" href="${pulang}" aria-label="Keluar dari ujian">${ikon('tutup')}</a><span>${aman(judul)}</span></div><div data-waktu></div><div></div></div><div class="tubuh"></div><div class="bawah"></div></div>`;
  return { judul, mapel, fokus: true, fokusSendiri: true, html, pasang(el) {
    const tubuh = $('.tubuh', el), bawah = $('.bawah', el), papan = $('[data-waktu]', el); let S = ambilSesi(kunci), soal = null, detak = null;
    const simpan = () => simpanSesi(kunci, S), sisa = () => Math.max(0, Math.round((S.mulai + menitnya * 60000 - Date.now()) / 1000));

    const pembuka = () => {
      tubuh.innerHTML = `<div class="hasil">${kancil('baca')}<h2>${aman(judul)}</h2><p>${cakupan}</p>${lama?.length ? `<p><b>Nilai terakhir ${lama[lama.length - 1].nilai}</b>, terbaik ${Math.max(...lama.map((x) => x.nilai))}.</p>` : ''}</div><details class="tanya-jawab kisi"><summary>Topik yang bisa keluar (${kisi.length})</summary><ul>${kisi.map((x) => `<li>${x}</li>`).join('')}</ul></details><fieldset class="pilih-cara"><legend class="tersembunyi">Cara mengerjakan</legend><label><input type="radio" name="cara" value="simulasi" checked><b>Seperti ujian</b><span>${menitnya} menit. Waktunya tetap berjalan walau halaman ditutup.</span></label><label><input type="radio" name="cara" value="santai"><b>Santai</b><span>Tanpa batas waktu. Boleh berhenti lalu dilanjutkan.</span></label></fieldset><p class="tengah">${jumlah} soal. Penjelasannya muncul setelah semua dikumpulkan.</p>`;
      bawah.innerHTML = '<button type="button" class="tb" data-mulai>Mulai</button>';
      $('[data-mulai]', bawah).addEventListener('click', () => { S = { benih: Math.floor(Math.random() * 2 ** 31) + 1, cara: $('input[name=cara]:checked', tubuh).value, mulai: Date.now(), jawab: [], ragu: [], i: 0 }; simpan(); jalan(); });
    };
    const jalan = () => {
      soal = buatUjian(isi, jumlah, S.benih);
      if (S.cara === 'simulasi') { papan.innerHTML = `<span class="waktu" role="timer" aria-label="Sisa waktu">${ikon('jam', 20)}<span></span></span><span class="tersembunyi" role="status"></span>`; const t = () => { const d = sisa(); $('.waktu span', papan).textContent = jamnya(d); $('.waktu', papan).classList.toggle('genting', d < 180); if (d === 300 || d === 60) $('[role=status]', papan).textContent = `Sisa waktu ${d / 60} menit`; if (d <= 0) { clearInterval(detak); kumpul(true); } }; clearInterval(detak); detak = setInterval(t, 1000); t(); if (sisa() <= 0) return; } else papan.innerHTML = '<span class="waktu">Tanpa waktu</span>';
      buka(S.i);
    };
    const nomor = () => `<nav class="nomor-soal" aria-label="Nomor soal">${soal.map((_, i) => { const a = S.jawab[i] != null, r = S.ragu[i]; return `<button type="button" data-ke="${i}" class="${r ? 'ragu' : a ? 'isi' : ''}" ${i === S.i ? 'aria-current="true"' : ''} aria-label="Soal ${i + 1}, ${r ? 'ragu-ragu' : a ? 'sudah dijawab' : 'belum dijawab'}">${i + 1}</button>`; }).join('')}</nav>`;
    const buka = (i) => {
      S.i = i; simpan(); if (bersuara) hentikan(); else diam(); const q = soal[i], akhir = i === soal.length - 1;
      tubuh.innerHTML = `${nomor()}${htmlSoal(q, { besar, bersuara })}`; const f = $('#jawab', el); isikan(f, q, S.jawab[i]); pasangSoal(f, q, undefined, { bersuara });
      f.addEventListener('change', () => { S.jawab[i] = jawaban(f, q); simpan(); $('.nomor-soal', el).outerHTML = nomor(); ikat(); tombol(); });
      f.addEventListener('submit', (e) => { e.preventDefault(); if (!akhir) buka(i + 1); });
      ikat(); tombol(); window.scrollTo(0, 0); if (document.activeElement === document.body) $('.tanya', tubuh).focus({ preventScroll: true });
    };
    const ikat = () => $$('[data-ke]', el).forEach((t) => t.addEventListener('click', () => { buka(Number(t.dataset.ke)); $(`[data-ke="${S.i}"]`, el).focus({ preventScroll: true }); }));
    const tombol = () => {
      const i = S.i, akhir = i === soal.length - 1, isiN = S.jawab.filter((x) => x != null).length, cukup = isiN >= Math.ceil(soal.length / 2);
      bawah.innerHTML = `<button type="button" class="tb kedua kecil" data-ragu aria-pressed="${Boolean(S.ragu[i])}">${S.ragu[i] ? 'Tidak ragu lagi' : 'Tandai ragu'}</button><span style="margin-right:auto"></span>${i ? `<button type="button" class="bulat" data-mundur aria-label="Soal sebelumnya">${ikon('kembali')}</button>` : ''}${akhir || isiN === soal.length ? `<button type="button" class="tb" data-kumpul ${cukup ? '' : 'disabled'}>Kumpulkan</button>` : `<button type="button" class="tb" data-lanjut>Berikutnya</button>`}`;
      $('[data-ragu]', bawah).addEventListener('click', () => { S.ragu[i] = !S.ragu[i]; simpan(); $('.nomor-soal', el).outerHTML = nomor(); ikat(); tombol(); $('[data-ragu]', bawah).focus(); });
      $('[data-mundur]', bawah)?.addEventListener('click', () => buka(i - 1)); $('[data-lanjut]', bawah)?.addEventListener('click', () => buka(i + 1));
      $('[data-kumpul]', bawah)?.addEventListener('click', async () => { const belum = soal.length - S.jawab.filter((x) => x != null).length, ragu = S.ragu.filter(Boolean).length; const t = belum || ragu ? `${[belum && `${belum} soal belum dijawab`, ragu && `${ragu} soal masih ditandai ragu`].filter(Boolean).join(' dan ')}.` : 'Semua soal sudah dijawab.'; if (await dialog({ judul: 'Kumpulkan sekarang?', isi: `<p>${t}</p>`, tombol: [{ teks: 'Kumpulkan', nilai: true }, { teks: 'Periksa lagi', nilai: null }] })) kumpul(false); });
      if (akhir && !cukup) bawah.insertAdjacentHTML('afterbegin', `<span class="kecil" style="width:100%">Jawab paling sedikit ${Math.ceil(soal.length / 2)} soal untuk mengumpulkan.</span>`);
    };
    const kumpul = (habis) => {
      if (bersuara) hentikan(); clearInterval(detak); $$('dialog').forEach((d) => d.close()); papan.innerHTML = '';
      const hasil = soal.map((q, i) => (S.jawab[i] == null ? { benar: false, belok: null, jelas: 'Soal ini belum dijawab.' } : periksa(q, S.jawab[i]))), benar = hasil.filter((x) => x.benar).length, nilai = Math.round((benar / soal.length) * 100), menit = Math.min(menitnya, Math.max(1, Math.round((Date.now() - S.mulai) / 60000)));
      soal.forEach((q, i) => { if (S.jawab[i] != null) catatSoal(q, hasil[i], S.jawab[i]); }); catatUjian(id, nilai, S.cara === 'simulasi' ? menit : 0); hapusSesi(kunci); bunyi.selesai();
      const T = {}; soal.forEach((q, i) => { const t = (T[q.topik] ||= [0, 0]); t[1]++; if (hasil[i].benar) t[0]++; });
      const J = S.jawab, waktunya = S.cara === 'simulasi'; S = null;
      tubuh.innerHTML = `<div class="hasil">${kancil(nilai >= 80 ? 'sorak' : nilai >= 50 ? 'halo' : 'baca')}<h2 tabindex="-1">${habis ? 'Waktunya habis' : 'Ujian selesai'}</h2><p class="nilai-besar"><span class="tersembunyi">Nilai </span>${nilai}<small>dari 100</small></p><p>${benar} dari ${soal.length} soal benar${waktunya ? `, dalam ${menit} menit` : ''}.</p></div>
<div class="kotak" style="margin-top:22px"><h2>Per topik</h2>${Object.entries(T).map(([t, [b, n]]) => `<div class="topik-baris"><p><b>${t}</b></p><p>${b} dari ${n}</p><div class="bilah" style="grid-column:1/-1"><i style="width:${(b / n) * 100}%"></i></div></div>`).join('')}</div>
<div class="tumpuk"><h2 style="font-size:26px">Pembahasan</h2>${soal.map((q, i) => `<details class="ulas ${hasil[i].benar ? '' : 'salah'}"><summary><span class="nomor">${i + 1}</span><span>${q.tanya}<span class="tersembunyi">, ${hasil[i].benar ? 'benar' : 'belum tepat'}</span></span>${ikon('lanjut')}</summary><div class="isi">${q.gambar ? `<div class="gambar">${q.gambar}</div>` : ''}<p>Jawabanmu: <b>${jawabTampil(q, J[i])}</b>${hasil[i].benar ? ', tepat.' : hasil[i].belok == null ? '' : '.'}</p>${rute(q, hasil[i], J[i])}</div></details>`).join('')}</div>`;
      bawah.innerHTML = `<button type="button" class="tb kedua" data-ulang>${ikon('ulang', 20)}Soal baru</button>${lanjut ? '<a class="tb" href="#mulai">Lanjut belajar</a>' : `<a class="tb" href="${pulang}">Selesai</a>`}`;
      $('[data-ulang]', bawah).addEventListener('click', () => document.dispatchEvent(new Event('jk:ulang'))); window.scrollTo(0, 0); $('h2', tubuh).focus({ preventScroll: true });
    };
    if (S) jalan(); else pembuka();
    return () => clearInterval(detak);
  } };
}
