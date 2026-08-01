/**
 * Strings the client scripts write at runtime.
 *
 * These are serialised into a JSON blob in the page and read once on boot, so
 * this file is the only place in the browser bundle where language lives — the
 * scripts themselves hold no copy at all. Kept apart from `ui.ts` because that
 * file carries long prose that has no business crossing to the client.
 *
 * `{name}` placeholders are substituted by `t()`. Where a language needs a
 * different word ORDER, moving the placeholder is enough; where it needs a
 * different sentence entirely, write one — nothing here is composed from
 * fragments, precisely so that stays possible.
 */

export const messages = {
  compass: {
    /** The strip under the card, when nothing transient is holding it. */
    infoPreview: 'Demo reading — no compass sensor.',
    infoBlocked:
      'Motion access is blocked. Allow it for this site in your browser settings, then tap Enable Compass.',
    infoLive: 'Live',

    ctaEnable: 'Enable Compass',
    ctaRecalibrate: 'Recalibrate',
    ctaCalibrate: 'Calibrate',
    ctaChecking: 'Checking…',
    locating: 'Locating…',

    /** Caption inside the dial. Only ever shown over a real reading. */
    refTrue: 'TRUE NORTH',
    refMagnetic: 'MAGNETIC NORTH',

    calHint: 'Keep it clear of magnets and metal.',
    calHintDone: 'Done — that should do it.',
    calHintProgress: 'Keep going… {pct}%',
    calibrated: 'Compass calibrated.',

    trueNorthFailed: 'Could not work out true north here. Showing magnetic north.',
    locationFailed: 'Location unavailable. Allow location access to see coordinates.',

    /** `{v}` already carries its sign and degree symbol, e.g. "−2.4°". */
    declination: '{v} declination',
    modalPlace: "You're at {place}.",
    modalPlaceDeclination: "You're at {place}. Magnetic declination here is {decl}.",

    copy: 'Copy',
    copied: 'Copied',
    selected: 'Selected',

    /** Throttled screen-reader announcement of the heading. */
    srHeading: '{deg} degrees, {cardinal}',
  },

  /** The location bar and Facing mode, shared by both sky pages. */
  sky: {
    locating: 'Locating…',
    locateFailed: 'Could not get your location. Allow location access, or search for a city.',
    recent: 'Recent',
    searching: 'Searching…',
    noResults: 'No matching place found.',
    searchFailed: 'Search is unavailable. Try again, or paste coordinates.',
    coordsOutOfRange: 'Latitude must be within ±90 and longitude within ±180.',
    startPrompt: 'Search a city, or use your current location.',
    /** Leads the location sub-line when the place came from the network edge. */
    approximate: 'Approximate',
    /**
     * Stands in for the date itself when the viewed day is the current one.
     * Separate from the "Today" BUTTON in `ui.sky.today` even though English
     * spells them the same: one is a date, the other is an instruction, and
     * several languages inflect those differently.
     */
    todayLabel: 'Today',

    facingStarting: 'Starting compass…',
    facingLive: 'Turn until the marker reaches the top.',
    facingBlocked: 'Motion access is blocked. Allow it for this site, then tap Facing again.',
    facingUnsupported: 'This device has no compass sensor.',

    /** Azimuth readout under the dial. */
    azimuthValue: '{deg}° from north',
    /** Altitude when the body is below the horizon. */
    altitudeBelow: '{v}° down',
    /**
     * Marks an evening event that lands after midnight, as published tables do.
     * Without it "Last light 12:11 AM" reads as twelve hours before it happens.
     */
    nextDaySuffix: ' +1',
  },

  sun: {
    /** Sunrise and sunset under midnight sun or polar night. */
    none: 'None',
    notePolarDay: "Midnight sun — the sun doesn't set that day.",
    notePolarNight: "Polar night — the sun doesn't rise that day.",

    /** Pinned to a chosen time: describe the sky, never count down to it. */
    pinnedAboveWithSunset: 'Above the horizon — {d} of daylight left at this point.',
    pinnedAbove: 'Above the horizon at this time.',
    pinnedBelowWithSunrise: 'Below the horizon — {d} before sunrise.',
    pinnedBelow: 'Below the horizon at this time.',

    liveBelowWithSunrise: 'Below the horizon. Sunrise in {d}.',
    liveBelowSet: 'Below the horizon — the sun has set for today.',
    liveAboveWithSunset: 'Sunset in {d}.',
    liveAboveNoSunset: "The sun doesn't set again today.",

    twilightPolarDay:
      'The sun stays above the horizon all day, so there is no twilight to report.',
    twilightPolarNight: 'The sun stays below the horizon all day.',
    twilightNightless:
      'The sun never drops more than 6° below the horizon tonight — it does not get fully dark here today.',
  },

  moon: {
    upAllDay: 'Up all day',
    neverUp: 'Never up',
    noneToday: 'None today',

    /**
     * Phase names, indexed by eighth of the cycle starting at new moon. An
     * index rather than a string, so the astronomy stays language-free.
     */
    phases: [
      'New Moon',
      'Waxing Crescent',
      'First Quarter',
      'Waxing Gibbous',
      'Full Moon',
      'Waning Gibbous',
      'Last Quarter',
      'Waning Crescent',
    ],

    phaseLine: '{name} · {pct}% lit',
    distance: '{km} km',
    age: '{days} days',
    /** Transit row: time, then the altitude reached. */
    transit: '{time} · {alt}°',

    noteNeverUp: 'The moon stays below the horizon all day here.',
    noteAlwaysUp: 'The moon is above the horizon all day here.',

    pinnedAboveWithSet: 'Above the horizon — sets {d} later.',
    pinnedAbove: 'Above the horizon at this time.',
    pinnedBelowWithRise: 'Below the horizon — rises {d} later.',
    pinnedBelow: 'Below the horizon at this time.',

    liveBelowWithRise: 'Below the horizon. Moonrise in {d}.',
    liveBelowSet: 'Below the horizon — the moon has set.',
    liveAboveWithSet: 'Moonset in {d}.',
    liveAbovePhase: '{name}, {pct}% lit.',
  },

  /**
   * Hemisphere letters for a formatted coordinate.
   *
   * Not decoration: these are the initials of the direction words, so they
   * change with the language exactly as the dial glyphs do.
   */
  hemisphere: {
    north: 'N',
    south: 'S',
    east: 'E',
    west: 'W',
  },
};
