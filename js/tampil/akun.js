// Halaman akun, paket akses, pembayaran, dan pengelola pesanan.
import { KONFIG, tautanTanya } from '../konfig.js';
import { LAB } from '../lab/semua.js';
import { bakso } from '../adegan-promo.js';
import { $, $$, aman, rp } from '../alat.js';
import { kancil, ikon } from '../gambar.js';
import { ombak, dialog, pesan } from '../ui.js';
import { BAB, JUMLAH_MISI } from '../kurikulum.js';
import { berakun, berjualan, pengguna, aksesBerlaku, daftar, masuk, keluar, lupaSandi, gantiSandi, hapusAkun, perbarui, buatPesanan, bayarMidtrans, pesananku, semuaPesanan, prosesPesanan, bacaKunjungan } from '../akun.js';
import { ASAL, LANGKAH, jumlahkan, tautanAsal } from '../hitung.js';

const ulang = () => document.dispatchEvent(new Event('jk:ulang'));
const tanggal = (t) => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
const paketnya = (id) => KONFIG.paket.find((p) => p.id === id), bayarnya = (id) => KONFIG.bayar.find((b) => b.id === id);
const STATUS = { menunggu: 'Menunggu pembayaran', lunas: 'Lunas', batal: 'Dibatalkan' };
let tab = 'masuk', tujuan = null, kabar = null, mintaSandi = false;
/** Dipanggil saat tautan dari email dibuka. */
export const aturTautan = (h) => { if (h.galat) kabar = h.galat; mintaSandi = Boolean(h.sandi); };
/** Menjalankan pekerjaan sambil mengunci tombolnya, dan menampilkan galat di tempat yang terlihat. */
async function kerja(tombol, papan, f) { if (tombol.disabled) return; tombol.disabled = true; papan.hidden = true; try { await f(); } catch (e) { if (e.status === 401 && !pengguna()) { kabar = e.message; tab = 'masuk'; if (location.hash === '#akun') ulang(); else location.hash = '#akun'; return; } papan.textContent = e.message; papan.hidden = false; } finally { tombol.disabled = false; } }
const papan = (t = '') => `<p class="galat-akun" role="alert" data-galat ${t ? '' : 'hidden'}>${aman(t)}</p>`;
const isianSandi = (id, label, baru) => `<div class="isian"><label for="${id}">${label}</label><input id="${id}" name="sandi" type="password" required minlength="${baru ? 8 : 1}" autocomplete="${baru ? 'new-password' : 'current-password'}">${baru ? '<p class="kecil redup">Paling sedikit 8 huruf dan angka.</p>' : ''}</div>`;

