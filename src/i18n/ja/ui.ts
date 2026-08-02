/**
 * Japanese interface copy.
 *
 * Vocabulary decisions:
 *
 * - **高度** for the angle above the horizon. This is the standard Japanese
 *   astronomical term and, unlike the Romance and Germanic locales, it carries
 *   no confusion with elevation above sea level (that is 標高).
 * - **南中** for solar noon — the moment of meridian transit. A precise, ordinary
 *   Japanese word with no English equivalent that short.
 * - **月齢** for moon age, which is a heavily searched term in its own right.
 * - **ゴールデンアワー** left in katakana. Japanese photographers use the
 *   borrowed term; a native coinage would be invisible to search.
 */

import type { LinkedLine } from '../en/ui.ts';

export const ui = {
  common: {
    brand: 'Compass Hub',
    skipToContent: 'メインコンテンツへスキップ',
    toolsNavLabel: 'ツール',
    nav: {
      compass: 'コンパス',
      sun: '太陽',
      moon: '月',
    },
    footer: {
      tagline:
        'コンパスと、太陽と月の位置を計算する2つのページ。アプリ不要、登録不要。',
      toolsHeading: 'ツール',
      companyHeading: '情報',
      links: {
        compass: 'コンパス',
        sun: '太陽の位置',
        moon: '月の位置',
        about: 'このサイトについて',
        contact: 'お問い合わせ',
        privacy: 'プライバシーポリシー',
        terms: '利用規約',
      },
      copyright: '© {year} Compass Hub. 無料・登録不要。',
    },
    faqTitle: 'よくある質問',
    languageLabel: '言語',
    lastUpdated: '最終更新：{date}',
  },

  compass: {
    h1: 'オンラインコンパス',
    /** Measured: holds two lines at 360px. */
    subtitle: 'スマホを向けるだけで方角がわかります。データが端末から出ることはありません。',
    cardTitle: 'リアルタイムコンパス',
    dialTitle: '現在の方角を示すコンパスの文字盤',
    /**
     * Shown under the card, always. Replaced a figure-8 overlay whose progress
     * ring pretended to measure a calibration no browser reports.
     *
     * Must hold TWO lines at 360px — the dial's height budget in
     * CompassCard.astro reserves exactly that. A longer line pushes the
     * instrument below the fold, so shorten the wording rather than the budget.
     */
    tip: '表示がずれていますか？スマホを8の字に動かしてください。',
    tipLabel: 'ヒント：',
    modeLabel: '北の基準',
    modeMagnetic: '磁北',
    modeTrue: '真北',
    modalTitle: 'この端末にコンパスセンサーはありません',
    modalBody:
      '地磁気センサーはスマホのハードウェアです。パソコンやノートPCには搭載されていないため、上の文字盤はデモです。QRコードを読み取ると、スマホで実際のコンパスを開けます。',
    modalSunTitle: '代わりに太陽の位置を試す',
    modalSunNote: '太陽の方角と日の出時刻はこの端末でも使えます。',
    modalClose: 'わかりました',
    faqClose:
      '無料・登録不要。Android、iPhone、iPadの最新ブラウザで動作します。',
  },

  sky: {
    locationPlaceholder: '場所を選択',
    change: '変更',
    zoneWarning:
      '以下の時刻は、この場所ではなくお使いの端末のタイムゾーンで表示されています。現地時刻で見るには都市名で検索してください。',
    searchPlaceholder: '都市名で検索、または 35.68, 139.65 を貼り付け',
    searchLabel: '都市名で検索、または座標を入力',
    locate: '現在地を使う',
    prevDay: '前日',
    nextDay: '翌日',
    dateLabel: '日付',
    today: '今日',
    now: '現在',
    facingGroupLabel: '文字盤の向き',
    facingNorthUp: '北を上に',
    facingDevice: '向き',
    azimuthLabel: '方位角',
  },

  sun: {
    h1: '太陽の位置',
    subtitle: 'どちらを向けばよいか、太陽の高さ、そして今日の日の出と日の入り。',
    cardTitle: '太陽の方角',
    dialTitle: '太陽の方角を示すコンパス',
    directionOverline: '太陽の方角',
    timeSliderLabel: '太陽の位置を見る時刻',
    statsLabel: '今日の太陽の時刻',
    moreLabel: 'その他の太陽の時刻',
    disclaimer:
      '時刻はお使いの標高での平坦な地平線を前提としています。山や建物があると、実際に見える時刻は数分ずれます。',
    stats: {
      altitude: '高度',
      sunrise: '日の出',
      sunset: '日の入り',
      noon: '南中',
      peak: '南中高度',
      daylength: '昼の長さ',
      'astro-dawn': '天文薄明の始まり',
      'nautical-dawn': '航海薄明の始まり',
      dawn: '常用薄明の始まり',
      'golden-end': '朝のゴールデンアワー終了',
      'golden-start': '夕方のゴールデンアワー開始',
      dusk: '常用薄明の終わり',
      'nautical-dusk': '航海薄明の終わり',
      'astro-dusk': '天文薄明の終わり',
    },
    faqClose: {
      before: '無料・登録不要、どのブラウザでも動作します。太陽ではなく方角そのものが必要なら、',
      link: 'オンラインコンパス',
      after: 'がスマホの地磁気センサーを直接読み取ります。',
    } satisfies LinkedLine,
  },

  moon: {
    h1: '月の位置',
    subtitle: 'どちらを向けばよいか、今夜の月相、そして月の出と月の入り。',
    cardTitle: '月の方角',
    dialTitle: '月の方角を示すコンパス',
    directionOverline: '月の方角',
    timeSliderLabel: '月の位置を見る時刻',
    statsLabel: '今夜の月の時刻',
    moreLabel: 'その他の月のデータ',
    disclaimer:
      '地表の観測地点に合わせて補正しています。この補正は地平線近くで月の位置を最大1度動かします。月の出と月の入りはお使いの標高での平坦な地平線を前提としています。',
    stats: {
      altitude: '高度',
      moonrise: '月の出',
      moonset: '月の入り',
      transit: '南中',
      distance: '距離',
      age: '月齢',
      'next-full': '次の満月',
      'next-new': '次の新月',
    },
    faqClose: {
      before: '無料・登録不要、どのブラウザでも動作します。昼間の方角なら、',
      link: '太陽の位置',
      after: 'が同じことを太陽で行います。',
    } satisfies LinkedLine,
  },

  text: {
    about: {
      heading: 'このサイトについて',
      intro:
        'Compass Hubは3つの小さなツールです。コンパスと、太陽と月の位置を計算する2つのページ。無料のツールの多くが黙って間違っているので作りました。',
      updated: null as string | null,
    },
    contact: {
      heading: 'お問い合わせ',
      intro: 'アドレスは1つ、返信するのは私です。フォームもチケット番号もありません。',
      updated: null as string | null,
    },
    privacy: {
      heading: 'プライバシー',
      intro:
        '安心を並べたページではなく、具体的に書きます。ブラウザから何が出ていき、どこへ行き、何が残るのか。',
      updated: '2026年7月31日' as string | null,
    },
    terms: {
      heading: '利用規約',
      intro:
        '短く言えば、ツールは無料で、現状のまま提供され、重要なことを託すべきものではありません。',
      updated: '2026年7月31日' as string | null,
    },
  },
};
