/**
 * Spanish runtime strings.
 *
 * Neutral register throughout: "teléfono" rather than "móvil" (Spain) or
 * "celular" (Latin America), and the informal "tú" — which is what a small,
 * plainly-written tool uses in every Spanish market, where "usted" would read
 * as a bank.
 */

export const messages = {
  compass: {
    /**
     * Must hold ONE line at 360px. It appears three seconds after load with no
     * user input, so a wrap would grow the strip and shift the vertically
     * centred card — a pure CLS penalty.
     *
     * The budget is 294px: 324 of content at a 360px viewport, less the
     * strip's padding, the live dot and its gap. Measured in the browser with
     * Hanken Grotesk actually loaded, this renders at 278px. The obvious
     * phrasing — "Lectura de demostración — sin sensor de brújula." — is
     * 357px and wraps, which is why it is not the one here. Do not lengthen
     * this string without re-measuring.
     */
    infoPreview: 'Demostración — sin sensor de brújula.',
    infoBlocked:
      'El acceso al movimiento está bloqueado. Actívalo para este sitio en los ajustes del navegador y pulsa Activar brújula.',
    /** The status dot's label. "Activa" travels better than "En vivo". */
    infoLive: 'Activa',

    ctaEnable: 'Activar brújula',
    ctaRecalibrate: 'Recalibrar',
    ctaCalibrate: 'Calibrar',
    ctaChecking: 'Verificando…',
    locating: 'Ubicando…',

    refTrue: 'NORTE GEOGRÁFICO',
    refMagnetic: 'NORTE MAGNÉTICO',

    calHint: 'Mantenlo lejos de imanes y metal.',
    calHintDone: 'Listo — con eso basta.',
    calHintProgress: 'Sigue así… {pct}%',
    calibrated: 'Brújula calibrada.',

    trueNorthFailed:
      'No se pudo calcular el norte geográfico aquí. Se muestra el norte magnético.',
    locationFailed:
      'Ubicación no disponible. Permite el acceso a la ubicación para ver las coordenadas.',

    declination: '{v} de declinación',
    modalPlace: 'Estás en {place}.',
    modalPlaceDeclination: 'Estás en {place}. La declinación magnética aquí es de {decl}.',

    copy: 'Copiar',
    copied: 'Copiado',
    selected: 'Seleccionado',

    srHeading: '{deg} grados, {cardinal}',
  },

  sky: {
    locating: 'Ubicando…',
    locateFailed: 'No se pudo obtener tu ubicación. Permite el acceso o busca una ciudad.',
    recent: 'Recientes',
    searching: 'Buscando…',
    noResults: 'No se encontró ningún lugar.',
    searchFailed: 'La búsqueda no está disponible. Inténtalo de nuevo o pega unas coordenadas.',
    coordsOutOfRange: 'La latitud debe estar entre ±90 y la longitud entre ±180.',
    startPrompt: 'Busca una ciudad o usa tu ubicación actual.',
    approximate: 'Aproximada',
    todayLabel: 'Hoy',

    facingStarting: 'Iniciando la brújula…',
    facingLive: 'Gira hasta que el marcador llegue arriba.',
    facingBlocked:
      'El acceso al movimiento está bloqueado. Actívalo para este sitio y pulsa Orientación otra vez.',
    facingUnsupported: 'Este dispositivo no tiene sensor de brújula.',

    azimuthValue: '{deg}° desde el norte',
    /**
     * Short on purpose: this lands in a third-width stat cell alongside two
     * others, and "bajo el horizonte" overflows it. The surrounding label
     * already says Altura, so "abajo" is unambiguous.
     */
    altitudeBelow: '{v}° abajo',
    nextDaySuffix: ' +1',
  },

  sun: {
    none: 'No hay',
    notePolarDay: 'Sol de medianoche: ese día el sol no se pone.',
    notePolarNight: 'Noche polar: ese día el sol no sale.',

    pinnedAboveWithSunset: 'Sobre el horizonte — quedan {d} de luz en ese momento.',
    pinnedAbove: 'Sobre el horizonte a esa hora.',
    pinnedBelowWithSunrise: 'Bajo el horizonte — faltan {d} para el amanecer.',
    pinnedBelow: 'Bajo el horizonte a esa hora.',

    liveBelowWithSunrise: 'Bajo el horizonte. Amanece en {d}.',
    liveBelowSet: 'Bajo el horizonte: el sol ya se puso hoy.',
    liveAboveWithSunset: 'Se pone en {d}.',
    liveAboveNoSunset: 'El sol no vuelve a ponerse hoy.',

    twilightPolarDay:
      'El sol permanece sobre el horizonte todo el día, así que no hay crepúsculo que mostrar.',
    twilightPolarNight: 'El sol permanece bajo el horizonte todo el día.',
    twilightNightless:
      'Esta noche el sol no baja más de 6° bajo el horizonte: aquí hoy no llega a oscurecer del todo.',
  },

  moon: {
    upAllDay: 'Todo el día',
    neverUp: 'Nunca sale',
    /** Gender-free, because it fills rows for both la salida and el tránsito. */
    noneToday: 'Hoy no hay',

    /** The standard Spanish names for the eight phases. */
    phases: [
      'Luna nueva',
      'Luna creciente',
      'Cuarto creciente',
      'Gibosa creciente',
      'Luna llena',
      'Gibosa menguante',
      'Cuarto menguante',
      'Luna menguante',
    ],

    phaseLine: '{name} · {pct}% iluminada',
    distance: '{km} km',
    age: '{days} días',
    transit: '{time} · {alt}°',

    noteNeverUp: 'Aquí la luna permanece bajo el horizonte todo el día.',
    noteAlwaysUp: 'Aquí la luna permanece sobre el horizonte todo el día.',

    pinnedAboveWithSet: 'Sobre el horizonte — se pone {d} después.',
    pinnedAbove: 'Sobre el horizonte a esa hora.',
    pinnedBelowWithRise: 'Bajo el horizonte — sale {d} después.',
    pinnedBelow: 'Bajo el horizonte a esa hora.',

    liveBelowWithRise: 'Bajo el horizonte. Sale en {d}.',
    liveBelowSet: 'Bajo el horizonte: la luna ya se puso.',
    liveAboveWithSet: 'Se pone en {d}.',
    liveAbovePhase: '{name}, {pct}% iluminada.',
  },

  /** Norte, Sur, Este, Oeste — the same O-for-west that the dial uses. */
  hemisphere: {
    north: 'N',
    south: 'S',
    east: 'E',
    west: 'O',
  },
};