/** Penawaran selama pembayaran belum dibuka untuk umum: harganya ditulis apa adanya, dan semuanya masih gratis. */
function penawaran() {
  const dasar = KONFIG.paket[0].harga;
  const html = `<section class="panji"><div><h1>Sebulan belajar, seharga semangkuk bakso</h1><p>${rp(dasar)} untuk satu keluarga, berapa pun anaknya.</p></div><div class="bakso-panji">${bakso}</div></section>
<section class="pita putih">${ombak('#fff')}<div class="catatan masih-gratis"><div><b>Sekarang masih gratis.</b> Pembayarannya belum dibuka, jadi semua kelas bisa langsung dipakai tanpa akun.</div><a class="tb" href="#kelas">Mulai gratis</a></div>
<h2 style="margin-top:44px">Harganya nanti</h2><ul class="harga-nanti">${KONFIG.paket.map((p) => `<li><b>${p.nama}</b><strong>${rp(p.harga)}</strong><span>${p.bulan > 1 ? `Sekitar ${rp(Math.round(p.harga / p.bulan))} per bulan` : 'Untuk mencoba sebulan'}</span></li>`).join('')}</ul><p style="margin-top:16px">Sekali bayar untuk masa yang dipilih. Tidak ada tagihan otomatis.</p>
<div class="dua-kolom" style="margin-top:44px"><div class="prosa"><div class="isi-prosa"><h2 style="margin-top:0">Yang didapat</h2><ul><li>${BAB.length} bab dan ${JUMLAH_MISI} misi, TK sampai kelas 9.</li><li>${LAB.length} lab untuk bermain dan mencoba.</li><li>Misi harian dan album stiker.</li><li>Latihan STS, SAS, dan TKA.</li><li>Lembar latihan siap cetak.</li><li>Rapor yang bisa dibuka di HP orang tua.</li></ul></div></div><div class="prosa"><div class="isi-prosa"><h2 style="margin-top:0">Yang tetap gratis</h2><ul><li>Bab 1 di setiap mata pelajaran.</li><li>Semua lab.</li><li>Rapor untuk orang tua.</li></ul>${KONFIG.tanya ? `<h2>Masih ragu?</h2><p>Tanya dulu saja, tidak harus membeli.</p><p class="baris"><a class="tb wa" target="_blank" rel="noopener" href="${tautanTanya(`Halo ${KONFIG.pemilik}, saya mau tanya tentang ${KONFIG.nama}.`)}">${ikon('obrol', 22)}Tanya lewat WhatsApp</a></p>` : ''}</div></div></div></section>`;
  return { judul: 'Penawaran', html };
}
export function akses() {
  if (!berjualan) return penawaran();
  const u = pengguna(), dasar = KONFIG.paket[0].harga;
  const kartu = KONFIG.paket.map((p) => { const b = Math.round(p.harga / p.bulan), h = Math.round((1 - b / dasar) * 100); return `<label class="paket"><input type="radio" name="paket" value="${p.id}" ${p.id === '6b' ? 'checked' : ''}><b>${p.nama}</b><strong>${rp(p.harga)}</strong><span>${p.bulan > 1 ? `Sekitar ${rp(b)} per bulan, hemat ${h}%` : 'Untuk mencoba sebulan'}</span></label>`; }).join('');
  const html = `<section class="panji"><div><h1>Akses Keluarga</h1><p>Satu akun untuk semua anak di rumah, TK sampai kelas 9.</p></div>${kancil('sorak').replace('<svg ', '<svg style="width:128px;margin:-8px 0 -46px" ')}</section>
<section class="pita putih">${ombak('#fff')}${aksesBerlaku() && u.sampai ? `<div class="catatan" style="margin-bottom:24px"><b>Aksesmu aktif sampai ${tanggal(u.sampai)}.</b> Membeli lagi menambah masanya.</div>` : ''}<form data-pilih><fieldset><legend class="judul-legenda">Pilih lamanya</legend><div class="daftar-paket">${kartu}</div></fieldset><p class="baris" style="margin-top:24px"><button class="tb" type="submit">Lanjut ke pembayaran</button><a class="tb kedua" href="#kelas">Coba Bab 1 gratis dulu</a></p></form>
<div class="dua-kolom" style="margin-top:48px"><div class="prosa"><div class="isi-prosa"><h2 style="margin-top:0">Yang terbuka</h2><ul><li>Semua ${BAB.length} bab dan ${JUMLAH_MISI} misi, di semua kelas dan mata pelajaran.</li><li>Latihan STS, SAS, dan TKA kelas 6 dan 9.</li><li>Lembar latihan siap cetak dengan soal yang selalu baru.</li><li>Langkah lengkap <a href="#tujuan">Siap SAS, paham porogapit, dan tujuan lain</a>.</li><li>Kemajuan anak tersimpan di akun dan ikut ke perangkat lain.</li></ul></div></div><div class="prosa"><div class="isi-prosa"><h2 style="margin-top:0">Yang tetap gratis</h2><ul><li>Bab 1 di setiap mata pelajaran, lengkap sampai ujian babnya.</li><li>Semua lab.</li><li>Rapor yang bisa dikirim ke HP orang tua.</li></ul><h2>Cara bayar</h2><p>Bayar otomatis lewat Midtrans dengan QRIS, e-wallet, atau virtual account, dan aksesnya langsung terbuka. Bisa juga transfer manual ke ${KONFIG.bayar.filter((b) => b.nomor).map((b) => b.nama).join(', ')}, lalu kirim buktinya lewat WhatsApp untuk kami periksa.</p></div></div></div></section>`;
  return { judul: 'Akses Keluarga', html, pasang(el) { $('[data-pilih]', el).addEventListener('submit', (e) => { e.preventDefault(); const r = `#bayar-${new FormData(e.target).get('paket')}`; if (!pengguna()) { tujuan = r; tab = 'daftar'; location.hash = '#akun'; } else location.hash = r; }); } };
}

