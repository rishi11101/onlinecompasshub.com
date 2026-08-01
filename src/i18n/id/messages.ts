/**
 * Indonesian runtime strings.
 *
 * Register is "Anda" throughout. Indonesian web copy overwhelmingly uses it,
 * and "kamu" on a tool a stranger has just opened reads as over-familiar —
 * the opposite of the call made in the Romance locales, where the informal
 * form is the neutral one.
 *
 * "Ponsel" for the device: "HP" is what people say out loud but looks like an
 * abbreviation in running text, and "handphone" is longer than either.
 */

export const messages = {
  compass: {
    /**
     * Must hold ONE line at 360px, against a measured 294px budget. Verified
     * in the browser with the real font.
     */
    infoPreview: 'Tampilan demo: tanpa sensor kompas.',
    infoBlocked:
      'Akses gerak diblokir. Izinkan untuk situs ini di pengaturan peramban, lalu ketuk Aktifkan kompas.',
    infoLive: 'Aktif',

    ctaEnable: 'Aktifkan kompas',
    ctaRecalibrate: 'Kalibrasi ulang',
    ctaCalibrate: 'Kalibrasi',
    ctaChecking: 'Memeriksa…',
    locating: 'Mencari lokasi…',

    refTrue: 'UTARA SEJATI',
    refMagnetic: 'UTARA MAGNETIS',

    calHint: 'Jauhkan dari magnet dan logam.',
    calHintDone: 'Selesai — itu sudah cukup.',
    calHintProgress: 'Lanjutkan… {pct}%',
    calibrated: 'Kompas terkalibrasi.',

    trueNorthFailed: 'Utara sejati tidak bisa dihitung di sini. Menampilkan utara magnetis.',
    locationFailed: 'Lokasi tidak tersedia. Izinkan akses lokasi untuk melihat koordinat.',

    declination: 'deklinasi {v}',
    modalPlace: 'Anda berada di {place}.',
    modalPlaceDeclination: 'Anda berada di {place}. Deklinasi magnetik di sini {decl}.',

    copy: 'Salin',
    copied: 'Tersalin',
    selected: 'Terpilih',

    srHeading: '{deg} derajat, {cardinal}',
  },

  sky: {
    locating: 'Mencari lokasi…',
    locateFailed: 'Lokasi Anda tidak ditemukan. Izinkan aksesnya, atau cari nama kota.',
    recent: 'Terakhir dipakai',
    searching: 'Mencari…',
    noResults: 'Tidak ada tempat yang cocok.',
    searchFailed: 'Pencarian tidak tersedia. Coba lagi, atau tempelkan koordinat.',
    coordsOutOfRange: 'Lintang harus di antara ±90 dan bujur di antara ±180.',
    startPrompt: 'Cari nama kota, atau gunakan lokasi Anda saat ini.',
    approximate: 'Perkiraan',
    todayLabel: 'Hari ini',

    facingStarting: 'Menyalakan kompas…',
    facingLive: 'Putar sampai penanda berada di atas.',
    facingBlocked: 'Akses gerak diblokir. Izinkan untuk situs ini, lalu ketuk Arah hadap lagi.',
    facingUnsupported: 'Perangkat ini tidak punya sensor kompas.',

    azimuthValue: '{deg}° dari utara',
    /** Short: this lands in a third-width stat cell alongside two others. */
    altitudeBelow: '{v}° di bawah',
    nextDaySuffix: ' +1',
  },

  sun: {
    none: 'Tidak ada',
    notePolarDay: 'Matahari tengah malam — hari itu matahari tidak terbenam.',
    notePolarNight: 'Malam kutub — hari itu matahari tidak terbit.',

    pinnedAboveWithSunset: 'Di atas ufuk — saat itu tersisa {d} cahaya siang.',
    pinnedAbove: 'Di atas ufuk pada jam itu.',
    pinnedBelowWithSunrise: 'Di bawah ufuk — {d} lagi menuju matahari terbit.',
    pinnedBelow: 'Di bawah ufuk pada jam itu.',

    liveBelowWithSunrise: 'Di bawah ufuk. Matahari terbit dalam {d}.',
    liveBelowSet: 'Di bawah ufuk — matahari sudah terbenam hari ini.',
    liveAboveWithSunset: 'Terbenam dalam {d}.',
    liveAboveNoSunset: 'Matahari tidak terbenam lagi hari ini.',

    twilightPolarDay:
      'Matahari tetap di atas ufuk sepanjang hari, jadi tidak ada senja yang bisa dilaporkan.',
    twilightPolarNight: 'Matahari tetap di bawah ufuk sepanjang hari.',
    twilightNightless:
      'Malam ini matahari tidak turun lebih dari 6° di bawah ufuk — di sini hari ini tidak benar-benar gelap.',
  },

  moon: {
    upAllDay: 'Sepanjang hari',
    neverUp: 'Tidak pernah',
    noneToday: 'Tidak hari ini',

    /** The standard Indonesian names for the eight phases. */
    phases: [
      'Bulan baru',
      'Sabit awal',
      'Kuartal pertama',
      'Cembung awal',
      'Purnama',
      'Cembung akhir',
      'Kuartal terakhir',
      'Sabit akhir',
    ],

    phaseLine: '{name} · {pct}% tersinari',
    distance: '{km} km',
    age: '{days} hari',
    transit: '{time} · {alt}°',

    noteNeverUp: 'Di sini bulan tetap di bawah ufuk sepanjang hari.',
    noteAlwaysUp: 'Di sini bulan tetap di atas ufuk sepanjang hari.',

    pinnedAboveWithSet: 'Di atas ufuk — terbenam {d} setelahnya.',
    pinnedAbove: 'Di atas ufuk pada jam itu.',
    pinnedBelowWithRise: 'Di bawah ufuk — terbit {d} setelahnya.',
    pinnedBelow: 'Di bawah ufuk pada jam itu.',

    liveBelowWithRise: 'Di bawah ufuk. Terbit dalam {d}.',
    liveBelowSet: 'Di bawah ufuk — bulan sudah terbenam.',
    liveAboveWithSet: 'Terbenam dalam {d}.',
    liveAbovePhase: '{name}, {pct}% tersinari.',
  },

  /**
   * Utara, Selatan, **Timur**, **Barat**. Note T for east and B for west —
   * neither letter carries that meaning in any other locale here.
   */
  hemisphere: {
    north: 'U',
    south: 'S',
    east: 'T',
    west: 'B',
  },
};
