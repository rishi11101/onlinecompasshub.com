/**
 * French runtime strings.
 *
 * Register is "vous" — and that is not a retreat from the informal tone the
 * Spanish and Portuguese locales use. In those languages the informal form IS
 * the neutral one for web copy; in French it is not, and "tu" on a tool a
 * stranger has just opened reads as presumptuous rather than friendly. Same
 * intent, opposite grammatical choice.
 *
 * "Téléphone" for the device: "portable" is France-only and "cellulaire" is
 * Québec-only, and this locale serves both.
 */

export const messages = {
  compass: {
    /**
     * Must hold ONE line at 360px, against a measured 294px budget. French is
     * a wordy language and this is the tightest string in the locale —
     * verified in the browser with the real font.
     */
    infoPreview: 'Démo — aucun capteur de boussole.',
    infoBlocked:
      "L'accès aux capteurs de mouvement est bloqué. Autorisez-le pour ce site dans les réglages du navigateur, puis touchez Activer la boussole.",
    infoLive: 'En direct',

    ctaEnable: 'Activer la boussole',
    ctaRecalibrate: 'Recalibrer',
    ctaCalibrate: 'Calibrer',
    ctaChecking: 'Vérification…',
    locating: 'Localisation…',

    refTrue: 'NORD GÉOGRAPHIQUE',
    refMagnetic: 'NORD MAGNÉTIQUE',

    calHint: 'Éloignez-le des aimants et du métal.',
    calHintDone: 'Terminé — cela suffit.',
    calHintProgress: 'Continuez… {pct} %',
    calibrated: 'Boussole calibrée.',

    trueNorthFailed:
      "Impossible de déterminer le nord géographique ici. Le nord magnétique est affiché.",
    locationFailed:
      "Position indisponible. Autorisez l'accès à la position pour voir les coordonnées.",

    declination: '{v} de déclinaison',
    modalPlace: 'Vous êtes à {place}.',
    modalPlaceDeclination: 'Vous êtes à {place}. La déclinaison magnétique y est de {decl}.',

    copy: 'Copier',
    copied: 'Copié',
    selected: 'Sélectionné',

    srHeading: '{deg} degrés, {cardinal}',
  },

  sky: {
    locating: 'Localisation…',
    locateFailed:
      "Impossible d'obtenir votre position. Autorisez l'accès, ou cherchez une ville.",
    recent: 'Récents',
    searching: 'Recherche…',
    noResults: 'Aucun lieu correspondant.',
    searchFailed: 'La recherche est indisponible. Réessayez, ou collez des coordonnées.',
    coordsOutOfRange: 'La latitude doit être comprise entre ±90 et la longitude entre ±180.',
    startPrompt: 'Cherchez une ville, ou utilisez votre position actuelle.',
    approximate: 'Approximative',
    todayLabel: "Aujourd'hui",

    facingStarting: 'Démarrage de la boussole…',
    facingLive: "Tournez jusqu'à ce que le repère soit en haut.",
    facingBlocked:
      "L'accès aux capteurs de mouvement est bloqué. Autorisez-le pour ce site, puis touchez de nouveau Orientation.",
    facingUnsupported: "Cet appareil n'a pas de capteur de boussole.",

    azimuthValue: '{deg}° depuis le nord',
    /** Short: this lands in a third-width stat cell alongside two others. */
    altitudeBelow: '{v}° sous l’horizon',
    nextDaySuffix: ' +1',
  },

  sun: {
    none: 'Aucun',
    notePolarDay: 'Soleil de minuit — ce jour-là le soleil ne se couche pas.',
    notePolarNight: 'Nuit polaire — ce jour-là le soleil ne se lève pas.',

    pinnedAboveWithSunset: "Au-dessus de l'horizon — il reste alors {d} de jour.",
    pinnedAbove: "Au-dessus de l'horizon à cette heure-là.",
    pinnedBelowWithSunrise: "Sous l'horizon — encore {d} avant le lever du soleil.",
    pinnedBelow: "Sous l'horizon à cette heure-là.",

    liveBelowWithSunrise: "Sous l'horizon. Lever du soleil dans {d}.",
    liveBelowSet: "Sous l'horizon — le soleil est déjà couché.",
    liveAboveWithSunset: 'Coucher du soleil dans {d}.',
    liveAboveNoSunset: 'Le soleil ne se couche plus aujourd’hui.',

    twilightPolarDay:
      "Le soleil reste au-dessus de l'horizon toute la journée : il n'y a donc aucun crépuscule à indiquer.",
    twilightPolarNight: "Le soleil reste sous l'horizon toute la journée.",
    twilightNightless:
      "Cette nuit le soleil ne descend pas à plus de 6° sous l'horizon : il ne fera pas complètement noir ici.",
  },

  moon: {
    upAllDay: 'Toute la journée',
    neverUp: 'Jamais levée',
    noneToday: "Aucun aujourd'hui",

    /** The standard French names for the eight phases. */
    phases: [
      'Nouvelle lune',
      'Premier croissant',
      'Premier quartier',
      'Lune gibbeuse croissante',
      'Pleine lune',
      'Lune gibbeuse décroissante',
      'Dernier quartier',
      'Dernier croissant',
    ],

    phaseLine: '{name} · {pct} % éclairée',
    distance: '{km} km',
    age: '{days} jours',
    transit: '{time} · {alt}°',

    noteNeverUp: "Ici la lune reste sous l'horizon toute la journée.",
    noteAlwaysUp: "Ici la lune reste au-dessus de l'horizon toute la journée.",

    pinnedAboveWithSet: "Au-dessus de l'horizon — se couche {d} plus tard.",
    pinnedAbove: "Au-dessus de l'horizon à cette heure-là.",
    pinnedBelowWithRise: "Sous l'horizon — se lève {d} plus tard.",
    pinnedBelow: "Sous l'horizon à cette heure-là.",

    liveBelowWithRise: "Sous l'horizon. Lever de lune dans {d}.",
    liveBelowSet: "Sous l'horizon — la lune est couchée.",
    liveAboveWithSet: 'Coucher de lune dans {d}.',
    liveAbovePhase: '{name}, {pct} % éclairée.',
  },

  /** Nord, Sud, Est, **Ouest** — the same O-for-west the dial uses. */
  hemisphere: {
    north: 'N',
    south: 'S',
    east: 'E',
    west: 'O',
  },
};