export function bayar(id) {
  const p = berjualan && paketnya(id); if (!p) return null; if (!pengguna()) { tujuan = `#bayar-${id}`; return { pindah: 'akun' }; }
  const html = `<section class="panji"><div><h1>Bayar ${rp(p.harga)}</h1><p>Akses Keluarga ${p.nama}.</p></div></section><section class="pita putih">${ombak('#fff')}<div class="bayar"><fieldset><legend class="judul-legenda">Bayar lewat apa?</legend><div class="cara-bayar">${KONFIG.bayar.map((b, i) => `<label><input type="radio" name="metode" value="${b.id}" ${i ? '' : 'checked'}><b>${b.nama}</b></label>`).join('')}</div></fieldset><div data-rinci aria-live="polite"></div></div></section>`;
  return { judul: `Bayar ${p.nama}`, html, pasang(el) {
    const wadah = $('[data-rinci]', el); let giliran = 0;
    const tampil = async () => {
      const b = bayarnya($('[name=metode]:checked', el).value), g = ++giliran; 
      if (b.id === 'midtrans') {
        wadah.innerHTML = `<div class="rinci-bayar"><p>QRIS, GoPay, ShopeePay, atau virtual account bank. Pilihannya muncul di halaman Midtrans.</p><p class="nomor-rek"><span>Jumlah <b>${rp(p.harga)}</b></span></p><p>Akses terbuka sendiri setelah pembayaran berhasil. Tidak perlu mengirim bukti.</p></div>${papan()}<p class="baris"><button type="button" class="tb" data-midtrans>Bayar ${rp(p.harga)}</button></p>`;
        $('[data-midtrans]', wadah).addEventListener('click', (e) => kerja(e.target, $('[data-galat]', wadah), async () => { location.assign(await bayarMidtrans(id)); })); return;
      }
      wadah.innerHTML = '<p class="redup">Menyiapkan pesanan…</p>'; let o;
      try { o = await buatPesanan(id, b.id); } catch (e) { if (g === giliran) { wadah.innerHTML = papan(e.message) + '<button type="button" class="tb kedua" data-lagi>Coba lagi</button>'; $('[data-lagi]', wadah).addEventListener('click', tampil); } return; }
      if (g !== giliran) return;
      const nama = b.atasNama ? `<p>Atas nama <b>${aman(b.atasNama)}</b>. Cocokkan namanya sebelum mengirim.</p>` : '<p>Periksa nama penerimanya sebelum mengirim. Kalau ragu, tanya dulu lewat WhatsApp.</p>';
      wadah.innerHTML = `<div class="rinci-bayar"><p class="kecil redup">Nomor rekening ${b.nama}</p><p class="nomor-rek"><b>${b.nomor}</b><button type="button" class="tb kedua kecil" data-salin="${b.nomor}">Salin</button></p>${nama}<p class="nomor-rek"><span>Jumlah <b>${rp(o.harga)}</b></span><button type="button" class="tb kedua kecil" data-salin="${o.harga}">Salin</button></p><p>Kode pesanan <b>${aman(o.kode)}</b></p></div>
<ol class="langkah-bayar"><li>Bayar tepat ${rp(o.harga)}.</li><li>Kirim bukti pembayarannya lewat tombol di bawah.</li><li>Kami periksa, lalu aksesmu dibuka.</li></ol><p class="baris"><a class="tb" target="_blank" rel="noopener" href="${tautanTanya(`Halo ${KONFIG.pemilik}, saya sudah membayar Akses Keluarga ${KONFIG.nama}.\nKode: ${o.kode}\nPaket: ${p.nama}, ${rp(o.harga)}\nLewat: ${b.nama}\nEmail akun: ${o.email}\nBerikut bukti pembayarannya.`)}">Kirim bukti lewat WhatsApp</a><a class="tb kedua" href="#akun">Lihat status pesanan</a></p>`;
      $$('[data-salin]', wadah).forEach((t) => t.addEventListener('click', async () => { try { await navigator.clipboard.writeText(t.dataset.salin); pesan('Tersalin.'); } catch { pesan('Tidak bisa menyalin. Tekan lama nomornya.'); } }));
    };
    $$('[name=metode]', el).forEach((r) => r.addEventListener('change', tampil)); tampil();
  } };
}

