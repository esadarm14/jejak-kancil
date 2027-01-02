// Penghitung pengunjung tanpa data pribadi. Yang dikirim hanya nama langkah dan asalnya (misalnya tiktok), lalu server menambah satu angka.
// Tanda "sudah dihitung" tinggal di perangkat ini dan tidak pernah dikirim, jadi satu perangkat dihitung sekali per langkah.
import { KONFIG } from './konfig.js';
import { pengguna } from './akun.js';

export const LANGKAH = [['buka', 'Membuka halaman depan'], ['mulai', 'Mulai belajar'], ['misi', 'Menyelesaikan satu misi']];
/** id, nama, penanda situs atau aplikasi asal, dan penanda peramban di dalam aplikasinya. Threads dicek sebelum Instagram karena namanya mirip. */
export const ASAL = [
  ['tiktok', 'TikTok', /(^|\.)tiktok\.com$|musically|\.trill$/i, /musical_ly|BytedanceWebview|TikTok|\btrill/i], ['threads', 'Threads', /(^|\.)threads\.(com|net)$|instagram\.barcelona$/i, /Barcelona/],
  ['instagram', 'Instagram', /(^|\.)instagram\.com$|^com\.instagram\.android$/i, /Instagram/], ['whatsapp', 'WhatsApp', /(^|\.)whatsapp\.com$|^com\.whatsapp(\.w4b)?$/i, /WhatsApp/],
  ['youtube', 'YouTube', /(^|\.)youtube\.com$|(^|\.)youtu\.be$|^com\.google\.android\.youtube$/i, null], ['lain', 'Lainnya', null, null],
];
/** Tautan bertanda (?dari=tiktok) paling dipercaya. Tanpa tanda, ditebak dari situs asal dan peramban di dalam aplikasinya. */
export function kenaliAsal({ cari = '', rujukan = '', agen = '' } = {}) {
  const d = new URLSearchParams(cari).get('dari')?.toLowerCase(); if (ASAL.some(([id]) => id === d)) return d;
  let h = ''; try { h = new URL(rujukan).hostname; } catch { /* tidak ada rujukan */ }
  return (ASAL.find(([, , r]) => h && r?.test(h)) || ASAL.find(([, , , a]) => a?.test(agen)) || ['lain'])[0];
}
/** Alamat khusus untuk dibagikan di satu tempat. */
export const tautanAsal = (id) => `${KONFIG.situs}?dari=${id}`;
const asalKini = (() => { try { return kenaliAsal({ cari: location.search, rujukan: document.referrer, agen: navigator.userAgent }); } catch { return 'lain'; } })();
// Tandanya dilepas dari alamat, supaya tautan yang diteruskan ke orang lain tidak tercatat dengan asal yang salah.
try { const u = new URL(location.href); if (u.searchParams.has('dari')) { u.searchParams.delete('dari'); history.replaceState(history.state, '', u); } } catch { /* bukan di peramban */ }
const KUNCI = 'jejak-kancil:hitung', { url, kunci } = KONFIG.akun;
const baca = () => { try { return JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch { return {}; } };
const tandai = (l, ya) => { const s = baca(); if (ya) { s[l] = 1; if (l === 'buka') s.asal = asalKini; } else delete s[l]; localStorage.setItem(KUNCI, JSON.stringify(s)); };
/** Hanya di situs aslinya. Pengelola, perangkat percobaan, peramban otomatis, dan yang meminta tidak dilacak tidak ikut dihitung. */
const ikut = () => Boolean(url && globalThis.localStorage && location.href.startsWith(KONFIG.situs) && !KONFIG.percobaan && !navigator.webdriver && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1' && !pengguna()?.pengelola);
export async function hitung(langkah) {
  try {
    if (!ikut()) return; const s = baca(); if (s[langkah] || (langkah !== 'buka' && !s.buka)) return;
    tandai(langkah, true); // kalau tandanya tidak bisa disimpan, langkahnya tidak dihitung supaya tidak terhitung berulang
    const gagal = () => tandai(langkah, false);
    await fetch(`${url}/rest/v1/rpc/catat_asal`, { method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', headers: { apikey: kunci, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_langkah: langkah, p_asal: baca().asal || 'lain' }) }).then((j) => { if (!j.ok) gagal(); }, gagal);
  } catch { /* hitungan tidak boleh mengganggu belajar */ }
}
/** Menjumlahkan baris dari server untuk beberapa hari terakhir. sejak = tanggal awal, atau kosong untuk semuanya. */
export const jumlahkan = (baris, sejak = '') => Object.fromEntries(LANGKAH.map(([l]) => [l, baris.reduce((a, x) => a + (x.langkah === l && x.hari >= sejak ? x.jumlah : 0), 0)]));
