/**
 * Turkish runtime strings.
 *
 * Register is the polite second person plural — "telefonunuzu", "dokunun" —
 * which is what Turkish interfaces use with a visitor they have not met.
 *
 * A note for anyone editing these: Turkish has two i's, dotted i/İ and dotless
 * ı/I, and they are different letters. Any string here that gets set in caps
 * goes through `toLocaleUpperCase('tr')` in the page component, never plain
 * `toUpperCase()`, which would turn "Yükseklik" into the misspelt "YÜKSEKLIK".
 */

export const messages = {
  compass: {
    /**
     * Must hold ONE line at 360px, against a measured 294px budget. Verified
     * in the browser with the real font — which now covers ğ, ş and İ, since
     * the display face gained the latin-ext subset for exactly this reason.
     */
    infoPreview: 'Demo görünüm: pusula sensörü yok.',
    infoBlocked:
      'Hareket sensörü erişimi engellenmiş. Tarayıcı ayarlarından bu siteye izin verin, sonra Pusulayı etkinleştir düğmesine dokunun.',
    infoLive: 'Etkin',

    ctaEnable: 'Pusulayı etkinleştir',
    ctaRecalibrate: 'Yeniden kalibre et',
    ctaCalibrate: 'Kalibre et',
    ctaChecking: 'Denetleniyor…',
    locating: 'Konum alınıyor…',

    /**
     * Written in caps here rather than uppercased at runtime, like every other
     * locale's dial caption. Note MANYETİK: "manyetik" has a dotted i, so its
     * capital is İ. Getting this by hand is safer than trusting a transform.
     */
    refTrue: 'GERÇEK KUZEY',
    refMagnetic: 'MANYETİK KUZEY',

    calHint: 'Mıknatıs ve metalden uzak tutun.',
    calHintDone: 'Tamam — bu kadarı yeter.',
    calHintProgress: 'Devam edin… %{pct}',
    calibrated: 'Pusula kalibre edildi.',

    trueNorthFailed: 'Burada gerçek kuzey hesaplanamadı. Manyetik kuzey gösteriliyor.',
    locationFailed: 'Konum kullanılamıyor. Koordinatları görmek için konum erişimine izin verin.',

    declination: '{v} sapma',
    modalPlace: '{place} konumundasınız.',
    modalPlaceDeclination: '{place} konumundasınız. Buradaki manyetik sapma {decl}.',

    copy: 'Kopyala',
    copied: 'Kopyalandı',
    selected: 'Seçildi',

    srHeading: '{deg} derece, {cardinal}',
  },

  sky: {
    locating: 'Konum alınıyor…',
    locateFailed: 'Konumunuz alınamadı. Erişime izin verin veya bir şehir arayın.',
    recent: 'Son kullanılanlar',
    searching: 'Aranıyor…',
    noResults: 'Eşleşen yer bulunamadı.',
    searchFailed: 'Arama kullanılamıyor. Yeniden deneyin veya koordinat yapıştırın.',
    coordsOutOfRange: 'Enlem ±90, boylam ±180 aralığında olmalı.',
    startPrompt: 'Bir şehir arayın veya mevcut konumunuzu kullanın.',
    approximate: 'Yaklaşık',
    todayLabel: 'Bugün',

    facingStarting: 'Pusula başlatılıyor…',
    facingLive: 'İşaret yukarı gelene kadar dönün.',
    facingBlocked:
      'Hareket sensörü erişimi engellenmiş. Bu siteye izin verin, sonra Baktığınız yön düğmesine yeniden dokunun.',
    facingUnsupported: 'Bu cihazda pusula sensörü yok.',

    azimuthValue: 'kuzeyden {deg}°',
    /** Short: this lands in a third-width stat cell alongside two others. */
    altitudeBelow: '{v}° aşağıda',
    nextDaySuffix: ' +1',
  },

  sun: {
    none: 'Yok',
    notePolarDay: 'Gece yarısı güneşi — o gün güneş batmıyor.',
    notePolarNight: 'Kutup gecesi — o gün güneş doğmuyor.',

    pinnedAboveWithSunset: 'Ufkun üstünde — o anda {d} gün ışığı kalıyor.',
    pinnedAbove: 'O saatte ufkun üstünde.',
    pinnedBelowWithSunrise: 'Ufkun altında — gün doğumuna {d} var.',
    pinnedBelow: 'O saatte ufkun altında.',

    liveBelowWithSunrise: 'Ufkun altında. Gün doğumuna {d} var.',
    liveBelowSet: 'Ufkun altında — güneş bugün battı.',
    liveAboveWithSunset: 'Gün batımına {d} var.',
    liveAboveNoSunset: 'Güneş bugün bir daha batmıyor.',

    twilightPolarDay:
      'Güneş gün boyu ufkun üstünde kaldığı için bildirilecek bir alacakaranlık yok.',
    twilightPolarNight: 'Güneş gün boyu ufkun altında kalıyor.',
    twilightNightless:
      'Bu gece güneş ufkun 6° altından daha aşağı inmiyor — burada bugün tam olarak kararmıyor.',
  },

  moon: {
    upAllDay: 'Gün boyu',
    neverUp: 'Hiç doğmuyor',
    noneToday: 'Bugün yok',

    /** The standard Turkish names for the eight phases. */
    phases: [
      'Yeni ay',
      'İlk hilal',
      'İlk dördün',
      'Büyüyen şişkin ay',
      'Dolunay',
      'Küçülen şişkin ay',
      'Son dördün',
      'Son hilal',
    ],

    phaseLine: '{name} · %{pct} aydınlık',
    distance: '{km} km',
    age: '{days} gün',
    transit: '{time} · {alt}°',

    noteNeverUp: 'Burada ay gün boyu ufkun altında kalıyor.',
    noteAlwaysUp: 'Burada ay gün boyu ufkun üstünde kalıyor.',

    pinnedAboveWithSet: 'Ufkun üstünde — {d} sonra batıyor.',
    pinnedAbove: 'O saatte ufkun üstünde.',
    pinnedBelowWithRise: 'Ufkun altında — {d} sonra doğuyor.',
    pinnedBelow: 'O saatte ufkun altında.',

    liveBelowWithRise: 'Ufkun altında. Ay doğumuna {d} var.',
    liveBelowSet: 'Ufkun altında — ay battı.',
    liveAboveWithSet: 'Ay batımına {d} var.',
    liveAbovePhase: '{name}, %{pct} aydınlık.',
  },

  /** Kuzey, Güney, Doğu, Batı — the same initials the dial uses. */
  hemisphere: {
    north: 'K',
    south: 'G',
    east: 'D',
    west: 'B',
  },
};
