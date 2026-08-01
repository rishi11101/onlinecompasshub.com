/**
 * Japanese search and share metadata.
 *
 * Head terms targeted:
 *   オンラインコンパス · 方位磁石 · コンパス アプリ · 方角
 *   太陽の位置 · 南中高度 · 日の出 日の入り · ゴールデンアワー
 *   月の位置 · 月齢 · 月の出 · 満月
 *
 * 「方位磁石」matters as much as 「コンパス」here: it is what a physical
 * compass is called, and a large share of the intent behind these queries is
 * someone looking for the instrument rather than the drawing tool that
 * 「コンパス」also names. Both appear in the description.
 *
 * 「南中高度」and 「月齢」are worth their own mention — both are ordinary
 * Japanese words that people search directly, and both are values this site
 * actually shows.
 */

import type { AppMeta, PageMeta } from '../en/meta.ts';

export const meta = {
  home: {
    title: 'オンラインコンパス — ブラウザで方角をリアルタイム表示',
    description:
      '方角を度数で表示する無料のオンラインコンパス。磁北と真北を切り替えられ、ブラウザだけで動く方位磁石です。アプリのインストールも登録も不要。',
    ogTitle: 'オンラインコンパス',
    appName: 'オンラインコンパス',
    browserRequirements:
      'JavaScriptが必要です。リアルタイム計測には地磁気センサーを搭載した端末が必要です。',
    featureList: [
      '磁北基準の方角を度数と16方位で表示',
      'World Magnetic Modelの偏角による真北表示',
      'スマホを寝かせても立てても傾きを補正して計測',
      '8の字キャリブレーションの進捗を画面に表示',
      '読み込み後はオフラインで動作し、方角は端末内で計算',
    ],
  } satisfies AppMeta,

  sun: {
    title: '太陽の位置 — 今どこにある？方角・高度・南中高度がわかる',
    description:
      '任意の場所と日付から太陽の方角と高度を計算します。方位角と高度に加えて、日の出、日の入り、南中高度、ゴールデンアワー、薄明の時刻も表示。',
    ogTitle: '太陽の位置',
    appName: '太陽の位置',
    browserRequirements: 'JavaScriptが必要です。',
    featureList: [
      '任意の場所の太陽の方位角と高度',
      '現在だけでなく任意の日付と時刻の太陽の位置',
      '日の出、日の入り、南中時刻、昼の長さ',
      'ゴールデンアワーと常用・航海・天文の各薄明',
      '標高を補正し、その土地のタイムゾーンで表示',
    ],
  } satisfies AppMeta,

  moon: {
    title: '月の位置 — 今どこにある？方角・月齢・月の出がわかる',
    description:
      '任意の場所と日付から月の方角と高度を計算します。方位角、今夜の月相と輝面比、月の出、月の入り、南中時刻、そして月齢まで表示。',
    ogTitle: '月の位置',
    appName: '月の位置',
    browserRequirements: 'JavaScriptが必要です。',
    featureList: [
      '任意の場所の月の方位角と高度',
      '現在だけでなく任意の日付と時刻の月の位置',
      '月相の名称、輝面比、月齢',
      '月の出、月の入り、子午線通過（南中）',
      '次の満月と新月を分単位で表示',
      '地表の観測地点に合わせた地心視差の補正',
    ],
  } satisfies AppMeta,

  about: {
    title: 'このサイトについて — Compass Hub',
    description:
      'Compass Hubを作った理由。無料のブラウザコンパスの多くは、具体的で検証可能なかたちで間違っています。この3つのツールが何を違えているか。',
    ogTitle: 'このサイトについて',
  } satisfies PageMeta,

  contact: {
    title: 'お問い合わせ — Compass Hub',
    description:
      'Compass Hubへのご連絡：不具合の報告、おかしな表示、ご提案。メールアドレスは1つ、読むのは1人です。',
    ogTitle: 'お問い合わせ',
  } satisfies PageMeta,

  privacy: {
    title: 'プライバシー — Compass Hub',
    description:
      'Compass Hubが何を送信し、何が端末に残り、何が保存されるのか。どの通信がブラウザから出てどこへ向かうのかを具体的に説明します。',
    ogTitle: 'プライバシー',
  } satisfies PageMeta,

  terms: {
    title: '利用規約 — Compass Hub',
    description:
      'Compass Hubの利用規約：無料、現状のまま提供、そして間違いが危険を招く場面で本物の道具の代わりにはなりません。',
    ogTitle: '利用規約',
  } satisfies PageMeta,

  publisher: 'Compass Hub',
  operatingSystem: 'Android, iOS, iPadOS, Windows, macOS',
};
