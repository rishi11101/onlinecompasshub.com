/**
 * Interface copy — everything rendered into markup at build time.
 *
 * Strings the client scripts need at runtime live in `messages.ts` instead,
 * because those are shipped to the browser as a JSON blob and the split keeps
 * the long prose out of it. Markup is free to read from either file; the
 * distinction is about what crosses to the client, not about ownership.
 */

/** A sentence with one link in it, kept typed rather than stored as HTML. */
export interface LinkedLine {
  before: string;
  link: string;
  after: string;
}

export const ui = {
  common: {
    brand: 'Compass Hub',
    skipToContent: 'Skip to main content',
    /** Labels the nav landmark for screen readers. */
    toolsNavLabel: 'Tools',
    nav: {
      compass: 'Compass',
      sun: 'Sun',
      moon: 'Moon',
    },
    footer: {
      tagline:
        'A compass, and two pages that work out where the sun and the moon are. No app, no sign-up.',
      toolsHeading: 'Tools',
      companyHeading: 'Company',
      links: {
        compass: 'Compass',
        sun: 'Sun Position',
        moon: 'Moon Position',
        about: 'About',
        contact: 'Contact',
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
      },
      /** `{year}` is stamped at build time. */
      copyright: '© {year} Compass Hub. Free to use, no sign-up required.',
    },
    /** Heading above every FAQ accordion. */
    faqTitle: 'Common questions',
    languageLabel: 'Language',
    /** Dateline on the two legal pages. `{date}` is already formatted prose. */
    lastUpdated: 'Last updated {date}',
  },

  compass: {
    h1: 'Online Compass',
    subtitle: 'Point your phone to see your live heading. Your heading never leaves your device.',
    cardTitle: 'Live Compass',
    dialTitle: 'Compass dial showing the current heading',
    /**
     * What to do when the needle looks wrong.
     *
     * Rendered in the ARTICLE, under the opening section — not on the card.
     * It sat below the status strip for a while, where it answered a doubt the
     * visitor had not had yet: a tool that opens by telling you it might be
     * wrong, and offering a fix, reads as one that expects to be wrong. Below
     * the fold it reaches the person who came looking for it, which is who it
     * was always written for.
     *
     * That move also lifted the two-line width limit this used to carry. The
     * card reserved 44px for it, so a longer translation pushed the instrument
     * below the fold; in prose it simply wraps. Length is free here now.
     */
    tip: 'Reading seems off? Move your phone in a figure-8.',
    /**
     * Leads the line above — one word, plus its punctuation.
     *
     * The colon lives in the STRING rather than the markup because it is not
     * the same mark everywhere: French sets a narrow no-break space before it,
     * and Japanese uses the fullwidth form, which carries its own sidebearing.
     * A colon hard-coded in the template would be wrong in two of ten locales
     * and there would be nowhere to fix it.
     */
    tipLabel: 'Tip:',
    modeLabel: 'North Reference',
    modeMagnetic: 'Magnetic',
    modeTrue: 'True North',
    modalTitle: 'No Compass Sensor Here',
    modalBody:
      "Magnetometers are phone hardware — laptops and desktops don't have one, so the dial above is a demo. Scan to open the live compass on your phone.",
    modalSunTitle: 'Try Sun Position instead',
    modalSunNote: 'Sun direction and sunrise times work on this device.',
    modalClose: 'Got It',
    faqClose:
      'Free to use, no sign-up, and it works in any modern browser on Android, iPhone and iPad.',
  },

  /** The location bar, date bar and facing toggle, shared by both sky pages. */
  sky: {
    locationPlaceholder: 'Choose a location',
    change: 'Change',
    zoneWarning:
      "Times below use your device's time zone, not this location's. Search for the city instead to get local times.",
    searchPlaceholder: 'Search a city, or paste 35.68, 139.65',
    searchLabel: 'Search for a city or enter coordinates',
    locate: 'Locate me',
    prevDay: 'Previous day',
    nextDay: 'Next day',
    dateLabel: 'Date',
    today: 'Today',
    now: 'Now',
    facingGroupLabel: 'Dial orientation',
    facingNorthUp: 'North up',
    facingDevice: 'Facing',
    azimuthLabel: 'Azimuth',
  },

  sun: {
    h1: 'Sun Position Calculator',
    subtitle: "Which way to look, how high it sits, and today's sunrise and sunset.",
    cardTitle: 'Sun direction',
    dialTitle: 'Compass showing which direction the sun is in',
    directionOverline: 'SUN DIRECTION',
    timeSliderLabel: 'Time of day for the sun position',
    statsLabel: "Today's sun times",
    moreLabel: 'More sun times',
    disclaimer:
      'Times assume a flat horizon at your elevation. Hills and buildings will move what you actually see by a few minutes.',
    stats: {
      altitude: 'Altitude',
      sunrise: 'Sunrise',
      sunset: 'Sunset',
      noon: 'Solar noon',
      peak: 'Highest point',
      daylength: 'Day length',
      'astro-dawn': 'Astronomical dawn',
      'nautical-dawn': 'Nautical dawn',
      dawn: 'First light',
      'golden-end': 'Morning golden hour ends',
      'golden-start': 'Evening golden hour starts',
      dusk: 'Last light',
      'nautical-dusk': 'Nautical dusk',
      'astro-dusk': 'Astronomical dusk',
    },
    faqClose: {
      before:
        'Free, no sign-up, runs in any browser. If you want a bearing rather than the sun, the ',
      link: 'online compass',
      after: " reads your phone's magnetometer directly.",
    } satisfies LinkedLine,
  },

  moon: {
    h1: 'Moon Position Calculator',
    subtitle: "Which way to look, tonight's phase, and when it rises and sets.",
    cardTitle: 'Moon direction',
    dialTitle: 'Compass showing which direction the moon is in',
    directionOverline: 'MOON DIRECTION',
    timeSliderLabel: 'Time of day for the moon position',
    statsLabel: "Tonight's moon times",
    moreLabel: 'More moon details',
    disclaimer:
      "Corrected for your position on the Earth's surface, which shifts the moon by up to a degree near the horizon. Rise and set assume a flat horizon at your elevation.",
    stats: {
      altitude: 'Altitude',
      moonrise: 'Moonrise',
      moonset: 'Moonset',
      transit: 'Highest point',
      distance: 'Distance',
      age: 'Moon age',
      'next-full': 'Next full moon',
      'next-new': 'Next new moon',
    },
    faqClose: {
      before: 'Free, no sign-up, runs in any browser. For daytime bearings, the ',
      link: 'sun position calculator',
      after: ' does the same job with the sun.',
    } satisfies LinkedLine,
  },

  /** The pages that are only words. Bodies live in `articles/`. */
  text: {
    about: {
      heading: 'About',
      intro:
        'Compass Hub is three small tools — a compass, and two pages that work out where the sun and the moon are. It exists because a lot of the free ones are quietly wrong.',
      /** Only the two legal pages carry a "last updated" line. */
      updated: null as string | null,
    },
    contact: {
      heading: 'Contact',
      intro: 'One address, and it is me on the other end. No form, no ticket number.',
      updated: null as string | null,
    },
    privacy: {
      heading: 'Privacy',
      intro:
        'Rather than a page of reassurance, here is the specific version: what leaves your browser, where it goes, and what stays behind.',
      updated: '31 July 2026' as string | null,
    },
    terms: {
      heading: 'Terms',
      intro:
        'Short version: the tools are free, they are provided as they are, and you should not bet anything important on them.',
      updated: '31 July 2026' as string | null,
    },
  },
};
