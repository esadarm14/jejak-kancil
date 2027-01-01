// Penghitung pengunjung tanpa data pribadi. Yang dikirim hanya nama langkahnya, lalu server menambah satu angka.
// Tanda "sudah dihitung" tinggal di perangkat ini dan tidak pernah dikirim, jadi satu perangkat dihitung sekali per langkah.
import { KONFIG } from './konfig.js';
import { pengguna } from './akun.js';

export const LANGKAH = [['buka', 'Membuka halaman depan'], ['mulai', 'Mulai belajar'], ['misi', 'Menyelesaikan satu misi']];
const KUNCI = 'jejak-kancil:hitung', { url, kunci } = KONFIG.akun;
const baca = () => { try { return JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch { return {}; } };
const tandai = (l, ya) => { const s = baca(); if (ya) s[l] = 1; else delete s[l]; localStorage.setItem(KUNCI, JSON.stringify(s)); };
/** Hanya di situs aslinya. Pengelola, perangkat percobaan, peramban otomatis, dan yang meminta tidak dilacak tidak ikut dihitung. */
const ikut = () => Boolean(url && globalThis.localStorage && location.href.startsWith(KONFIG.situs) && !KONFIG.percobaan && !navigator.webdriver && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1' && !pengguna()?.pengelola);
export async function hitung(langkah) {
  try {
    if (!ikut()) return; const s = baca(); if (s[langkah] || (langkah !== 'buka' && !s.buka)) return;
    tandai(langkah, true); // kalau tandanya tidak bisa disimpan, langkahnya tidak dihitung supaya tidak terhitung berulang
    const gagal = () => tandai(langkah, false);
    await fetch(`${url}/rest/v1/rpc/catat_kunjungan`, { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', headers: { apikey: kunci, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_langkah: langkah }) }).then((j) => { if (!j.ok) gagal(); }, gagal);
  } catch { /* hitungan tidak boleh mengganggu belajar */ }
}
/** Menjumlahkan baris dari server untuk beberapa hari terakhir. sejak = tanggal awal, atau kosong untuk semuanya. */
export const jumlahkan = (baris, sejak = '') => Object.fromEntries(LANGKAH.map(([l]) => [l, baris.reduce((a, x) => a + (x.langkah === l && x.hari >= sejak ? x.jumlah : 0), 0)]));