export function akun() {
  if (!berakun) return null; const u = pengguna(); return u ? (mintaSandi ? sandiBaru() : ruang(u)) : pintu();
}
function pintu() {
  const baru = tab === 'daftar', k = kabar, tutup = baru && !KONFIG.daftarBuka; kabar = null;
  const html = `<section class="panji"><div><h1>${baru ? 'Buat akun orang tua' : 'Masuk'}</h1><p>${tujuan?.startsWith('#bayar') ? 'Satu langkah lagi sebelum membayar.' : 'Kemajuan anak ikut tersimpan di akun.'}</p></div></section><section class="pita putih">${ombak('#fff')}<div class="kotak-akun"><div class="tab-akun"><button type="button" data-tab="masuk" aria-pressed="${!baru}">Masuk</button><button type="button" data-tab="daftar" aria-pressed="${baru}">Buat akun</button></div>
${tutup ? `<h2>Pendaftaran segera dibuka</h2><p style="margin:12px 0 20px">Semua kelas dan lab sudah bisa dipakai tanpa akun. Kemajuan anak tersimpan di perangkat ini.</p><p class="baris"><a class="tb" href="#kelas">Mulai belajar</a>${KONFIG.tanya ? `<a class="tb kedua" target="_blank" rel="noopener" href="${tautanTanya(`Halo ${KONFIG.pemilik}, kabari saya kalau pendaftaran akun ${KONFIG.nama} sudah dibuka.`)}">Kabari saya lewat WhatsApp</a>` : ''}</p>` : ''}<form data-akun ${tutup ? 'hidden' : ''}>${papan(k || '')}<div class="isian"><label for="em">Email orang tua</label><input id="em" name="email" type="email" required autocomplete="email" inputmode="email"></div>${isianSandi('sd', 'Kata sandi', baru)}${baru ? '<label class="setuju"><input type="checkbox" required><span>Saya orang tua atau wali, dan setuju dengan <a href="#syarat">Syarat</a> dan <a href="#privasi">Privasi</a>.</span></label>' : ''}<p class="baris" style="margin-top:20px"><button class="tb" type="submit">${baru ? 'Buat akun' : 'Masuk'}</button>${baru ? '' : '<button type="button" class="tb kedua" data-lupa>Lupa kata sandi</button>'}</p></form></div></section>`;
  return { judul: baru ? 'Buat akun' : 'Masuk', html, pasang(el) {
    const f = $('[data-akun]', el), g = $('[data-galat]', el), t = $('[type=submit]', f);
    $$('[data-tab]', el).forEach((x) => x.addEventListener('click', () => { tab = x.dataset.tab; ulang(); }));
    f.addEventListener('submit', (e) => { e.preventDefault(); kerja(t, g, async () => { const email = f.email.value.trim(), langsung = baru ? await daftar(email, f.sandi.value) : (await masuk(email, f.sandi.value), true); if (!langsung) { $('.kotak-akun', el).innerHTML = `<h2>Periksa emailmu</h2><p style="margin-top:12px">Kami mengirim tautan ke <b>${aman(email)}</b>. Buka tautannya untuk mengaktifkan akun. Kalau belum ada, lihat juga folder spam. Kalau email ini sudah pernah didaftarkan, langsung masuk saja.</p>`; return; } const r = tujuan; tujuan = null; if (r) location.hash = r; else ulang(); }); });
    $('[data-lupa]', f)?.addEventListener('click', (e) => { if (!f.email.reportValidity()) return; kerja(e.target, g, async () => { await lupaSandi(f.email.value.trim()); pesan('Kalau email itu punya akun, tautan ganti kata sandi sudah dikirim.'); }); });
  } };
}
const sandiBaru = () => ({ judul: 'Kata sandi baru', html: `<section class="panji"><div><h1>Buat kata sandi baru</h1></div></section><section class="pita putih">${ombak('#fff')}<div class="kotak-akun"><form data-baru>${papan()}${isianSandi('sb', 'Kata sandi baru', true)}<p style="margin-top:20px"><button class="tb" type="submit">Simpan kata sandi</button></p></form></div></section>`, pasang(el) { const f = $('[data-baru]', el); f.addEventListener('submit', (e) => { e.preventDefault(); kerja($('[type=submit]', f), $('[data-galat]', el), async () => { await gantiSandi(f.sandi.value); mintaSandi = false; pesan('Kata sandi sudah diganti.'); ulang(); }); }); } });
const barisPesanan = (o) => `<b>${aman(o.kode)}</b><span>${paketnya(o.paket)?.nama || aman(o.paket)}, ${rp(o.harga)}, ${bayarnya(o.metode)?.nama || aman(o.metode)}</span><span class="status-pesanan ${aman(o.status)}">${STATUS[o.status] || aman(o.status)}</span><small>${tanggal(o.dibuat)}</small>`;
function ruang(u) {
  const aktif = aksesBerlaku();
  const html = `<section class="panji"><div><h1>Akunmu</h1><p>${aman(u.email)}</p></div></section><section class="pita putih">${ombak('#fff')}${papan()}<div class="dua-kolom"><div><h2>${!berjualan ? 'Semua kelas terbuka' : u.sampai && aktif ? `Akses aktif sampai ${tanggal(u.sampai)}` : u.pengelola ? 'Akses pengelola' : u.sampai ? 'Aksesmu sudah habis' : 'Belum berlangganan'}</h2><p style="margin:12px 0 20px">${!berjualan ? 'Pembayaran belum dibuka, jadi semuanya masih gratis.' : aktif ? 'Semua kelas dan bab terbuka.' : 'Bab 1 tiap mata pelajaran dan semua lab tetap bisa dipakai.'}</p><p class="baris"><a class="tb" href="#rapor">Rapor anak</a><a class="tb kedua" href="#pendamping">Ganti atau tambah anak</a>${u.pengelola ? '<a class="tb kedua" href="#pengunjung">Lihat pengunjung</a>' : ''}</p><p class="baris" style="margin-top:14px" ${berjualan ? '' : 'hidden'}><a class="tb kedua" href="#akses">${aktif ? 'Tambah masa akses' : 'Lihat pilihan akses'}</a><button type="button" class="tb kedua" data-cek>Periksa status</button>${u.pengelola ? '<a class="tb kedua" href="#pengelola">Kelola pesanan</a>' : ''}</p></div><div ${berjualan ? '' : 'hidden'}><h2>Pesanan</h2><div class="daftar-pesanan" data-pesanan><p class="redup">Memuat…</p></div></div></div>
<h2 style="margin-top:48px">Keluar atau hapus akun</h2><p style="margin:10px 0 16px">Kemajuan anak disimpan ke akun dulu, lalu dihapus dari perangkat ini.</p><p class="baris"><button type="button" class="tb kedua" data-keluar>Keluar</button><button type="button" class="tb kedua" data-hapus>Hapus akun</button></p></section>`;
  return { judul: 'Akun', html, pasang(el) {
    const g = $('[data-galat]', el), w = $('[data-pesanan]', el);
    let sisa = 6, tunggu = null; // sehabis dari Midtrans, kabar lunasnya bisa datang beberapa detik kemudian
    const muat = () => pesananku().then((l) => { w.innerHTML = l.length ? l.map((o) => `<div>${barisPesanan(o)}${o.status === 'menunggu' ? `<a href="#bayar-${aman(o.paket)}">Lanjut bayar</a>` : ''}</div>`).join('') : '<p>Belum ada pesanan.</p>';
      const baru = l.find((o) => o.metode === 'midtrans' && Date.now() - Date.parse(o.dibuat) < 36e5);
      if (baru?.status === 'lunas' && !aksesBerlaku()) return perbarui().then(() => { if (w.isConnected && aksesBerlaku()) { pesan('Pembayaran diterima. Aksesmu aktif.'); ulang(); } });
      if (baru?.status === 'menunggu' && sisa--) tunggu = setTimeout(() => { if (w.isConnected) muat(); }, 5000);
    }).catch((e) => { w.innerHTML = `<p>${aman(e.message)}</p>`; }); muat();
    $('[data-cek]', el).addEventListener('click', (e) => kerja(e.target, g, async () => { await perbarui(); pesan(aksesBerlaku() ? 'Aksesmu aktif.' : 'Belum aktif. Pembayaranmu mungkin masih diperiksa.'); ulang(); }));
    $('[data-keluar]', el).addEventListener('click', (e) => kerja(e.target, g, async () => { await keluar(); tab = 'masuk'; ulang(); }));
    $('[data-hapus]', el).addEventListener('click', async (e) => { if (await dialog({ judul: 'Hapus akun?', isi: '<p>Akun, sisa masa akses, riwayat pesanan, dan semua kemajuan anak terhapus dan tidak bisa dikembalikan.</p>', tombol: [{ teks: 'Hapus akun', nilai: true, kelas: 'bahaya' }, { teks: 'Batal', nilai: null }] })) kerja(e.target, g, async () => { await hapusAkun(); pesan('Akun sudah dihapus.'); ulang(); }); });
    return () => clearTimeout(tunggu);
  } };
}
export function pengelola() {
  if (!berjualan || !pengguna()?.pengelola) return null;
  return { judul: 'Kelola pesanan', html: `<section class="panji"><div><h1>Kelola pesanan</h1><p>Yang lewat Midtrans aktif sendiri. Untuk transfer, cocokkan dulu uang yang masuk, baru tekan Aktifkan.</p></div></section><section class="pita putih">${ombak('#fff')}${papan()}<div class="daftar-pesanan" data-pesanan><p class="redup">Memuat…</p></div></section>`, pasang(el) {
    const w = $('[data-pesanan]', el), g = $('[data-galat]', el);
    const muat = async () => {
      const l = await semuaPesanan(), t = l.filter((o) => o.status === 'menunggu' && o.metode !== 'midtrans'), r = l.filter((o) => o.status === 'lunas' || (o.status === 'batal' && o.metode !== 'midtrans'));
      w.innerHTML = `<h2>Menunggu (${t.length})</h2>${t.map((o) => `<div>${barisPesanan(o)}<span>${aman(o.email)}</span><span class="baris"><button type="button" class="tb kecil" data-id="${o.id}" data-ya="1">Aktifkan</button><button type="button" class="tb kedua kecil" data-id="${o.id}">Batalkan</button></span></div>`).join('') || '<p>Tidak ada pesanan yang menunggu.</p>'}<h2 style="margin-top:32px">Sudah diproses</h2>${r.map((o) => `<div>${barisPesanan(o)}<span>${aman(o.email)}</span></div>`).join('') || '<p>Belum ada.</p>'}`;
      $$('[data-id]', w).forEach((b) => b.addEventListener('click', async () => { const o = l.find((x) => x.id === Number(b.dataset.id)), ya = Boolean(b.dataset.ya); if (!(await dialog({ judul: ya ? `Aktifkan ${aman(o.kode)}?` : `Batalkan ${aman(o.kode)}?`, isi: `<p>${ya ? `Pastikan ${rp(o.harga)} dari ${aman(o.email)} sudah masuk lewat ${bayarnya(o.metode)?.nama}.` : 'Pesanan ini ditutup tanpa membuka akses.'}</p>`, tombol: [{ teks: ya ? 'Uangnya sudah masuk, aktifkan' : 'Batalkan pesanan', nilai: true }, { teks: 'Kembali', nilai: null }] }))) return; kerja(b, g, async () => { try { await prosesPesanan(o, ya); pesan(ya ? 'Akses dibuka.' : 'Pesanan dibatalkan.'); } finally { await muat(); } }); }));
    };
    muat().catch((e) => { g.textContent = e.message; g.hidden = false; w.innerHTML = ''; });
  } };
}
const hariLalu = (n) => new Date(Date.now() - n * 864e5).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
/** Tiga angka untuk pengelola: berapa perangkat yang datang, mulai, dan menamatkan satu misi. */
export function pengunjung() {
  if (!berakun) return null; if (!pengguna()) { tujuan = '#pengunjung'; return { pindah: 'akun' }; } if (!pengguna().pengelola) return null;
  return { judul: 'Pengunjung', html: `<section class="panji"><div><h1>Pengunjung</h1><p>Berapa yang datang, mulai belajar, dan menyelesaikan satu misi.</p></div></section><section class="pita putih">${ombak('#fff')}${papan()}<div data-hitung><p class="redup">Memuat…</p></div><p class="baris" style="margin-top:28px"><button type="button" class="tb kedua" data-muat>Muat ulang</button></p>
<h2 style="margin-top:44px">Tautan untuk dibagikan</h2><p style="margin-top:10px;max-width:62ch">Pakai tautan yang sesuai tempatnya, supaya asal pengunjung tercatat dengan benar.</p><ul class="tautan-asal">${ASAL.filter(([id]) => id !== 'lain').map(([id, n]) => `<li><span><b>${n}</b><small>${tautanAsal(id)}</small></span><button type="button" class="tb kedua kecil" data-salin="${tautanAsal(id)}" aria-label="Salin tautan ${n}">Salin</button></li>`).join('')}</ul>
<p class="redup" style="margin-top:28px;max-width:62ch">Setiap perangkat dihitung sekali untuk tiap langkah, pada hari pertama melakukannya. Orang yang sama dengan dua HP terhitung dua. Yang mengetik alamatnya sendiri atau memakai tautan biasa bisa masuk ke Lainnya. Perangkatmu tidak dihitung selama kamu masuk sebagai pengelola.</p></section>`, pasang(el) {
    const w = $('[data-hitung]', el), g = $('[data-galat]', el), t = $('[data-muat]', el);
    const tabel = (judul, kepala, isi) => `<h2>${judul}</h2><div class="tabel-hitung"><table><thead><tr>${kepala.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${isi.map(([a, ...b]) => `<tr><th scope="row">${a}</th>${b.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`, angka = (j) => LANGKAH.map(([l]) => j[l].toLocaleString('id-ID'));
    const muat = () => kerja(t, g, async () => {
      const b = await bacaKunjungan(), M = [hariLalu(0), hariLalu(6), hariLalu(29)].map((s) => jumlahkan(b, s)), hari = [...new Set(b.map((x) => x.hari))].slice(0, 30);
      w.innerHTML = tabel('Ringkasan', ['Langkah', 'Hari ini', '7 hari', '30 hari'], LANGKAH.map(([l, n]) => [n, ...M.map((m) => m[l].toLocaleString('id-ID'))]))
        + `<div style="margin-top:36px">${tabel('Asalnya, 30 hari', ['Dari', 'Membuka', 'Mulai', 'Misi'], ASAL.map(([id, n]) => [n, ...angka(jumlahkan(b.filter((x) => x.asal === id), hariLalu(29)))]))}</div>`
        + (hari.length ? `<div style="margin-top:36px">${tabel('Per hari', ['Tanggal', 'Membuka', 'Mulai', 'Misi'], hari.map((h) => { const j = jumlahkan(b.filter((x) => x.hari === h)); return [tanggal(`${h}T12:00:00`), ...angka(j)]; }))}</div>` : '<p style="margin-top:20px">Belum ada pengunjung yang tercatat. Bagikan tautan situsnya, lalu muat ulang halaman ini.</p>');
    });
    $$('[data-salin]', el).forEach((x) => x.addEventListener('click', async () => { try { await navigator.clipboard.writeText(x.dataset.salin); pesan('Tersalin.'); } catch { pesan('Tidak bisa menyalin. Tekan lama tautannya.'); } }));
    t.addEventListener('click', muat); muat();
  } };
}
/** Halaman pengganti saat bab atau ujiannya belum terbuka. */
export const terkunci = (judul, kembali) => ({ judul, html: `<section class="pita buih"><div class="hasil">${kancil('halo')}<h1>${aman(judul)}</h1><p>Bagian ini terbuka dengan Akses Keluarga. Minta tolong orang tua, ya. Bab 1 di setiap mata pelajaran tetap gratis.</p><p class="baris"><a class="tb" href="#akses">Lihat Akses Keluarga</a><a class="tb kedua" href="${kembali}">Kembali</a>${pengguna() ? '' : '<a class="tb kedua" href="#akun">Sudah punya akun</a>'}</p></div></section>` });
