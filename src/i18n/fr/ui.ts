/**
 * French interface copy.
 *
 * Vocabulary decisions:
 *
 * - **"nord géographique" / "nord magnétique"** — the standard French pair.
 *   "Nord vrai" exists but is a calque that reads as translated English.
 * - **"Hauteur"** for the angle above the horizon, never "altitude", which in
 *   French means height above sea level — and this page shows both numbers.
 * - **"heure dorée"** for golden hour: the French term is well established and
 *   searched, unlike Indonesian where the English borrowing won.
 *
 * Typography: French takes a narrow no-break space before %, and before the
 * high punctuation marks : ; ! ? — written here as U+202F where it appears.
 */

import type { LinkedLine } from '../en/ui.ts';

export const ui = {
  common: {
    brand: 'Compass Hub',
    skipToContent: 'Aller au contenu principal',
    toolsNavLabel: 'Outils',
    nav: {
      compass: 'Boussole',
      sun: 'Soleil',
      moon: 'Lune',
    },
    footer: {
      tagline:
        'Une boussole, et deux pages qui calculent où sont le soleil et la lune. Sans application, sans inscription.',
      toolsHeading: 'Outils',
      companyHeading: 'Informations',
      links: {
        compass: 'Boussole',
        sun: 'Position du Soleil',
        moon: 'Position de la Lune',
        about: 'À propos',
        contact: 'Contact',
        privacy: 'Confidentialité',
        terms: "Conditions d'utilisation",
      },
      copyright: '© {year} Compass Hub. Gratuit, sans inscription.',
    },
    faqTitle: 'Questions fréquentes',
    languageLabel: 'Langue',
    lastUpdated: 'Dernière mise à jour : {date}',
  },

  compass: {
    h1: 'Boussole en ligne',
    /** Measured: holds two lines at 360px. */
    subtitle:
      'Orientez votre téléphone pour voir votre cap en direct. Il ne quitte jamais votre appareil.',
    cardTitle: 'Boussole en direct',
    dialTitle: 'Cadran de boussole indiquant le cap actuel',
    /**
     * Shown under the card, always. Replaced a figure-8 overlay whose progress
     * ring pretended to measure a calibration no browser reports.
     *
     * Must hold TWO lines at 360px — the dial's height budget in
     * CompassCard.astro reserves exactly that. A longer line pushes the
     * instrument below the fold, so shorten the wording rather than the budget.
     */
    tip: 'La lecture semble fausse ? Bougez le téléphone en forme de 8.',
    tipLabel: 'Astuce :',
    modeLabel: 'Référence du nord',
    modeMagnetic: 'Magnétique',
    modeTrue: 'Géographique',
    modalTitle: 'Aucun Capteur de Boussole Ici',
    modalBody:
      "Le magnétomètre est un composant de téléphone : les ordinateurs portables et de bureau n'en ont pas, le cadran ci-dessus est donc une démonstration. Scannez le code pour ouvrir la boussole sur votre téléphone.",
    modalSunTitle: 'Essayez plutôt la position du soleil',
    modalSunNote: "La direction du soleil et les heures de lever fonctionnent sur cet appareil.",
    modalClose: 'Compris',
    faqClose:
      'Gratuit, sans inscription, et fonctionne dans tout navigateur récent sur Android, iPhone et iPad.',
  },

  sky: {
    locationPlaceholder: 'Choisir un lieu',
    change: 'Modifier',
    zoneWarning:
      "Les heures ci-dessous utilisent le fuseau horaire de votre appareil, pas celui de ce lieu. Cherchez la ville pour obtenir les heures locales.",
    searchPlaceholder: 'Cherchez une ville, ou collez 35.68, 139.65',
    searchLabel: 'Cherchez une ville ou saisissez des coordonnées',
    locate: 'Ma position',
    prevDay: 'Jour précédent',
    nextDay: 'Jour suivant',
    dateLabel: 'Date',
    today: "Aujourd'hui",
    now: 'Maintenant',
    facingGroupLabel: 'Orientation du cadran',
    facingNorthUp: 'Nord en haut',
    facingDevice: 'Orientation',
    azimuthLabel: 'Azimut',
  },

  sun: {
    h1: 'Position du Soleil',
    subtitle: "Où regarder, à quelle hauteur il est, et les heures de lever et de coucher.",
    cardTitle: 'Direction du soleil',
    dialTitle: 'Boussole indiquant la direction du soleil',
    directionOverline: 'DIRECTION DU SOLEIL',
    timeSliderLabel: 'Heure de la journée pour la position du soleil',
    statsLabel: "Heures du soleil aujourd'hui",
    moreLabel: 'Autres heures du soleil',
    disclaimer:
      "Les heures supposent un horizon plat à votre altitude. Collines et bâtiments décalent de quelques minutes ce que vous voyez réellement.",
    stats: {
      altitude: 'Hauteur',
      sunrise: 'Lever',
      sunset: 'Coucher',
      noon: 'Midi solaire',
      peak: 'Point culminant',
      daylength: 'Durée du jour',
      'astro-dawn': 'Aube astronomique',
      'nautical-dawn': 'Aube nautique',
      dawn: 'Première lueur',
      'golden-end': "Fin de l'heure dorée du matin",
      'golden-start': "Début de l'heure dorée du soir",
      dusk: 'Dernière lueur',
      'nautical-dusk': 'Crépuscule nautique',
      'astro-dusk': 'Crépuscule astronomique',
    },
    faqClose: {
      before:
        "Gratuit, sans inscription, fonctionne dans tout navigateur. Si c'est un cap qu'il vous faut et non le soleil, la ",
      link: 'boussole en ligne',
      after: ' lit directement le magnétomètre de votre téléphone.',
    } satisfies LinkedLine,
  },

  moon: {
    h1: 'Position de la Lune',
    subtitle: 'Où regarder, la phase de ce soir, et quand elle se lève et se couche.',
    cardTitle: 'Direction de la lune',
    dialTitle: 'Boussole indiquant la direction de la lune',
    directionOverline: 'DIRECTION DE LA LUNE',
    timeSliderLabel: 'Heure de la journée pour la position de la lune',
    statsLabel: 'Heures de la lune ce soir',
    moreLabel: 'Autres données lunaires',
    disclaimer:
      "Corrigé pour votre position à la surface de la Terre, ce qui déplace la lune jusqu'à un degré près de l'horizon. Lever et coucher supposent un horizon plat à votre altitude.",
    stats: {
      altitude: 'Hauteur',
      moonrise: 'Lever',
      moonset: 'Coucher',
      transit: 'Point culminant',
      distance: 'Distance',
      age: 'Âge de la lune',
      'next-full': 'Prochaine pleine lune',
      'next-new': 'Prochaine nouvelle lune',
    },
    faqClose: {
      before:
        'Gratuit, sans inscription, fonctionne dans tout navigateur. Pour les caps de jour, la ',
      link: 'position du soleil',
      after: ' fait la même chose avec le soleil.',
    } satisfies LinkedLine,
  },

  text: {
    about: {
      heading: 'À propos',
      intro:
        "Compass Hub, ce sont trois petits outils : une boussole, et deux pages qui calculent où sont le soleil et la lune. Ils existent parce que beaucoup des versions gratuites se trompent sans le dire.",
      updated: null as string | null,
    },
    contact: {
      heading: 'Contact',
      intro: "Une seule adresse, et c'est moi à l'autre bout. Pas de formulaire, pas de numéro de ticket.",
      updated: null as string | null,
    },
    privacy: {
      heading: 'Confidentialité',
      intro:
        "Plutôt qu'une page de bonnes intentions, voici la version concrète : ce qui quitte votre navigateur, où cela va, et ce qui reste.",
      updated: '31 juillet 2026' as string | null,
    },
    terms: {
      heading: "Conditions d'utilisation",
      intro:
        "En bref : les outils sont gratuits, fournis tels quels, et vous ne devriez rien miser d'important dessus.",
      updated: '31 juillet 2026' as string | null,
    },
  },
};
