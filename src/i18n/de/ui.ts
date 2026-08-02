/**
 * German interface copy.
 *
 * Vocabulary decisions running through the locale:
 *
 * - **"geografisch Nord" / "magnetisch Nord"** for the north reference. The
 *   nautical terms are *rechtweisend* and *missweisend*, which are the precise
 *   ones and also jargon most readers have never met; the geografisch pair is
 *   what German Wikipedia and school geography use.
 * - **"Deklination"** for declination, with "Missweisung" named once in the
 *   FAQ so the page answers that query too.
 * - **"Höhe"** for the angle above the horizon, never "Höhenlage" or
 *   "Seehöhe", which mean elevation — and this page shows both numbers.
 */

import type { LinkedLine } from '../en/ui.ts';

export const ui = {
  common: {
    brand: 'Compass Hub',
    skipToContent: 'Zum Hauptinhalt springen',
    toolsNavLabel: 'Werkzeuge',
    nav: {
      compass: 'Kompass',
      sun: 'Sonne',
      moon: 'Mond',
    },
    footer: {
      tagline:
        'Ein Kompass und zwei Seiten, die berechnen, wo Sonne und Mond stehen. Keine App, keine Anmeldung.',
      toolsHeading: 'Werkzeuge',
      companyHeading: 'Informationen',
      links: {
        compass: 'Kompass',
        sun: 'Sonnenstand',
        moon: 'Mondstand',
        about: 'Über das Projekt',
        contact: 'Kontakt',
        privacy: 'Datenschutz',
        terms: 'Nutzungsbedingungen',
      },
      copyright: '© {year} Compass Hub. Kostenlos, ohne Anmeldung.',
    },
    faqTitle: 'Häufige Fragen',
    languageLabel: 'Sprache',
    lastUpdated: 'Zuletzt aktualisiert: {date}',
  },

  compass: {
    h1: 'Online-Kompass',
    /** Measured: holds two lines at 360px, same as the English. */
    subtitle: 'Richte dein Handy aus und lies die Richtung live ab. Sie verlässt dein Gerät nie.',
    cardTitle: 'Live-Kompass',
    dialTitle: 'Kompassrose mit der aktuellen Richtung',
    /**
     * Shown under the card, always. Replaced a figure-8 overlay whose progress
     * ring pretended to measure a calibration no browser reports.
     *
     * Must hold TWO lines at 360px — the dial's height budget in
     * CompassCard.astro reserves exactly that. A longer line pushes the
     * instrument below the fold, so shorten the wording rather than the budget.
     */
    tip: 'Anzeige wirkt falsch? Bewege dein Handy in einer 8.',
    tipLabel: 'Tipp:',
    modeLabel: 'Nordreferenz',
    modeMagnetic: 'Magnetisch',
    modeTrue: 'Geografisch',
    modalTitle: 'Hier Gibt Es Keinen Kompass-Sensor',
    modalBody:
      'Ein Magnetometer ist Handy-Hardware: Laptops und Desktop-Rechner haben keins, die Rose oben ist also eine Demo. Scanne den Code, um den Kompass auf deinem Handy zu öffnen.',
    modalSunTitle: 'Probier stattdessen den Sonnenstand',
    modalSunNote: 'Sonnenrichtung und Aufgangszeiten funktionieren auf diesem Gerät.',
    modalClose: 'Verstanden',
    faqClose:
      'Kostenlos, ohne Anmeldung, und läuft in jedem modernen Browser auf Android, iPhone und iPad.',
  },

  sky: {
    locationPlaceholder: 'Ort wählen',
    change: 'Ändern',
    zoneWarning:
      'Die Zeiten unten nutzen die Zeitzone deines Geräts, nicht die dieses Ortes. Suche die Stadt, um die lokalen Zeiten zu sehen.',
    searchPlaceholder: 'Stadt suchen oder 35.68, 139.65 einfügen',
    searchLabel: 'Stadt suchen oder Koordinaten eingeben',
    locate: 'Standort nutzen',
    prevDay: 'Vorheriger Tag',
    nextDay: 'Nächster Tag',
    dateLabel: 'Datum',
    today: 'Heute',
    now: 'Jetzt',
    facingGroupLabel: 'Ausrichtung der Rose',
    facingNorthUp: 'Norden oben',
    facingDevice: 'Blickrichtung',
    azimuthLabel: 'Azimut',
  },

  sun: {
    h1: 'Sonnenstand berechnen',
    subtitle: 'Wohin schauen, wie hoch sie steht und wann sie heute auf- und untergeht.',
    cardTitle: 'Sonnenrichtung',
    dialTitle: 'Kompass, der die Richtung zur Sonne zeigt',
    directionOverline: 'SONNENRICHTUNG',
    timeSliderLabel: 'Tageszeit für den Sonnenstand',
    statsLabel: 'Sonnenzeiten heute',
    moreLabel: 'Weitere Sonnenzeiten',
    disclaimer:
      'Die Zeiten setzen einen flachen Horizont auf deiner Höhe voraus. Berge und Gebäude verschieben das, was du tatsächlich siehst, um einige Minuten.',
    stats: {
      altitude: 'Höhe',
      /* Short forms: the three primary cells are ~82px wide at 360px, and
         SONNENAUFGANG does not come close to fitting. */
      sunrise: 'Aufgang',
      sunset: 'Untergang',
      noon: 'Sonnenmittag',
      peak: 'Höchststand',
      daylength: 'Tageslänge',
      'astro-dawn': 'Astronomische Morgendämmerung',
      'nautical-dawn': 'Nautische Morgendämmerung',
      dawn: 'Erstes Licht',
      'golden-end': 'Ende der goldenen Stunde (morgens)',
      'golden-start': 'Beginn der goldenen Stunde (abends)',
      dusk: 'Letztes Licht',
      'nautical-dusk': 'Nautische Abenddämmerung',
      'astro-dusk': 'Astronomische Abenddämmerung',
    },
    faqClose: {
      before:
        'Kostenlos, ohne Anmeldung, läuft in jedem Browser. Wenn du eine Richtung brauchst statt der Sonne: der ',
      link: 'Online-Kompass',
      after: ' liest das Magnetometer deines Handys direkt aus.',
    } satisfies LinkedLine,
  },

  moon: {
    h1: 'Mondstand berechnen',
    subtitle: 'Wohin schauen, welche Phase heute Nacht, und wann er auf- und untergeht.',
    cardTitle: 'Mondrichtung',
    dialTitle: 'Kompass, der die Richtung zum Mond zeigt',
    directionOverline: 'MONDRICHTUNG',
    timeSliderLabel: 'Tageszeit für den Mondstand',
    statsLabel: 'Mondzeiten heute Nacht',
    moreLabel: 'Weitere Monddaten',
    disclaimer:
      'Korrigiert für deine Position auf der Erdoberfläche, was den Mond nahe am Horizont um bis zu ein Grad verschiebt. Auf- und Untergang setzen einen flachen Horizont auf deiner Höhe voraus.',
    stats: {
      altitude: 'Höhe',
      moonrise: 'Aufgang',
      moonset: 'Untergang',
      transit: 'Höchststand',
      distance: 'Entfernung',
      age: 'Mondalter',
      'next-full': 'Nächster Vollmond',
      'next-new': 'Nächster Neumond',
    },
    faqClose: {
      before: 'Kostenlos, ohne Anmeldung, läuft in jedem Browser. Für Richtungen bei Tag macht der ',
      link: 'Sonnenstand',
      after: ' dasselbe mit der Sonne.',
    } satisfies LinkedLine,
  },

  text: {
    about: {
      heading: 'Über das Projekt',
      intro:
        'Compass Hub sind drei kleine Werkzeuge: ein Kompass und zwei Seiten, die berechnen, wo Sonne und Mond stehen. Es gibt sie, weil viele der kostenlosen Angebote still und leise falsch liegen.',
      updated: null as string | null,
    },
    contact: {
      heading: 'Kontakt',
      intro: 'Eine Adresse, und am anderen Ende sitze ich. Kein Formular, keine Ticketnummer.',
      updated: null as string | null,
    },
    privacy: {
      heading: 'Datenschutz',
      intro:
        'Statt einer Seite voller Beteuerungen hier die konkrete Fassung: was deinen Browser verlässt, wohin es geht und was zurückbleibt.',
      updated: '31. Juli 2026' as string | null,
    },
    terms: {
      heading: 'Nutzungsbedingungen',
      intro:
        'Kurzfassung: Die Werkzeuge sind kostenlos, sie werden so angeboten, wie sie sind, und du solltest nichts Wichtiges auf sie setzen.',
      updated: '31. Juli 2026' as string | null,
    },
  },
};
