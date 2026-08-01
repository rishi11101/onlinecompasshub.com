/**
 * Indonesian search and share metadata.
 *
 * Head terms targeted:
 *   kompas online · kompas digital · kompas hp · kompas tanpa aplikasi
 *   posisi matahari · arah matahari · golden hour · jam matahari terbit
 *   posisi bulan · fase bulan · bulan purnama
 *
 * Terms for things this site does not compute are deliberately absent, however
 * large their local search volume: traffic a page cannot serve is a bounce,
 * not a visit.
 */

import type { AppMeta, PageMeta } from '../en/meta.ts';

export const meta = {
  home: {
    title: 'Kompas Online — Arah Anda Secara Langsung di Peramban',
    description:
      'Kompas online gratis yang menunjukkan arah Anda dalam derajat, beralih antara utara magnetis dan sejati, dan berjalan di peramban. Tanpa aplikasi, tanpa pendaftaran.',
    ogTitle: 'Kompas Online',
    appName: 'Kompas Online',
    browserRequirements:
      'Membutuhkan JavaScript. Pembacaan langsung memerlukan perangkat dengan magnetometer.',
    featureList: [
      'Arah magnetis dalam derajat dan dalam 16 mata angin',
      'Utara sejati dengan deklinasi dari World Magnetic Model',
      'Pembacaan terkoreksi kemiringan, baik ponsel datar maupun tegak',
      'Panduan kalibrasi angka 8 dengan indikator cakupan di layar',
      'Berjalan luring setelah dimuat; arah dihitung di perangkat',
    ],
  } satisfies AppMeta,

  sun: {
    title: 'Kalkulator Posisi Matahari — Di Mana Matahari Sekarang?',
    description:
      'Cari arah dan ketinggian matahari dari lokasi dan tanggal mana pun. Azimut dan ketinggian matahari, plus jam terbit, terbenam, golden hour, dan senja.',
    ogTitle: 'Posisi Matahari',
    appName: 'Kalkulator Posisi Matahari',
    browserRequirements: 'Membutuhkan JavaScript.',
    featureList: [
      'Azimut dan ketinggian matahari untuk lokasi mana pun',
      'Posisi matahari pada tanggal dan jam mana pun, bukan hanya sekarang',
      'Matahari terbit, terbenam, tengah hari, dan panjang hari',
      'Golden hour serta senja sipil, nautis, dan astronomis',
      'Jam terkoreksi ketinggian dalam zona waktu lokasi itu sendiri',
    ],
  } satisfies AppMeta,

  moon: {
    title: 'Kalkulator Posisi Bulan — Di Mana Bulan Sekarang?',
    description:
      'Cari arah dan ketinggian bulan dari lokasi dan tanggal mana pun. Azimut bulan, fase dan penyinaran malam ini, serta jam terbit, terbenam, dan transit.',
    ogTitle: 'Posisi Bulan',
    appName: 'Kalkulator Posisi Bulan',
    browserRequirements: 'Membutuhkan JavaScript.',
    featureList: [
      'Azimut dan ketinggian bulan untuk lokasi mana pun',
      'Posisi bulan pada tanggal dan jam mana pun, bukan hanya sekarang',
      'Nama fase, persentase tersinari, dan umur bulan',
      'Bulan terbit, terbenam, dan transit meridian',
      'Purnama dan bulan baru berikutnya, sampai ke menitnya',
      'Koreksi toposentris untuk posisi pengamat di permukaan Bumi',
    ],
  } satisfies AppMeta,

  about: {
    title: 'Tentang — Compass Hub',
    description:
      'Kenapa Compass Hub ada: sebagian besar kompas peramban gratis keliru dengan cara yang konkret dan bisa diperiksa. Apa yang dilakukan tiga alat ini secara berbeda.',
    ogTitle: 'Tentang',
  } satisfies PageMeta,

  contact: {
    title: 'Kontak — Compass Hub',
    description:
      'Hubungi Compass Hub: laporan kesalahan, pembacaan yang keliru, saran. Satu alamat email, dibaca oleh satu orang.',
    ogTitle: 'Kontak',
  } satisfies PageMeta,

  privacy: {
    title: 'Privasi — Compass Hub',
    description:
      'Apa yang dikirim Compass Hub, apa yang tetap di perangkat Anda, dan apa yang disimpan. Secara rinci: permintaan mana yang keluar dari peramban dan ke mana perginya.',
    ogTitle: 'Privasi',
  } satisfies PageMeta,

  terms: {
    title: 'Syarat dan Ketentuan — Compass Hub',
    description:
      'Syarat pemakaian Compass Hub: gratis, apa adanya, dan bukan pengganti alat sungguhan di tempat yang salah arah bisa berbahaya.',
    ogTitle: 'Syarat dan Ketentuan',
  } satisfies PageMeta,

  publisher: 'Compass Hub',
  operatingSystem: 'Android, iOS, iPadOS, Windows, macOS',
};
