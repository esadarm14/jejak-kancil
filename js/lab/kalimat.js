import { $ } from '../alat.js';
import { tajuk, teks } from './alat-lab.js';

const KATA = { S: ['Ayah', 'Rina', 'Petani itu', 'Kucing itu'], P: ['menanam', 'membaca', 'makan', 'tidur'], O: ['', 'padi', 'buku', 'ikan'], K: ['', 'di sawah', 'di perpustakaan', 'tadi malam'] };
const NAMA = { S: ['Subjek', 'siapa atau apa'], P: ['Predikat', 'melakukan apa'], O: ['Objek', 'yang dikenai'], K: ['Keterangan', 'di mana, kapan'] }, W = { S: '#3B4BA8', P: '#B52B62', O: '#1F7A43', K: '#A9561E' };
/** Memeriksa kecocokan makna. Kembali '' bila masuk akal, atau alasan kenapa janggal. */
export function janggal({ S, P, O, K }) {
  if (!S || !P) return 'Kalimat paling sedikit punya subjek dan predikat.';
  if (P === 'tidur' && O) return '"Tidur" tidak membutuhkan objek.';
  if (P === 'menanam' && O !== 'padi') return O ? `${S} menanam ${O}? Pilih objek yang bisa ditanam.` : 'Menanam apa? Kalimatnya masih butuh objek.';
  if (P === 'membaca' && O !== 'buku') return O ? `Membaca ${O}? Pilih objek yang bisa dibaca.` : 'Membaca apa? Tambahkan objeknya.';
  if (P === 'makan' && O && O !== 'ikan') return `Makan ${O}? Pilih objek yang bisa langsung dimakan.`;
  if (S === 'Kucing itu' && /menanam|membaca/.test(P)) return `Kucing tidak bisa ${P}. Pilih predikat lain.`;
  if (P === 'menanam' && K === 'di perpustakaan') return 'Menanam padi di perpustakaan? Pilih tempat yang cocok.';
  return '';
}
export default {
  id: 'kalimat', tiga: () => import('../tiga/alam.js').then((m) => ({ pasang: m.pasang('kalimat') })), foto: 'gambar/lab/kalimat.webp', judul: 'Pabrik kalimat', mapel: 'bindo', untuk: 'Kelas 4 sampai 8', ket: 'Rangkai subjek, predikat, objek, dan keterangan.', bantu: 'Pilih satu kata di tiap kolom. Objek dan keterangan boleh kosong.',
  gambar: tajuk(`<rect width="320" height="180" fill="#FBE1EB"/>${[['S', 'Rina', 14, 66], ['P', 'membaca', 84, 100], ['O', 'buku', 188, 60]].map(([k, t, x, w]) => `<rect x="${x}" y="58" width="${w}" height="48" rx="10" fill="${W[k]}"/>${teks(x + w / 2, 89, t, { u: 20, w: '#fff' })}`).join('')}<rect x="252" y="58" width="56" height="48" rx="10" fill="none" stroke="${W.K}" stroke-width="4" stroke-dasharray="8 7"/>${teks(280, 90, '?', { u: 26, w: W.K })}<path d="M10 128H310" stroke="#12323B" stroke-width="9" stroke-linecap="round"/>${[34, 97, 160, 223, 286].map((x) => `<circle cx="${x}" cy="142" r="11" fill="#12323B"/><circle cx="${x}" cy="142" r="4" fill="#FFC62E"/>`).join('')}`),
  pasang(p) {
    const N = { S: 'Rina', P: 'membaca', O: '', K: '' };
    p.innerHTML = `<p class="bacaan" data-kal aria-live="polite" style="margin-top:0"></p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:14px;margin-top:18px">${Object.keys(KATA).map((k) => `<fieldset><legend style="font:800 19px/1.2 var(--judul);color:${W[k]}">${NAMA[k][0]}<small style="display:block;font:400 15px/1.4 var(--badan);color:var(--redup)">${NAMA[k][1]}</small></legend><div class="pilihan panjang" style="margin-top:8px;gap:8px">${KATA[k].map((x) => `<label class="opsi" style="min-height:48px;padding:8px 14px"><input type="radio" name="kl-${k}" value="${x}" ${N[k] === x ? 'checked' : ''}><span>${x || '(kosong)'}</span></label>`).join('')}</div></fieldset>`).join('')}</div>`;
    const kal = () => [N.S, N.P, N.O, N.K].filter(Boolean).join(' ') + '.';
    const gbr = () => { const j = janggal(N); $('[data-kal]', p).innerHTML = `${['S', 'P', 'O', 'K'].filter((k) => N[k]).map((k) => `<span style="color:${W[k]}">${N[k]}</span>`).join(' ')}.<small>${j || `Pola: ${['S', 'P', 'O', 'K'].filter((k) => N[k]).join('-')}. Kalimatnya masuk akal.`}</small>`; };
    p.addEventListener('change', (e) => { const k = e.target.name?.slice(3); if (k in N) { N[k] = e.target.value; gbr(); } }); gbr();
    const cek = (syarat, bantu) => () => janggal(N) || (syarat() ? { kata: kal() } : bantu);
    return { tugas: [
      { teks: 'Susun kalimat tentang petani yang menanam padi di sawah.', cek: cek(() => N.S === 'Petani itu' && N.P === 'menanam' && N.K === 'di sawah', 'Kalimatnya masuk akal, tetapi belum tentang petani di sawah.') },
      { teks: 'Buat kalimat berpola S-P-O-K dengan subjek Rina.', cek: cek(() => N.S === 'Rina' && N.O && N.K, 'Subjeknya harus Rina, lalu isi objek dan keterangannya.') },
      { teks: 'Buat kalimat tanpa objek dengan predikat "tidur".', cek: cek(() => N.P === 'tidur' && !N.O, 'Predikatnya harus "tidur".') },
      { teks: 'Buat kalimat yang keterangannya menunjukkan waktu.', cek: cek(() => N.K === 'tadi malam', 'Cari keterangan yang menjawab "kapan".') },
      { teks: 'Buat kalimat berpola S-P-O tentang kucing.', cek: cek(() => N.S === 'Kucing itu' && N.O && !N.K, 'Subjeknya kucing, ada objeknya, dan tanpa keterangan.') }] };
  },
};
