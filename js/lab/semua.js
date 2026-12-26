// Daftar semua lab. Lab baru: buat berkasnya, impor di sini, lalu sebut id-nya di kurikulum.js.
import keranjang from './keranjang.js'; import blok from './blok.js'; import pinjam from './pinjam.js'; import kebun from './kebun.js'; import petak from './petak.js';
import garis from './garis.js'; import jam from './jam.js'; import pecahan from './pecahan.js'; import diagram from './diagram.js'; import timbangan from './timbangan.js';
import siku from './siku.js'; import dadu from './dadu.js'; import wujud from './wujud.js'; import bumi from './bumi.js'; import listrik from './listrik.js';
import cermin from './cermin.js'; import kalimat from './kalimat.js'; import kata from './kata.js'; import sila from './sila.js';
import warung from './warung.js'; import batu from './batu.js'; import apung from './apung.js'; import rantai from './rantai.js';

export const LAB = [warung, batu, apung, rantai, keranjang, blok, jam, pinjam, kebun, pecahan, petak, diagram, garis, timbangan, siku, dadu, wujud, cermin, listrik, bumi, kalimat, kata, sila];
export const cariLab = (id) => LAB.find((x) => x.id === id);
export const namaLab = (id) => cariLab(id)?.judul || null;
export const kartuLab = (l) => `<a class="kartu-lab" data-mapel="${l.mapel}" href="#lab-${l.id}"><div class="tajuk">${l.gambar}</div><div><h3>${l.judul}</h3><p>${l.ket}</p><p class="redup">${l.untuk}</p></div></a>`;
