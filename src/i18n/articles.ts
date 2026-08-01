/**
 * Which article fragment belongs to which language.
 *
 * The long-form prose cannot live in the dictionaries — it carries headings,
 * lists and internal links, and each language needs to be free to restructure
 * it rather than fill in a fixed set of paragraphs. So it ships as `.astro`
 * fragments instead, and this file is what stops one going missing: every map
 * is a `Record<Locale, …>`, so adding a code to `LOCALES` fails the build
 * until its seven articles exist.
 *
 * Component types are inferred from the English fragment rather than written
 * out, which keeps the props checked without naming an Astro internal.
 *
 * ONE RULE FOR FRAGMENTS: no `<style>` blocks. Because every fragment is
 * imported here statically — which is what makes a missing translation a build
 * error — Astro treats them all as part of the graph of any page that touches
 * this module, and emits all of their scoped CSS on all of those pages. A
 * single rule in the contact article was shipping on six unrelated pages
 * before it moved to `global.css`, and would have shipped ten times over once
 * the languages landed. Fragments are prose; style them from `global.css`.
 */

import type { Locale } from './config.ts';

import EnAbout from './en/articles/About.astro';
import EnCompass from './en/articles/Compass.astro';
import EnContact from './en/articles/Contact.astro';
import EnMoon from './en/articles/Moon.astro';
import EnPrivacy from './en/articles/Privacy.astro';
import EnSun from './en/articles/Sun.astro';
import EnTerms from './en/articles/Terms.astro';

import EsAbout from './es/articles/About.astro';
import EsCompass from './es/articles/Compass.astro';
import EsContact from './es/articles/Contact.astro';
import EsMoon from './es/articles/Moon.astro';
import EsPrivacy from './es/articles/Privacy.astro';
import EsSun from './es/articles/Sun.astro';
import EsTerms from './es/articles/Terms.astro';

import PtAbout from './pt/articles/About.astro';
import PtCompass from './pt/articles/Compass.astro';
import PtContact from './pt/articles/Contact.astro';
import PtMoon from './pt/articles/Moon.astro';
import PtPrivacy from './pt/articles/Privacy.astro';
import PtSun from './pt/articles/Sun.astro';
import PtTerms from './pt/articles/Terms.astro';

import DeAbout from './de/articles/About.astro';
import DeCompass from './de/articles/Compass.astro';
import DeContact from './de/articles/Contact.astro';
import DeMoon from './de/articles/Moon.astro';
import DePrivacy from './de/articles/Privacy.astro';
import DeSun from './de/articles/Sun.astro';
import DeTerms from './de/articles/Terms.astro';

import IdAbout from './id/articles/About.astro';
import IdCompass from './id/articles/Compass.astro';
import IdContact from './id/articles/Contact.astro';
import IdMoon from './id/articles/Moon.astro';
import IdPrivacy from './id/articles/Privacy.astro';
import IdSun from './id/articles/Sun.astro';
import IdTerms from './id/articles/Terms.astro';

import JaAbout from './ja/articles/About.astro';
import JaCompass from './ja/articles/Compass.astro';
import JaContact from './ja/articles/Contact.astro';
import JaMoon from './ja/articles/Moon.astro';
import JaPrivacy from './ja/articles/Privacy.astro';
import JaSun from './ja/articles/Sun.astro';
import JaTerms from './ja/articles/Terms.astro';

import FrAbout from './fr/articles/About.astro';
import FrCompass from './fr/articles/Compass.astro';
import FrContact from './fr/articles/Contact.astro';
import FrMoon from './fr/articles/Moon.astro';
import FrPrivacy from './fr/articles/Privacy.astro';
import FrSun from './fr/articles/Sun.astro';
import FrTerms from './fr/articles/Terms.astro';

import ViAbout from './vi/articles/About.astro';
import ViCompass from './vi/articles/Compass.astro';
import ViContact from './vi/articles/Contact.astro';
import ViMoon from './vi/articles/Moon.astro';
import ViPrivacy from './vi/articles/Privacy.astro';
import ViSun from './vi/articles/Sun.astro';
import ViTerms from './vi/articles/Terms.astro';

import TrAbout from './tr/articles/About.astro';
import TrCompass from './tr/articles/Compass.astro';
import TrContact from './tr/articles/Contact.astro';
import TrMoon from './tr/articles/Moon.astro';
import TrPrivacy from './tr/articles/Privacy.astro';
import TrSun from './tr/articles/Sun.astro';
import TrTerms from './tr/articles/Terms.astro';

import HiAbout from './hi/articles/About.astro';
import HiCompass from './hi/articles/Compass.astro';
import HiContact from './hi/articles/Contact.astro';
import HiMoon from './hi/articles/Moon.astro';
import HiPrivacy from './hi/articles/Privacy.astro';
import HiSun from './hi/articles/Sun.astro';
import HiTerms from './hi/articles/Terms.astro';

/** Fragments that link onward, and so need to know which locale they are in. */
export const compassArticles: Record<Locale, typeof EnCompass> = {
  hi: HiCompass,
  tr: TrCompass,
  vi: ViCompass,
  fr: FrCompass,
  ja: JaCompass,
  id: IdCompass,
  de: DeCompass,
  en: EnCompass,
  es: EsCompass,
  pt: PtCompass,
};
export const aboutArticles: Record<Locale, typeof EnAbout> = {
  hi: HiAbout,
  tr: TrAbout,
  vi: ViAbout,
  fr: FrAbout,
  ja: JaAbout,
  id: IdAbout,
  de: DeAbout,
  en: EnAbout,
  es: EsAbout,
  pt: PtAbout,
};
export const contactArticles: Record<Locale, typeof EnContact> = {
  hi: HiContact,
  tr: TrContact,
  vi: ViContact,
  fr: FrContact,
  ja: JaContact,
  id: IdContact,
  de: DeContact,
  en: EnContact,
  es: EsContact,
  pt: PtContact,
};
export const privacyArticles: Record<Locale, typeof EnPrivacy> = {
  hi: HiPrivacy,
  tr: TrPrivacy,
  vi: ViPrivacy,
  fr: FrPrivacy,
  ja: JaPrivacy,
  id: IdPrivacy,
  de: DePrivacy,
  en: EnPrivacy,
  es: EsPrivacy,
  pt: PtPrivacy,
};
export const termsArticles: Record<Locale, typeof EnTerms> = {
  hi: HiTerms,
  tr: TrTerms,
  vi: ViTerms,
  fr: FrTerms,
  ja: JaTerms,
  id: IdTerms,
  de: DeTerms,
  en: EnTerms,
  es: EsTerms,
  pt: PtTerms,
};

/** Fragments with no internal links, so no `lang` prop. */
export const sunArticles: Record<Locale, typeof EnSun> = { en: EnSun, es: EsSun, pt: PtSun, de: DeSun, id: IdSun, ja: JaSun, fr: FrSun, vi: ViSun, tr: TrSun, hi: HiSun };
export const moonArticles: Record<Locale, typeof EnMoon> = { en: EnMoon, es: EsMoon, pt: PtMoon, de: DeMoon, id: IdMoon, ja: JaMoon, fr: FrMoon, vi: ViMoon, tr: TrMoon, hi: HiMoon };
