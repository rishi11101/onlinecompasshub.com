/**
 * Turkish interface copy.
 *
 * Vocabulary decisions:
 *
 * - **"gerçek kuzey" / "manyetik kuzey"** for the north reference — the pair
 *   Turkish navigation and scouting material uses.
 * - **"manyetik sapma"** for declination, which is the ordinary term; the more
 *   technical "manyetik deklinasyon" is understood but sounds imported.
 * - **"Yükseklik"** for the angle above the horizon. Turkish is the one
 *   language here with no ambiguity to manage: elevation above sea level is
 *   "rakım", a completely different word.
 * - **"altın saat"** for golden hour — the native term is what photographers
 *   say and search.
 */

import type { LinkedLine } from '../en/ui.ts';

export const ui = {
  common: {
    brand: 'Compass Hub',
    skipToContent: 'Ana içeriğe geç',
    toolsNavLabel: 'Araçlar',
    nav: {
      compass: 'Pusula',
      sun: 'Güneş',
      moon: 'Ay',
    },
    footer: {
      tagline:
        'Bir pusula ve güneşin ile ayın nerede olduğunu hesaplayan iki sayfa. Uygulama yok, kayıt yok.',
      toolsHeading: 'Araçlar',
      companyHeading: 'Bilgi',
      links: {
        compass: 'Pusula',
        sun: 'Güneşin Konumu',
        moon: 'Ayın Konumu',
        about: 'Hakkında',
        contact: 'İletişim',
        privacy: 'Gizlilik Politikası',
        terms: 'Kullanım Koşulları',
      },
      copyright: '© {year} Compass Hub. Ücretsiz, kayıt gerekmez.',
    },
    faqTitle: 'Sık sorulan sorular',
    languageLabel: 'Dil',
    lastUpdated: 'Son güncelleme: {date}',
  },

  compass: {
    h1: 'Online Pusula',
    /** Measured: holds two lines at 360px. */
    subtitle: 'Telefonunuzu doğrultun, yönünüzü anında görün. Veri cihazınızdan hiç çıkmaz.',
    cardTitle: 'Canlı pusula',
    dialTitle: 'Geçerli yönü gösteren pusula kadranı',
    /**
     * Shown under the card, always. Replaced a figure-8 overlay whose progress
     * ring pretended to measure a calibration no browser reports.
     *
     * Must hold TWO lines at 360px — the dial's height budget in
     * CompassCard.astro reserves exactly that. A longer line pushes the
     * instrument below the fold, so shorten the wording rather than the budget.
     */
    tip: 'Okuma yanlış mı görünüyor? Telefonu 8 çizerek hareket ettirin.',
    tipLabel: 'İpucu:',
    modeLabel: 'Kuzey referansı',
    modeMagnetic: 'Manyetik',
    modeTrue: 'Gerçek',
    modalTitle: 'Burada Pusula Sensörü Yok',
    modalBody:
      'Manyetometre telefon donanımıdır: masaüstü bilgisayarlarda ve dizüstülerde bulunmaz, bu yüzden yukarıdaki kadran bir demodur. Gerçek pusulayı telefonunuzda açmak için kodu okutun.',
    modalSunTitle: 'Bunun yerine güneşin konumunu deneyin',
    modalSunNote: 'Güneşin yönü ve doğuş saatleri bu cihazda çalışır.',
    modalClose: 'Anladım',
    faqClose:
      'Ücretsiz, kayıt gerekmez ve Android, iPhone ile iPad’de her güncel tarayıcıda çalışır.',
  },

  sky: {
    locationPlaceholder: 'Bir konum seçin',
    change: 'Değiştir',
    zoneWarning:
      'Aşağıdaki saatler bu yerin değil, cihazınızın saat dilimini kullanıyor. Yerel saatler için şehri arayın.',
    searchPlaceholder: 'Şehir arayın veya 35.68, 139.65 yapıştırın',
    searchLabel: 'Şehir arayın veya koordinat girin',
    locate: 'Konumumu kullan',
    prevDay: 'Önceki gün',
    nextDay: 'Sonraki gün',
    dateLabel: 'Tarih',
    today: 'Bugün',
    now: 'Şimdi',
    facingGroupLabel: 'Kadranın yönü',
    facingNorthUp: 'Kuzey yukarıda',
    facingDevice: 'Baktığınız yön',
    azimuthLabel: 'Azimut',
  },

  sun: {
    h1: 'Güneşin Konumu',
    subtitle: 'Nereye bakmalı, güneş ne kadar yüksekte, ve bugünün doğuş ile batış saatleri.',
    cardTitle: 'Güneşin yönü',
    dialTitle: 'Güneşin hangi yönde olduğunu gösteren pusula',
    directionOverline: 'GÜNEŞİN YÖNÜ',
    timeSliderLabel: 'Güneşin konumu için günün saati',
    statsLabel: 'Bugünün güneş saatleri',
    moreLabel: 'Diğer güneş saatleri',
    disclaimer:
      'Saatler, bulunduğunuz yükseltide düz bir ufuk varsayar. Tepeler ve binalar gerçekte gördüğünüzü birkaç dakika kaydırır.',
    stats: {
      altitude: 'Yükseklik',
      sunrise: 'Doğuş',
      sunset: 'Batış',
      noon: 'Güneş öğlesi',
      peak: 'En yüksek nokta',
      daylength: 'Gün uzunluğu',
      'astro-dawn': 'Astronomik şafak',
      'nautical-dawn': 'Denizcilik şafağı',
      dawn: 'İlk ışık',
      'golden-end': 'Sabah altın saatinin sonu',
      'golden-start': 'Akşam altın saatinin başı',
      dusk: 'Son ışık',
      'nautical-dusk': 'Denizcilik alacakaranlığı',
      'astro-dusk': 'Astronomik alacakaranlık',
    },
    faqClose: {
      before:
        'Ücretsiz, kayıt gerekmez, her tarayıcıda çalışır. Güneş değil de doğrudan bir yön gerekiyorsa, ',
      link: 'online pusula',
      after: ' telefonunuzun manyetometresini doğrudan okur.',
    } satisfies LinkedLine,
  },

  moon: {
    h1: 'Ayın Konumu',
    subtitle: 'Nereye bakmalı, bu geceki evre, ve ayın doğuş ile batış saatleri.',
    cardTitle: 'Ayın yönü',
    dialTitle: 'Ayın hangi yönde olduğunu gösteren pusula',
    directionOverline: 'AYIN YÖNÜ',
    timeSliderLabel: 'Ayın konumu için günün saati',
    statsLabel: 'Bu gecenin ay saatleri',
    moreLabel: 'Diğer ay bilgileri',
    disclaimer:
      'Yer yüzeyindeki konumunuza göre düzeltilmiştir; bu düzeltme ufka yakınken ayı bir dereceye kadar kaydırır. Doğuş ve batış, bulunduğunuz yükseltide düz bir ufuk varsayar.',
    stats: {
      altitude: 'Yükseklik',
      moonrise: 'Doğuş',
      moonset: 'Batış',
      transit: 'En yüksek nokta',
      distance: 'Uzaklık',
      age: 'Ay yaşı',
      'next-full': 'Sonraki dolunay',
      'next-new': 'Sonraki yeni ay',
    },
    faqClose: {
      before: 'Ücretsiz, kayıt gerekmez, her tarayıcıda çalışır. Gündüz yönler için ',
      link: 'güneşin konumu',
      after: ' aynı işi güneşle yapar.',
    } satisfies LinkedLine,
  },

  text: {
    about: {
      heading: 'Hakkında',
      intro:
        'Compass Hub üç küçük araçtan oluşuyor: bir pusula ve güneşin ile ayın nerede olduğunu hesaplayan iki sayfa. Var olma sebebi, ücretsiz olanların çoğunun sessizce yanılması.',
      updated: null as string | null,
    },
    contact: {
      heading: 'İletişim',
      intro: 'Tek bir adres, ve diğer uçta ben varım. Form yok, talep numarası yok.',
      updated: null as string | null,
    },
    privacy: {
      heading: 'Gizlilik',
      intro:
        'Güven veren cümlelerle dolu bir sayfa yerine somut hâli: tarayıcınızdan ne çıkıyor, nereye gidiyor ve geride ne kalıyor.',
      updated: '31 Temmuz 2026' as string | null,
    },
    terms: {
      heading: 'Kullanım Koşulları',
      intro:
        'Kısacası: araçlar ücretsiz, olduğu gibi sunuluyor ve önemli hiçbir şeyi bunlara bağlamamalısınız.',
      updated: '31 Temmuz 2026' as string | null,
    },
  },
};
