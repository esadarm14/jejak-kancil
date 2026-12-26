// Rapor: apa yang sudah kuat, di langkah mana sering keliru, dan jalan pintas untuk melatihnya lagi.
import { $, $$, aman, n } from '../alat.js';
import { KONFIG } from '../konfig.js';
import { kemasRapor, bukaKiriman } from '../kiriman.js';
import { kancil, ikon } from '../gambar.js';
import { KELAS, namaMapel, cariBab, babKelas, punyaLangkah } from '../kurikulum.js';
import { buatSoal, periksa } from '../soal/mesin.js';
import { rute, jawabTampil } from '../soal-ui.js';
import { ombak, remah, dialog, pesan } from '../ui.js';
import { profil, data, runtun, hariIni } from '../simpan.js';
import { daftarTopik } from '../maju.js';
import { simpanSesi, hapusSesi } from '../sesi.js';

const URUT = ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima'];
const namaUjian = (id) => { const s = id.match(/^s-(\d)-([a-z]+)-(sts|sas)(?:-([12]))?$/), t = id.match(/^t-([69])-([a-z]+)$/); if (t) return `TKA ${namaMapel(t[2], +t[1])}, ${KELAS[t[1]].nama}`; if (s) return babKelas(+s[1], s[2]).length ? `${s[3].toUpperCase()}${s[4] ? ` semester ${s[4]}` : ''} ${namaMapel(s[2], +s[1])}, ${KELAS[s[1]].nama}` : null; const b = cariBab(id); return b ? `${b.judul}, ${KELAS[b.kelas].nama}` : null; };
const tautUjian = (id) => (id.startsWith('s-') ? `#sumatif-${id.slice(2)}` : id.startsWith('t-') ? `#tka-${id.slice(2)}` : `#ujian-${id}`);

const letak = (t) => { if (!punyaLangkah(t.resep)) return ''; const m = Math.max(0, ...t.belok), i = t.belok.indexOf(m); if (m < 1) return ''; const l = buatSoal(t.resep, t.p, 4321).langkah[i]; return l ? `<p>Paling sering keliru di langkah ${URUT[i] || i + 1}. Contohnya: ${l}</p>` : ''; };
const baris = (t, i, tombol = true) => `<div class="topik-baris" data-mapel="${t.mapel}"><p><b>${t.judul}</b></p>${tombol && tombol !== 'lihat' ? `<button type="button" class="tb kedua kecil" data-latih="${aman(t.kunci)}" aria-label="Latih lagi ${aman(t.judul)}">Latih lagi</button>` : ''}<div class="bilah" role="img" aria-label="${t.persen} persen benar"><i style="width:${t.persen}%"></i></div><p class="redup">${t.persen}% benar dari ${t.b + t.s} soal</p>${tombol === 'penuh' || tombol === 'lihat' ? `<div style="grid-column:1/-1">${letak(t)}</div>` : ''}</div>`;
const tanggalPanjang = (s) => { const [y, b, h] = s.split('-').map(Number); return new Date(y, b - 1, h).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); };

/** Dialog kirim rapor. Tautannya memuat keadaan rapor saat dibuat, dan bisa dibuka tanpa akun. */
export function kirimRapor() {
  const p = profil(), nama = p.nama || 'anak', url = `${KONFIG.situs}#rapor-${kemasRapor({ nama: p.nama || '', kelas: p.kelas ?? null, data: data(), tanggal: hariIni() })}`;
  const wa = `https://wa.me/?text=${encodeURIComponent(`Rapor belajar ${nama} di ${KONFIG.nama}, ${tanggalPanjang(hariIni())}:\n${url}`)}`;
  return dialog({ judul: 'Kirim ke HP orang tua', isi: `<p>Orang tua cukup mengetuk tautannya. Tidak perlu akun dan tidak perlu memasang apa pun.</p><p class="baris" style="margin:18px 0"><a class="tb" href="${wa}" target="_blank" rel="noopener">Kirim lewat WhatsApp</a><button type="button" class="tb kedua" data-salin-rapor>Salin tautan</button></p><p class="redup">Isinya nama panggilan, nilai per topik, dan nilai ujian sampai hari ini. Siapa pun yang punya tautannya bisa membukanya, jadi kirim ke orang tua saja. Kirim lagi kalau ingin yang terbaru.</p>`,
    pasang: (d) => $('[data-salin-rapor]', d).addEventListener('click', async () => { try { await navigator.clipboard.writeText(url); pesan('Tautan rapor tersalin.'); } catch { pesan('Tidak bisa menyalin di sini. Pakai tombol WhatsApp.'); } }) });
}

