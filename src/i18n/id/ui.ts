/**
 * Indonesian interface copy.
 *
 * Vocabulary decisions:
 *
 * - **"utara sejati" / "utara magnetis"** for the north reference — the pair
 *   used in Indonesian navigation and geography writing.
 * - **"golden hour"** is left in English. Indonesian photographers say and
 *   search for exactly that; "jam emas" is a literal rendering nobody uses.
 * - **"Ketinggian"** for the angle above the horizon. Indonesian has the same
 *   altitude/elevation ambiguity as Spanish and German, and the degree symbol
 *   beside it resolves which one is meant.
 */

import type { LinkedLine } from '../en/ui.ts';

export const ui = {
  common: {
    brand: 'Compass Hub',
    skipToContent: 'Lewati ke konten utama',
    toolsNavLabel: 'Alat',
    nav: {
      compass: 'Kompas',
      sun: 'Matahari',
      moon: 'Bulan',
    },
    footer: {
      tagline:
        'Sebuah kompas dan dua halaman yang menghitung posisi matahari dan bulan. Tanpa aplikasi, tanpa pendaftaran.',
      toolsHeading: 'Alat',
      companyHeading: 'Informasi',
      links: {
        compass: 'Kompas',
        sun: 'Posisi Matahari',
        moon: 'Posisi Bulan',
        about: 'Tentang',
        contact: 'Kontak',
        privacy: 'Kebijakan Privasi',
        terms: 'Syarat dan Ketentuan',
      },
      copyright: '© {year} Compass Hub. Gratis, tanpa pendaftaran.',
    },
    faqTitle: 'Pertanyaan umum',
    languageLabel: 'Bahasa',
    lastUpdated: 'Terakhir diperbarui: {date}',
  },

  compass: {
    h1: 'Kompas Online',
    /** Measured: holds two lines at 360px. */
    subtitle: 'Arahkan ponsel dan baca arahnya seketika. Datanya tidak pernah keluar dari ponsel.',
    cardTitle: 'Kompas langsung',
    dialTitle: 'Piringan kompas yang menunjukkan arah saat ini',
    /**
     * Shown under the card, always. Replaced a figure-8 overlay whose progress
     * ring pretended to measure a calibration no browser reports.
     *
     * Must hold TWO lines at 360px — the dial's height budget in
     * CompassCard.astro reserves exactly that. A longer line pushes the
     * instrument below the fold, so shorten the wording rather than the budget.
     */
    tip: 'Pembacaan terasa meleset? Gerakkan ponsel membentuk angka 8.',
    tipLabel: 'Tips:',
    modeLabel: 'Acuan utara',
    modeMagnetic: 'Magnetis',
    modeTrue: 'Sejati',
    modalTitle: 'Tidak Ada Sensor Kompas di Sini',
    modalBody:
      'Magnetometer adalah perangkat keras ponsel: laptop dan komputer tidak punya, jadi piringan di atas hanyalah demo. Pindai kodenya untuk membuka kompas di ponsel Anda.',
    modalSunTitle: 'Coba Posisi Matahari',
    modalSunNote: 'Arah matahari dan jam terbitnya tetap berfungsi di perangkat ini.',
    modalClose: 'Mengerti',
    faqClose:
      'Gratis, tanpa pendaftaran, dan berjalan di peramban modern mana pun di Android, iPhone, dan iPad.',
  },

  sky: {
    locationPlaceholder: 'Pilih lokasi',
    change: 'Ubah',
    zoneWarning:
      'Jam di bawah memakai zona waktu perangkat Anda, bukan zona waktu tempat ini. Cari nama kotanya untuk melihat waktu setempat.',
    searchPlaceholder: 'Cari kota, atau tempel 35.68, 139.65',
    searchLabel: 'Cari kota atau masukkan koordinat',
    locate: 'Pakai lokasi saya',
    prevDay: 'Hari sebelumnya',
    nextDay: 'Hari berikutnya',
    dateLabel: 'Tanggal',
    today: 'Hari ini',
    now: 'Sekarang',
    facingGroupLabel: 'Orientasi piringan',
    facingNorthUp: 'Utara di atas',
    facingDevice: 'Arah hadap',
    azimuthLabel: 'Azimut',
  },

  sun: {
    h1: 'Kalkulator Posisi Matahari',
    subtitle: 'Ke mana harus melihat, seberapa tinggi, dan jam terbit serta terbenam hari ini.',
    cardTitle: 'Arah matahari',
    dialTitle: 'Kompas yang menunjukkan arah matahari',
    directionOverline: 'ARAH MATAHARI',
    timeSliderLabel: 'Waktu dalam sehari untuk posisi matahari',
    statsLabel: 'Jam matahari hari ini',
    moreLabel: 'Jam matahari lainnya',
    disclaimer:
      'Jam-jam ini mengandaikan ufuk datar pada ketinggian Anda. Bukit dan gedung akan menggeser apa yang benar-benar terlihat beberapa menit.',
    stats: {
      altitude: 'Ketinggian',
      sunrise: 'Terbit',
      sunset: 'Terbenam',
      noon: 'Tengah hari',
      peak: 'Titik tertinggi',
      daylength: 'Panjang hari',
      'astro-dawn': 'Fajar astronomis',
      'nautical-dawn': 'Fajar nautis',
      dawn: 'Cahaya pertama',
      'golden-end': 'Akhir golden hour pagi',
      'golden-start': 'Awal golden hour sore',
      dusk: 'Cahaya terakhir',
      'nautical-dusk': 'Senja nautis',
      'astro-dusk': 'Senja astronomis',
    },
    faqClose: {
      before:
        'Gratis, tanpa pendaftaran, berjalan di peramban mana pun. Kalau yang Anda butuhkan arah dan bukan matahari, ',
      link: 'kompas online',
      after: ' membaca magnetometer ponsel Anda secara langsung.',
    } satisfies LinkedLine,
  },

  moon: {
    h1: 'Kalkulator Posisi Bulan',
    subtitle: 'Ke mana harus melihat, fase malam ini, dan kapan bulan terbit serta terbenam.',
    cardTitle: 'Arah bulan',
    dialTitle: 'Kompas yang menunjukkan arah bulan',
    directionOverline: 'ARAH BULAN',
    timeSliderLabel: 'Waktu dalam sehari untuk posisi bulan',
    statsLabel: 'Jam bulan malam ini',
    moreLabel: 'Detail bulan lainnya',
    disclaimer:
      'Dikoreksi untuk posisi Anda di permukaan Bumi, yang menggeser bulan sampai satu derajat saat dekat ufuk. Terbit dan terbenam mengandaikan ufuk datar pada ketinggian Anda.',
    stats: {
      altitude: 'Ketinggian',
      moonrise: 'Terbit',
      moonset: 'Terbenam',
      transit: 'Titik tertinggi',
      distance: 'Jarak',
      age: 'Umur bulan',
      'next-full': 'Purnama berikutnya',
      'next-new': 'Bulan baru berikutnya',
    },
    faqClose: {
      before: 'Gratis, tanpa pendaftaran, berjalan di peramban mana pun. Untuk arah di siang hari, ',
      link: 'kalkulator posisi matahari',
      after: ' melakukan hal yang sama dengan matahari.',
    } satisfies LinkedLine,
  },

  text: {
    about: {
      heading: 'Tentang',
      intro:
        'Compass Hub adalah tiga alat kecil: sebuah kompas dan dua halaman yang menghitung posisi matahari dan bulan. Ini ada karena banyak alat gratis lain diam-diam keliru.',
      updated: null as string | null,
    },
    contact: {
      heading: 'Kontak',
      intro: 'Satu alamat, dan di ujung sana ada saya. Tanpa formulir, tanpa nomor tiket.',
      updated: null as string | null,
    },
    privacy: {
      heading: 'Privasi',
      intro:
        'Alih-alih halaman berisi janji, ini versi konkretnya: apa yang keluar dari peramban Anda, ke mana perginya, dan apa yang tertinggal.',
      updated: '31 Juli 2026' as string | null,
    },
    terms: {
      heading: 'Syarat dan Ketentuan',
      intro:
        'Versi singkat: alat-alat ini gratis, disediakan apa adanya, dan jangan mempertaruhkan hal penting padanya.',
      updated: '31 Juli 2026' as string | null,
    },
  },
};
