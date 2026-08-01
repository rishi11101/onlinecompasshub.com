/**
 * Japanese runtime strings.
 *
 * Register is です・ます throughout — the neutral polite form any Japanese
 * tool uses with a visitor it has never met. Not 敬語, which would be stiff for
 * something this small, and not plain form, which would be curt.
 *
 * 「スマホ」for the device rather than 「スマートフォン」: it is what people
 * actually say and write, and it is four characters shorter in strings that
 * are measured against a pixel budget.
 *
 * Japanese buys a lot of meaning per character, so most of these come out
 * comfortably shorter than their English originals even though the glyphs are
 * full-width.
 */

export const messages = {
  compass: {
    /**
     * Must hold ONE line at 360px, against a measured 294px budget. Full-width
     * glyphs are about 1em each at 12.5px, so the character count that fits is
     * roughly half what a Latin locale gets — verified in the browser.
     */
    infoPreview: 'デモ表示：コンパスセンサーなし',
    infoBlocked:
      'モーションセンサーへのアクセスがブロックされています。ブラウザの設定でこのサイトに許可してから、「コンパスを有効にする」をタップしてください。',
    infoLive: '計測中',

    ctaEnable: 'コンパスを有効にする',
    ctaRecalibrate: '再キャリブレーション',
    ctaCalibrate: 'キャリブレーション',
    ctaChecking: '確認中…',
    locating: '位置を取得中…',

    /** 磁北 and 真北 are the standard Japanese pair, and pleasingly short. */
    refTrue: '真北',
    refMagnetic: '磁北',

    calHint: '磁石や金属から離してください。',
    calHintDone: '完了 — これで十分です。',
    calHintProgress: 'そのまま続けてください… {pct}%',
    calibrated: 'キャリブレーションが完了しました。',

    trueNorthFailed: 'ここでは真北を計算できませんでした。磁北を表示します。',
    locationFailed: '位置情報を取得できません。座標を表示するには位置情報を許可してください。',

    declination: '偏角 {v}',
    modalPlace: '現在地は{place}です。',
    modalPlaceDeclination: '現在地は{place}です。ここの磁気偏角は{decl}です。',

    copy: 'コピー',
    copied: 'コピーしました',
    selected: '選択しました',

    srHeading: '{deg}度、{cardinal}',
  },

  sky: {
    locating: '位置を取得中…',
    locateFailed: '位置情報を取得できませんでした。アクセスを許可するか、都市名で検索してください。',
    recent: '最近使った場所',
    searching: '検索中…',
    noResults: '該当する場所が見つかりません。',
    searchFailed: '検索を利用できません。もう一度試すか、座標を貼り付けてください。',
    coordsOutOfRange: '緯度は±90、経度は±180の範囲で入力してください。',
    startPrompt: '都市名で検索するか、現在地を使ってください。',
    approximate: 'おおよその位置',
    todayLabel: '今日',

    facingStarting: 'コンパスを起動中…',
    facingLive: 'マーカーが上に来るまで回ってください。',
    facingBlocked:
      'モーションセンサーがブロックされています。このサイトに許可してから、もう一度「向き」をタップしてください。',
    facingUnsupported: 'この端末にはコンパスセンサーがありません。',

    azimuthValue: '北から{deg}°',
    /** Short: this lands in a third-width stat cell alongside two others. */
    altitudeBelow: '地平線下{v}°',
    nextDaySuffix: ' +1',
  },

  sun: {
    none: 'なし',
    notePolarDay: '白夜 — その日は日が沈みません。',
    notePolarNight: '極夜 — その日は日が昇りません。',

    pinnedAboveWithSunset: '地平線の上 — その時点で日照はあと{d}です。',
    pinnedAbove: 'その時刻には地平線の上にあります。',
    pinnedBelowWithSunrise: '地平線の下 — 日の出まであと{d}です。',
    pinnedBelow: 'その時刻には地平線の下にあります。',

    liveBelowWithSunrise: '地平線の下です。日の出まであと{d}。',
    liveBelowSet: '地平線の下 — 今日の日の入りは終わりました。',
    liveAboveWithSunset: '日の入りまであと{d}。',
    liveAboveNoSunset: '今日はもう日が沈みません。',

    twilightPolarDay: '太陽が一日中地平線の上にあるため、薄明はありません。',
    twilightPolarNight: '太陽は一日中地平線の下にあります。',
    twilightNightless:
      '今夜は太陽が地平線下6°より深く沈まないため、ここでは完全に暗くなりません。',
  },

  moon: {
    upAllDay: '一日中',
    neverUp: '出ません',
    noneToday: '今日はなし',

    /**
     * The traditional Japanese lunar names, which map onto the eight Western
     * phases in order. 新月・上弦の月・満月・下弦の月 are the four everyone
     * knows; the day-count names between them are the established terms for
     * the crescent and gibbous stages.
     */
    phases: [
      '新月',
      '三日月',
      '上弦の月',
      '十三夜月',
      '満月',
      '十八夜月',
      '下弦の月',
      '二十六夜月',
    ],

    phaseLine: '{name}・輝面比{pct}%',
    distance: '{km} km',
    age: '月齢{days}',
    transit: '{time}・{alt}°',

    noteNeverUp: 'ここでは月は一日中地平線の下にあります。',
    noteAlwaysUp: 'ここでは月は一日中地平線の上にあります。',

    pinnedAboveWithSet: '地平線の上 — {d}後に沈みます。',
    pinnedAbove: 'その時刻には地平線の上にあります。',
    pinnedBelowWithRise: '地平線の下 — {d}後に昇ります。',
    pinnedBelow: 'その時刻には地平線の下にあります。',

    liveBelowWithRise: '地平線の下です。月の出まであと{d}。',
    liveBelowSet: '地平線の下 — 月は沈みました。',
    liveAboveWithSet: '月の入りまであと{d}。',
    liveAbovePhase: '{name}、輝面比{pct}%。',
  },

  /** 北 南 東 西 — the same ideographs the dial uses. */
  hemisphere: {
    north: '北',
    south: '南',
    east: '東',
    west: '西',
  },
};