/** Rapor yang dibuka dari tautan. Tidak mengubah data di perangkat ini. */
export function raporKiriman(kode) {
  const r = bukaKiriman(kode), T = r ? daftarTopik(r.topik, r.kelas ?? 0) : [], total = T.reduce((a, t) => a + t.b + t.s, 0);
  if (!r || !total) return { judul: 'Rapor', html: `<section class="pita buih"><div class="hasil">${kancil('pikir')}<h1>Tautan rapornya tidak lengkap</h1><p>Mungkin terpotong saat dikirim. Minta dikirim ulang dari halaman Rapor di perangkat anak.</p><p class="baris"><a class="tb" href="#beranda">Ke beranda</a></p></div></section>` };
  const benar = T.reduce((a, t) => a + t.b, 0), lemah = T.filter((t) => t.s > 0 && t.persen < 80).sort((a, b) => a.persen - b.persen || b.s - a.s).slice(0, 5), kuat = T.filter((t) => !lemah.includes(t)).sort((a, b) => b.persen - a.persen), U = r.ujian.map((u) => ({ ...u, judul: namaUjian(u.id) })).filter((u) => u.judul);
  return { judul: r.nama ? `Rapor ${r.nama}` : 'Rapor belajar', html: `<section class="panji"><div><h1>${r.nama ? `Rapor ${aman(r.nama)}` : 'Rapor belajar'}</h1><p>${r.kelas != null ? `${KELAS[r.kelas].nama}. ` : ''}Keadaan sampai ${tanggalPanjang(r.tanggal)}.</p></div>${kancil('baca').replace('<svg ', '<svg style="width:120px;margin:-8px 0 -46px" ')}</section>
<section class="pita dalam" style="padding-block:30px 40px"><div class="angka-angka">${[[n(total), 'soal dikerjakan'], [`${Math.round((benar / total) * 100)}%`, 'langsung benar'], [n(r.hari), 'hari belajar']].map(([a, b]) => `<div style="background:var(--laut-malam)"><b>${a}</b>${b}</div>`).join('')}</div></section>
<section class="pita buih">${ombak('var(--buih)')}<div class="dua-kolom"><div>${lemah.length ? `<div class="kotak"><h2>Perlu diulang</h2>${lemah.map((t, i) => baris(t, i, 'lihat')).join('')}</div>` : ''}${kuat.length ? `<div class="kotak"><h2>${lemah.length ? 'Topik lainnya' : 'Topik yang dikerjakan'}</h2>${kuat.map((t, i) => baris(t, i, false)).join('')}</div>` : ''}</div>
<div>${U.length ? `<div class="kotak"><h2>Nilai ujian terakhir</h2>${U.map((u) => `<div class="topik-baris"><p><b>${u.judul}</b></p><p><b>${u.nilai}</b></p></div>`).join('')}</div>` : ''}<div class="kotak"><h2>Cara membantu</h2><p>${lemah.length ? `Mulai dari ${lemah[0].judul.toLowerCase()}. Buka babnya di perangkat anak, lalu baca ringkasannya bersama.` : 'Belum ada topik yang tertinggal. Ajak anak mencoba bab berikutnya.'}</p><p style="margin-top:14px"><a class="tb kedua kecil" href="${lemah.length ? `#bab-${lemah[0].bab}` : '#kelas'}">${lemah.length ? 'Lihat babnya' : 'Lihat semua kelas'}</a></p></div></div></div></section>` };
}

export function rapor() {
  const p = profil(), d = data(), T = daftarTopik(), total = T.reduce((a, t) => a + t.b + t.s, 0), benar = T.reduce((a, t) => a + t.b, 0), hari = runtun();
  if (!total) return { judul: 'Rapor', html: `<section class="pita buih"><div class="hasil">${kancil('pikir')}<h1>Rapornya masih kosong</h1><p>Kerjakan satu misi dulu. Setelah itu di sini terlihat topik yang sudah kuat dan yang perlu diulang.</p><p class="baris"><a class="tb" href="${p.kelas != null ? `#kelas-${p.kelas}` : '#kelas'}">Mulai belajar</a></p></div></section>` };
  const lemah = T.filter((t) => t.s > 0 && t.persen < 80).sort((a, b) => a.persen - b.persen || b.s - a.s).slice(0, 5);
  const kelompok = {}; T.forEach((t) => (kelompok[`${t.kelas}|${t.mapel}`] ||= []).push(t));
  const U = Object.entries(d.ujian).map(([id, l]) => ({ id, l, nama: namaUjian(id) })).filter((x) => x.nama && x.l.length);
  const salah = [...d.salah].reverse().map((s) => { try { const q = buatSoal(s.resep, s.p, s.benih, s.bentuk); if (q.tipe === 'bs' || (q.tipe === 'pg' && !q.opsi[s.jawab])) return null; return { q, s, h: periksa(q, s.jawab) }; } catch { return null; } }).filter((x) => x && !x.h.benar).slice(0, 8);
  const html = `<section class="panji">${remah([['Beranda', '#beranda'], ['Rapor']])}<div><h1>${p.nama ? `Rapor ${aman(p.nama)}` : 'Rapor belajar'}</h1><p>${lemah.length ? `Yang paling perlu diulang sekarang: ${lemah[0].judul.toLowerCase()}.` : 'Belum ada topik yang tertinggal. Lanjutkan!'}</p><p class="baris" style="margin-top:18px"><button type="button" class="tb" data-kirim>Kirim ke HP orang tua</button></p></div></section>
<section class="pita dalam" style="padding-block:30px 40px"><div class="angka-angka"><div style="background:var(--laut-malam)"><b>${n(total)}</b>soal dikerjakan</div><div style="background:var(--laut-malam)"><b>${Math.round((benar / total) * 100)}%</b>langsung benar</div><div style="background:var(--laut-malam)"><b>${d.hari.length}</b>hari belajar</div><div style="background:var(--laut-malam)"><b>${hari}</b>hari berturut-turut</div></div></section>
<section class="pita buih">${ombak('var(--buih)')}<div class="dua-kolom"><div>${lemah.length ? `<div class="kotak"><h2>Sering salah belok</h2>${lemah.map((t, i) => baris(t, i, 'penuh')).join('')}</div>` : ''}
${Object.entries(kelompok).sort().map(([k, l]) => { const [c, m] = k.split('|'); return `<div class="kotak"><h2>${namaMapel(m, +c)}, ${KELAS[c].nama}</h2>${l.sort((a, b) => b.persen - a.persen).map((t, i) => baris(t, i, t.persen < 100)).join('')}</div>`; }).join('')}</div>
<div>${U.length ? `<div class="kotak"><h2>Nilai ujian</h2>${U.map((u) => `<div class="topik-baris"><p><a href="${tautUjian(u.id)}"><b>${u.nama}</b></a></p><p><b>${u.l[u.l.length - 1].nilai}</b></p><p class="redup" style="grid-column:1/-1">${u.l.length > 1 ? `Dari yang pertama: ${u.l.slice(-6).map((x) => x.nilai).join(', ')}` : 'Baru satu kali dikerjakan'}</p></div>`).join('')}</div>` : ''}
${salah.length ? `<div class="kotak"><h2>Belokan terakhir</h2><div class="tumpuk" style="margin-top:0">${salah.map(({ q, s, h }) => `<details class="ulas salah" style="background:var(--kabut)"><summary><span class="nomor">${ikon('tutup', 20)}</span><span>${q.tanya}</span>${ikon('lanjut')}</summary><div class="isi">${q.gambar ? `<div class="gambar">${q.gambar}</div>` : ''}<p>Jawabanmu waktu itu: <b>${jawabTampil(q, s.jawab)}</b></p>${rute(q, h, s.jawab)}</div></details>`).join('')}</div></div>` : ''}
<div class="kotak"><h2>Untuk pendamping</h2><p>Cadangan kemajuan, profil anak, dan lembar latihan ada di halaman orang tua dan guru.</p><p style="margin-top:14px"><a class="tb kedua kecil" href="#pendamping">Buka halamannya</a></p></div></div></div></section>`;
  return { judul: 'Rapor', html, pasang(el) {
    $('[data-kirim]', el).addEventListener('click', kirimRapor);
    $$('[data-latih]', el).forEach((t) => t.addEventListener('click', () => { const x = T.find((y) => y.kunci === t.dataset.latih); hapusSesi('latihan-jalan'); simpanSesi('latihan', { judul: x.judul, isi: [[x.resep, x.p]], kelas: x.kelas, mapel: x.mapel }); location.hash = '#latihan'; }));
  } };
}
