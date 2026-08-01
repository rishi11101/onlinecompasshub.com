/**
 * Portuguese runtime strings, written in Brazilian Portuguese.
 *
 * That is a deliberate lean rather than a neutral compromise: Brazil is
 * roughly twenty times Portugal's population, so "celular" and "contato" and
 * "astronômico" serve most readers better than forms chosen to offend nobody.
 * Portuguese readers understand all of it; the reverse would not have been as
 * comfortable for the larger audience.
 *
 * The register is "você" throughout — the informal address that any plainly
 * written Brazilian tool uses.
 */

export const messages = {
  compass: {
    /**
     * Must hold ONE line at 360px, against a measured 294px budget — see the
     * note on the Spanish equivalent.
     *
     * A colon rather than the em dash the other locales use, and that is the
     * only reason it fits: with spaces around it the dash costs 17px, which
     * put this string at 298px and wrapped it. The colon version measures
     * 281px. Re-measure before changing so much as the punctuation.
     */
    infoPreview: 'Demonstração: sem sensor de bússola.',
    infoBlocked:
      'O acesso ao movimento está bloqueado. Libere-o para este site nas configurações do navegador e toque em Ativar bússola.',
    infoLive: 'Ativa',

    ctaEnable: 'Ativar bússola',
    ctaRecalibrate: 'Recalibrar',
    ctaCalibrate: 'Calibrar',
    ctaChecking: 'Verificando…',
    locating: 'Localizando…',

    refTrue: 'NORTE GEOGRÁFICO',
    refMagnetic: 'NORTE MAGNÉTICO',

    calHint: 'Mantenha longe de ímãs e metal.',
    calHintDone: 'Pronto — já basta.',
    calHintProgress: 'Continue… {pct}%',
    calibrated: 'Bússola calibrada.',

    trueNorthFailed:
      'Não foi possível calcular o norte geográfico aqui. Mostrando o norte magnético.',
    locationFailed:
      'Localização indisponível. Permita o acesso à localização para ver as coordenadas.',

    declination: '{v} de declinação',
    modalPlace: 'Você está em {place}.',
    modalPlaceDeclination: 'Você está em {place}. A declinação magnética aqui é de {decl}.',

    copy: 'Copiar',
    copied: 'Copiado',
    selected: 'Selecionado',

    srHeading: '{deg} graus, {cardinal}',
  },

  sky: {
    locating: 'Localizando…',
    locateFailed: 'Não foi possível obter sua localização. Permita o acesso ou busque uma cidade.',
    recent: 'Recentes',
    searching: 'Buscando…',
    noResults: 'Nenhum lugar encontrado.',
    searchFailed: 'A busca está indisponível. Tente de novo ou cole coordenadas.',
    coordsOutOfRange: 'A latitude deve estar entre ±90 e a longitude entre ±180.',
    startPrompt: 'Busque uma cidade ou use sua localização atual.',
    approximate: 'Aproximada',
    todayLabel: 'Hoje',

    facingStarting: 'Iniciando a bússola…',
    facingLive: 'Gire até o marcador chegar ao topo.',
    facingBlocked:
      'O acesso ao movimento está bloqueado. Libere-o para este site e toque em Orientação de novo.',
    facingUnsupported: 'Este aparelho não tem sensor de bússola.',

    azimuthValue: '{deg}° a partir do norte',
    /** Short: this lands in a third-width stat cell alongside two others. */
    altitudeBelow: '{v}° abaixo',
    nextDaySuffix: ' +1',
  },

  sun: {
    none: 'Não há',
    notePolarDay: 'Sol da meia-noite: nesse dia o sol não se põe.',
    notePolarNight: 'Noite polar: nesse dia o sol não nasce.',

    pinnedAboveWithSunset: 'Acima do horizonte — restam {d} de luz nesse momento.',
    pinnedAbove: 'Acima do horizonte nesse horário.',
    pinnedBelowWithSunrise: 'Abaixo do horizonte — faltam {d} para o nascer do sol.',
    pinnedBelow: 'Abaixo do horizonte nesse horário.',

    liveBelowWithSunrise: 'Abaixo do horizonte. O sol nasce em {d}.',
    liveBelowSet: 'Abaixo do horizonte: o sol já se pôs hoje.',
    liveAboveWithSunset: 'O sol se põe em {d}.',
    liveAboveNoSunset: 'O sol não volta a se pôr hoje.',

    twilightPolarDay:
      'O sol fica acima do horizonte o dia inteiro, então não há crepúsculo a informar.',
    twilightPolarNight: 'O sol fica abaixo do horizonte o dia inteiro.',
    twilightNightless:
      'Esta noite o sol não desce mais que 6° abaixo do horizonte: aqui hoje não escurece por completo.',
  },

  moon: {
    upAllDay: 'O dia todo',
    neverUp: 'Nunca aparece',
    /** Gender-free, because it fills rows for both o nascer and o trânsito. */
    noneToday: 'Hoje não há',

    /** The standard Portuguese names for the eight phases. */
    phases: [
      'Lua nova',
      'Lua crescente',
      'Quarto crescente',
      'Gibosa crescente',
      'Lua cheia',
      'Gibosa minguante',
      'Quarto minguante',
      'Lua minguante',
    ],

    phaseLine: '{name} · {pct}% iluminada',
    distance: '{km} km',
    age: '{days} dias',
    transit: '{time} · {alt}°',

    noteNeverUp: 'Aqui a lua fica abaixo do horizonte o dia inteiro.',
    noteAlwaysUp: 'Aqui a lua fica acima do horizonte o dia inteiro.',

    pinnedAboveWithSet: 'Acima do horizonte — se põe {d} depois.',
    pinnedAbove: 'Acima do horizonte nesse horário.',
    pinnedBelowWithRise: 'Abaixo do horizonte — nasce {d} depois.',
    pinnedBelow: 'Abaixo do horizonte nesse horário.',

    liveBelowWithRise: 'Abaixo do horizonte. Nasce em {d}.',
    liveBelowSet: 'Abaixo do horizonte: a lua já se pôs.',
    liveAboveWithSet: 'A lua se põe em {d}.',
    liveAbovePhase: '{name}, {pct}% iluminada.',
  },

  /** Norte, Sul, Leste, Oeste — the L-for-east the dial uses. */
  hemisphere: {
    north: 'N',
    south: 'S',
    east: 'L',
    west: 'O',
  },
};
