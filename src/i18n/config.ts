/**
 * The locale registry. One file decides which languages exist.
 *
 * `LOCALES` is the gate. A language is not "live" until its code is in that
 * array, and adding it there is the LAST step of its phase — because the
 * moment it lands, TypeScript starts demanding a dictionary, a cardinal set
 * and a slug map for it, hreflang starts advertising it, and the switcher
 * starts linking to it. Half-translating a locale is therefore not something
 * you can do by accident: either it is in the array and complete, or it is
 * not in the array and invisible.
 *
 * Rollout order (one per phase): es, pt, de, id, ja, fr, vi, tr, hi.
 */

export const LOCALES = ['en', 'es', 'pt', 'de', 'id', 'ja', 'fr', 'vi', 'tr', 'hi'] as const;

export type Locale = (typeof LOCALES)[number];

/**
 * English lives at the root — `/`, `/sun-position/` — and always will.
 *
 * Everything else is prefixed. This is deliberate and not reversible without
 * cost: the English URLs are the ones with history, links and rankings, so
 * they do not move to `/en/` for the sake of symmetry.
 */
export const DEFAULT_LOCALE = 'en' satisfies Locale;

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/**
 * Locales other than English — the ones that get a URL prefix.
 *
 * Annotated rather than inferred: with one locale shipped, TypeScript infers a
 * type predicate from the comparison and collapses this to `never[]`, which
 * then poisons every route that maps over it.
 */
export const PREFIXED_LOCALES: Locale[] = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

/** More than one language shipped? Controls whether the switcher renders. */
export const IS_MULTILINGUAL = LOCALES.length > 1;

export interface LocaleMeta {
  /** Native name, as shown in the switcher. Never the English name. */
  label: string;
  /** `<html lang>`, and the value passed to every Intl formatter. */
  htmlLang: string;
  /**
   * `hreflang`, which is not always `htmlLang`.
   *
   * Portuguese is written Brazilian here, but claims plain `pt`: one variant
   * matching every Portuguese speaker beats a `pt-BR` that leaves Portugal
   * unmatched, and Brazil carries the volume either way.
   */
  hreflang: string;
  /**
   * `og:locale`. The spec asks for the underscored `language_TERRITORY` form,
   * and the new locales use it. English stays the bare `en` it has always
   * emitted: Phase 0's contract is that the English pages come out unchanged,
   * and no consumer of this tag treats the two differently.
   */
  ogLocale: string;
  dir: 'ltr' | 'rtl';
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    label: 'English',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en',
    dir: 'ltr',
  },
  es: {
    label: 'Español',
    htmlLang: 'es',
    /**
     * Plain `es`, not `es-ES` or `es-419`. The copy is written in neutral
     * Spanish — "teléfono" rather than móvil or celular — precisely so one
     * page can serve Spain and Latin America, and a regional tag would leave
     * whichever region it did not name unmatched.
     */
    hreflang: 'es',
    ogLocale: 'es_ES',
    dir: 'ltr',
  },
  pt: {
    label: 'Português',
    htmlLang: 'pt',
    /**
     * Plain `pt`, though the copy is Brazilian. One variant matching every
     * Portuguese speaker beats a `pt-BR` that leaves Portugal unmatched, and
     * Brazil carries the volume either way — the same call documented on
     * `LocaleMeta.hreflang`.
     */
    hreflang: 'pt',
    ogLocale: 'pt_BR',
    dir: 'ltr',
  },
  de: {
    label: 'Deutsch',
    htmlLang: 'de',
    /** One German for Germany, Austria and Switzerland. */
    hreflang: 'de',
    ogLocale: 'de_DE',
    dir: 'ltr',
  },
  id: {
    label: 'Bahasa Indonesia',
    htmlLang: 'id',
    hreflang: 'id',
    ogLocale: 'id_ID',
    dir: 'ltr',
  },
  ja: {
    label: '日本語',
    htmlLang: 'ja',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    dir: 'ltr',
  },
  fr: {
    label: 'Français',
    htmlLang: 'fr',
    /** One French for France, Belgium, Switzerland, Québec and West Africa. */
    hreflang: 'fr',
    ogLocale: 'fr_FR',
    dir: 'ltr',
  },
  vi: {
    label: 'Tiếng Việt',
    htmlLang: 'vi',
    hreflang: 'vi',
    ogLocale: 'vi_VN',
    dir: 'ltr',
  },
  /**
   * `htmlLang` here does double duty: it is also what `toLocaleUpperCase` is
   * given in the sun and moon pages, and Turkish is the language that makes
   * that matter — its dotted and dotless i are separate letters.
   */
  tr: {
    label: 'Türkçe',
    htmlLang: 'tr',
    hreflang: 'tr',
    ogLocale: 'tr_TR',
    dir: 'ltr',
  },
  hi: {
    label: 'हिन्दी',
    htmlLang: 'hi',
    hreflang: 'hi',
    ogLocale: 'hi_IN',
    dir: 'ltr',
  },
};

/* ------------------------------------------------------------------ pages */

/**
 * Every translatable page. The error pages are absent on purpose: Cloudflare's
 * `not_found_handling: "404-page"` serves ONE `/404.html` for every unmatched
 * path on the site, so a `/es/404.html` would be built and never served.
 */
