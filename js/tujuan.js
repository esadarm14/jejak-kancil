// Tujuan mendesak: janji pendek yang masing-masing punya langkah nyata dan ukuran selesai.
import { cariBab, misiBab, mapelKelas, babSumatif } from './kurikulum.js';
import { data, timunMisi } from './simpan.js';

/** Nilai ujian yang dianggap tanda siap. */
export const LULUS = 80;
/** langkah = [bab, nomor misi]. Langkah terakhir selalu ujian babnya. */
export const TUJUAN = [
  { id: 'porogapit', judul: 'Paham porogapit', kelas: 4, untuk: 'Mulai dari kali dan bagi dasar, lalu porogapit dan pembagian bersisa.', langkah: [['3-mtk-3', 1], ['3-mtk-3', 2], ['4-mtk-2', 3], ['4-mtk-2', 4]], ujian: '4-mtk-2' },
  { id: 'pinjam', judul: 'Tidak bingung lagi saat meminjam', kelas: 3, untuk: 'Tambah dan kurang bersusun sampai ratusan, lalu soal cerita.', langkah: [['3-mtk-2', 1], ['3-mtk-2', 2], ['3-mtk-2', 3]], ujian: '3-mtk-2' },
  { id: 'jam', judul: 'Bisa membaca jam', kelas: 2, untuk: 'Jam pas dan setengah, lalu menulis jawabannya sendiri.', langkah: [['2-mtk-4', 1], ['2-mtk-4', 3]], ujian: '2-mtk-4' },
  { id: 'pecahan', judul: 'Paham pecahan beda penyebut', kelas: 5, untuk: 'Pecahan senilai dulu, baru menjumlahkan dan membandingkan.', langkah: [['4-mtk-3', 1], ['4-mtk-3', 3], ['5-mtk-2', 2], ['5-mtk-2', 3]], ujian: '5-mtk-2' },
  { id: 'fpb-kpk', judul: 'Tidak tertukar FPB dan KPK', kelas: 5, untuk: 'Satu per satu, lalu dicampur supaya terbiasa membedakannya.', langkah: [['5-mtk-1', 2], ['5-mtk-1', 3], ['5-mtk-1', 4]], ujian: '5-mtk-1' },
  { id: 'negatif', judul: 'Paham bilangan negatif', kelas: 7, untuk: 'Menjumlahkan, mengurangkan, dan mengalikan bilangan bulat.', langkah: [['7-mtk-1', 1], ['7-mtk-1', 2], ['7-mtk-1', 3]], ujian: '7-mtk-1' },
  { id: 'persamaan', judul: 'Bisa mencari nilai x', kelas: 7, untuk: 'Suku sejenis, mengganti variabel, lalu persamaan linear.', langkah: [['7-mtk-2', 1], ['7-mtk-2', 2], ['7-mtk-3', 1], ['7-mtk-3', 2]], ujian: '7-mtk-3' },
];
export const cariTujuan = (id) => TUJUAN.find((t) => t.id === id);
const nilaiUjian = (id) => { const u = data().ujian[id]; return u?.length ? u[u.length - 1].nilai : null; };
/** Langkah sebuah tujuan beserta statusnya. Ujian baru dihitung selesai bila nilai terakhirnya mencapai LULUS. */
export function langkahTujuan(t) {
  const L = t.langkah.map(([id, no]) => ({ judul: misiBab(cariBab(id)).find((m) => m.no === no).judul, bab: cariBab(id), url: `#misi-${id}-${no}`, selesai: timunMisi(id, no) !== null }));
  const nilai = nilaiUjian(t.ujian), bab = cariBab(t.ujian);
  return [...L, { judul: 'Ujian bab', bab, url: `#ujian-${t.ujian}`, ujian: true, nilai, selesai: nilai !== null && nilai >= LULUS }];
}
/** Juli sampai Desember semester 1, Januari sampai Juni semester 2. */
export const semesterKini = (t = new Date()) => (t.getMonth() >= 6 ? 1 : 2);
/** Latihan SAS semua mata pelajaran satu kelas. */
export function siapSas(kelas, sem) {
  return mapelKelas(kelas).map((m) => ({ mapel: m, bab: babSumatif(kelas, m, 'sas', sem), url: `#sumatif-${kelas}-${m}-sas-${sem}`, nilai: nilaiUjian(`s-${kelas}-${m}-sas-${sem}`) })).filter((x) => x.bab.length).map((x) => ({ ...x, siap: x.nilai !== null && x.nilai >= LULUS }));
}
