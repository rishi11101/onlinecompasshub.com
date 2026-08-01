/**
 * German runtime strings.
 *
 * Register is "du" throughout — a small, plainly written tool that said "Sie"
 * would sound like a bank, and the English original is deliberately informal.
 *
 * "Handy" rather than "Smartphone" for the device: it is the everyday word
 * across Germany, Austria and Switzerland, and it is two syllables where the
 * alternative is three, which matters in strings this tight.
 *
 * German is the language most likely to blow the width budgets on this site.
 * Every string that lands somewhere measured carries the measurement in its
 * comment.
 */

export const messages = {
  compass: {
    /**
     * Must hold ONE line at 360px, against a measured 294px budget — the strip
     * appears three seconds after load with no user input, so a wrap shifts the
     * vertically centred card.
     *
     * German fights this harder than any locale so far: "Kompasssensor" alone
     * is most of the line. Hyphenated as "Kompass-Sensor", which is permitted
     * and far easier to read than the correct-but-ugly triple s.
     */
    infoPreview: 'Demo – kein Kompass-Sensor.',
    infoBlocked:
      'Der Bewegungszugriff ist blockiert. Erlaube ihn für diese Seite in den Browser-Einstellungen und tippe auf Kompass aktivieren.',
    infoLive: 'Aktiv',

    ctaEnable: 'Kompass aktivieren',
    ctaRecalibrate: 'Neu kalibrieren',
    ctaCalibrate: 'Kalibrieren',
    ctaChecking: 'Prüfe…',
    locating: 'Suche Standort…',

    /** Short forms: the caption sits inside the dial and has little room. */
    refTrue: 'GEOGRAFISCH NORD',
    refMagnetic: 'MAGNETISCH NORD',

    calHint: 'Halte es fern von Magneten und Metall.',
    calHintDone: 'Fertig – das reicht.',
    calHintProgress: 'Weiter so… {pct}%',
    calibrated: 'Kompass kalibriert.',

    trueNorthFailed:
      'Geografisch Nord ließ sich hier nicht bestimmen. Es wird magnetisch Nord angezeigt.',
    locationFailed:
      'Standort nicht verfügbar. Erlaube den Standortzugriff, um die Koordinaten zu sehen.',

    declination: '{v} Deklination',
    modalPlace: 'Du bist in {place}.',
    modalPlaceDeclination: 'Du bist in {place}. Die magnetische Deklination beträgt hier {decl}.',

    copy: 'Kopieren',
    copied: 'Kopiert',
    selected: 'Markiert',

    srHeading: '{deg} Grad, {cardinal}',
  },

  sky: {
    locating: 'Suche Standort…',
    locateFailed: 'Standort nicht gefunden. Erlaube den Zugriff oder suche eine Stadt.',
    recent: 'Zuletzt verwendet',
    searching: 'Suche…',
    noResults: 'Kein passender Ort gefunden.',
    searchFailed: 'Die Suche ist nicht verfügbar. Versuch es erneut oder füge Koordinaten ein.',
    coordsOutOfRange: 'Der Breitengrad muss zwischen ±90 und der Längengrad zwischen ±180 liegen.',
    startPrompt: 'Suche eine Stadt oder nutze deinen aktuellen Standort.',
    approximate: 'Ungefähr',
    todayLabel: 'Heute',

    facingStarting: 'Kompass wird gestartet…',
    facingLive: 'Dreh dich, bis die Markierung oben steht.',
    facingBlocked:
      'Der Bewegungszugriff ist blockiert. Erlaube ihn für diese Seite und tippe erneut auf Blickrichtung.',
    facingUnsupported: 'Dieses Gerät hat keinen Kompass-Sensor.',

    azimuthValue: '{deg}° von Nord',
    /** Short: this lands in a third-width stat cell alongside two others. */
    altitudeBelow: '{v}° darunter',
    nextDaySuffix: ' +1',
  },

  sun: {
    none: 'Keine',
    notePolarDay: 'Mitternachtssonne – an dem Tag geht die Sonne nicht unter.',
    notePolarNight: 'Polarnacht – an dem Tag geht die Sonne nicht auf.',

    pinnedAboveWithSunset: 'Über dem Horizont – dann bleiben noch {d} Tageslicht.',
    pinnedAbove: 'Zu dieser Zeit über dem Horizont.',
    pinnedBelowWithSunrise: 'Unter dem Horizont – noch {d} bis zum Sonnenaufgang.',
    pinnedBelow: 'Zu dieser Zeit unter dem Horizont.',

    liveBelowWithSunrise: 'Unter dem Horizont. Sonnenaufgang in {d}.',
    liveBelowSet: 'Unter dem Horizont – die Sonne ist heute schon untergegangen.',
    liveAboveWithSunset: 'Sonnenuntergang in {d}.',
    liveAboveNoSunset: 'Die Sonne geht heute nicht mehr unter.',

    twilightPolarDay:
      'Die Sonne bleibt den ganzen Tag über dem Horizont, es gibt also keine Dämmerung zu melden.',
    twilightPolarNight: 'Die Sonne bleibt den ganzen Tag unter dem Horizont.',
    twilightNightless:
      'Die Sonne sinkt heute Nacht nicht tiefer als 6° unter den Horizont – hier wird es heute nicht richtig dunkel.',
  },

  moon: {
    upAllDay: 'Ganztägig',
    neverUp: 'Nie sichtbar',
    noneToday: 'Heute keine',

    /** The standard German names for the eight phases. */
    phases: [
      'Neumond',
      'Zunehmende Sichel',
      'Erstes Viertel',
      'Zunehmender Dreiviertelmond',
      'Vollmond',
      'Abnehmender Dreiviertelmond',
      'Letztes Viertel',
      'Abnehmende Sichel',
    ],

    phaseLine: '{name} · {pct}% beleuchtet',
    distance: '{km} km',
    age: '{days} Tage',
    transit: '{time} · {alt}°',

    noteNeverUp: 'Der Mond bleibt hier den ganzen Tag unter dem Horizont.',
    noteAlwaysUp: 'Der Mond bleibt hier den ganzen Tag über dem Horizont.',

    pinnedAboveWithSet: 'Über dem Horizont – geht {d} später unter.',
    pinnedAbove: 'Zu dieser Zeit über dem Horizont.',
    pinnedBelowWithRise: 'Unter dem Horizont – geht {d} später auf.',
    pinnedBelow: 'Zu dieser Zeit unter dem Horizont.',

    liveBelowWithRise: 'Unter dem Horizont. Mondaufgang in {d}.',
    liveBelowSet: 'Unter dem Horizont – der Mond ist untergegangen.',
    liveAboveWithSet: 'Monduntergang in {d}.',
    liveAbovePhase: '{name}, {pct}% beleuchtet.',
  },

  /**
   * Nord, Süd, **Ost**, West. Note the east letter again: a coordinate here
   * reads "13.4050° O" and that O is EAST, the opposite of what the same
   * letter means in the Spanish and Portuguese dictionaries.
   */
  hemisphere: {
    north: 'N',
    south: 'S',
    east: 'O',
    west: 'W',
  },
};