export const PAGES = ['home', 'sun', 'moon', 'about', 'contact', 'privacy', 'terms'] as const;

export type PageId = (typeof PAGES)[number];

/**
 * Slugs, per locale.
 *
 * Translated rather than shared, because the slug is read by both the searcher
 * and the crawler: `/es/posicion-del-sol/` carries the keyword that
 * `/es/sun-position/` throws away. `home` is the empty slug — the locale root.
 */
export const SLUGS: Record<Locale, Record<PageId, string>> = {
  en: {
    home: '',
    sun: 'sun-position',
    moon: 'moon-position',
    about: 'about',
    contact: 'contact',
    privacy: 'privacy',
    terms: 'terms',
  },
  /* Accents dropped and spaces hyphenated: a slug has to survive being copied,
     pasted and typed by hand, and `posición` in a URL becomes `posici%C3%B3n`. */
  es: {
    home: '',
    sun: 'posicion-del-sol',
    moon: 'posicion-de-la-luna',
    about: 'acerca-de',
    contact: 'contacto',
    privacy: 'privacidad',
    terms: 'terminos',
  },
  /* "contato", not "contacto" — the copy is Brazilian and so is the slug. */
  pt: {
    home: '',
    sun: 'posicao-do-sol',
    moon: 'posicao-da-lua',
    about: 'sobre',
    contact: 'contato',
    privacy: 'privacidade',
    terms: 'termos',
  },
  /* Umlauts transliterated: "ueber", not "über". A slug has to survive being
     typed by hand and copied out of a URL bar, and ü percent-encodes to %C3%BC. */
  de: {
    home: '',
    sun: 'sonnenstand',
    moon: 'mondstand',
    about: 'ueber',
    contact: 'kontakt',
    privacy: 'datenschutz',
    terms: 'nutzungsbedingungen',
  },
  id: {
    home: '',
    sun: 'posisi-matahari',
    moon: 'posisi-bulan',
    about: 'tentang',
    contact: 'kontak',
    privacy: 'privasi',
    terms: 'ketentuan',
  },
  /**
   * Romaji, not kana or kanji.
   *
   * Japanese characters in a path are legal but percent-encode to unreadable
   * runs — 太陽 becomes %E5%A4%AA%E9%99%BD — which breaks the one thing a slug
   * has to survive, being copied and pasted and read aloud. Romaji also buys
   * nothing in search here (nobody queries "taiyo-no-ichi" in Latin script),
   * so this is chosen purely for legibility.
   */
  ja: {
    home: '',
    sun: 'taiyo-no-ichi',
    moon: 'tsuki-no-ichi',
    about: 'gaiyo',
    contact: 'otoiawase',
    privacy: 'privacy',
    terms: 'riyokiyaku',
  },
  /* Accents stripped, as in Spanish: "confidentialite", not "confidentialité". */
  fr: {
    home: '',
    sun: 'position-du-soleil',
    moon: 'position-de-la-lune',
    about: 'a-propos',
    contact: 'contact',
    privacy: 'confidentialite',
    terms: 'conditions',
  },
  /* Tone marks and đ stripped: "vi-tri-mat-troi", not "vị-trí-mặt-trời". */
  vi: {
    home: '',
    sun: 'vi-tri-mat-troi',
    moon: 'vi-tri-mat-trang',
    about: 'gioi-thieu',
    contact: 'lien-he',
    privacy: 'quyen-rieng-tu',
    terms: 'dieu-khoan',
  },
  /* ş→s, ı→i, ü→u, ğ→g: "gunes-konumu", not "güneş-konumu". */
  tr: {
    home: '',
    sun: 'gunes-konumu',
    moon: 'ay-konumu',
    about: 'hakkinda',
    contact: 'iletisim',
    privacy: 'gizlilik',
    terms: 'kullanim-kosullari',
  },
  /* Transliterated, for the reason given on the Japanese slugs: Devanagari
     percent-encodes to unreadable runs, and सूर्य would become %E0%A4%B8… */
  hi: {
    home: '',
    sun: 'surya-ki-sthiti',
    moon: 'chandrama-ki-sthiti',
    about: 'parichay',
    contact: 'sampark',
    privacy: 'gopniyata',
    terms: 'niyam',
  },
};

/**
 * Path for a page in a locale, with the trailing slash the rest of the site
 * uses. English keeps the bare root; everything else is prefixed.
 */
export function localePath(locale: Locale, page: PageId): string {
  const slug = SLUGS[locale][page];
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  if (!slug) return prefix ? `${prefix}/` : '/';
  return `${prefix}/${slug}/`;
}

export interface Alternate {
  locale: Locale;
  hreflang: string;
  path: string;
}

/**
 * Every language this page exists in, for `<link rel="alternate">`.
 *
 * Returns a single self-referential entry while only English ships, which is
 * why Phase 0 adds no markup to the built English pages — the Layout skips the
 * block entirely below two locales. Each new locale lights it up for free.
 */
export const alternatesFor = (page: PageId): Alternate[] =>
  LOCALES.map((locale) => ({
    locale,
    hreflang: LOCALE_META[locale].hreflang,
    path: localePath(locale, page),
  }));
