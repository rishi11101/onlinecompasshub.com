/**
 * German search and share metadata.
 *
 * Head terms targeted:
 *   online kompass · kompass app · digitaler kompass · kompass ohne app
 *   sonnenstand · sonnenstand berechnen · azimut sonne · goldene stunde
 *   mondstand · mondphase · mondaufgang
 *
 * "Sonnenstand" is the one to get right — it is the German term for solar
 * position and carries far more volume than any phrase built around
 * "Position der Sonne", which is what a literal translation would have
 * produced. Same for "Mondstand" beside "Mondphase".
 */

import type { AppMeta, PageMeta } from '../en/meta.ts';

export const meta = {
  home: {
    title: 'Online-Kompass — Deine Richtung live im Browser',
    description:
      'Ein kostenloser Online-Kompass, der deine Richtung in Grad anzeigt, zwischen magnetisch und geografisch Nord wechselt und im Browser läuft. Keine App, keine Anmeldung.',
    ogTitle: 'Online-Kompass',
    appName: 'Online-Kompass',
    browserRequirements:
      'Benötigt JavaScript. Live-Messungen brauchen ein Gerät mit Magnetometer.',
    featureList: [
      'Magnetische Richtung in Grad und in den 16 Strichen der Kompassrose',
      'Geografisch Nord mit der Deklination aus dem World Magnetic Model',
      'Neigungskompensierte Messung, ob das Handy flach liegt oder aufrecht steht',
      'Geführte 8er-Kalibrierung mit Fortschrittsanzeige',
      'Läuft nach dem Laden offline; die Richtung wird auf dem Gerät berechnet',
    ],
  } satisfies AppMeta,

  sun: {
    title: 'Sonnenstand berechnen — Wo steht die Sonne gerade?',
    description:
      'Richtung und Höhe der Sonne für jeden Ort und jedes Datum. Azimut und Sonnenhöhe live, dazu Sonnenaufgang, Sonnenuntergang, goldene Stunde und Dämmerung.',
    ogTitle: 'Sonnenstand',
    appName: 'Sonnenstand berechnen',
    browserRequirements: 'Benötigt JavaScript.',
    featureList: [
      'Azimut und Sonnenhöhe für jeden Ort',
      'Sonnenstand an jedem Datum und zu jeder Uhrzeit, nicht nur jetzt',
      'Sonnenaufgang, Sonnenuntergang, Sonnenmittag und Tageslänge',
      'Goldene Stunde sowie bürgerliche, nautische und astronomische Dämmerung',
      'Höhenkorrigierte Zeiten in der Zeitzone des jeweiligen Ortes',
    ],
  } satisfies AppMeta,

  moon: {
    title: 'Mondstand berechnen — Wo steht der Mond gerade?',
    description:
      'Richtung und Höhe des Mondes für jeden Ort und jedes Datum. Azimut, Mondphase und Beleuchtung heute Nacht, dazu Mondaufgang, Monduntergang und Kulmination.',
    ogTitle: 'Mondstand',
    appName: 'Mondstand berechnen',
    browserRequirements: 'Benötigt JavaScript.',
    featureList: [
      'Azimut und Höhe des Mondes für jeden Ort',
      'Mondstand an jedem Datum und zu jeder Uhrzeit, nicht nur jetzt',
      'Name der Phase, beleuchteter Anteil und Mondalter',
      'Mondaufgang, Monduntergang und Meridiandurchgang',
      'Nächster Vollmond und Neumond, auf die Minute genau',
      'Topozentrische Korrektur für den Standort des Beobachters auf der Erde',
    ],
  } satisfies AppMeta,

  about: {
    title: 'Über das Projekt — Compass Hub',
    description:
      'Warum es Compass Hub gibt: Die meisten kostenlosen Browser-Kompasse liegen auf konkrete, überprüfbare Weise falsch. Was diese drei Werkzeuge anders machen.',
    ogTitle: 'Über das Projekt',
  } satisfies PageMeta,

  contact: {
    title: 'Kontakt — Compass Hub',
    description:
      'Kontakt zu Compass Hub: Fehlerberichte, falsche Messwerte, Vorschläge. Eine E-Mail-Adresse, gelesen von einer einzigen Person.',
    ogTitle: 'Kontakt',
  } satisfies PageMeta,

  privacy: {
    title: 'Datenschutz — Compass Hub',
    description:
      'Was Compass Hub sendet, was auf deinem Gerät bleibt und was gespeichert wird. Konkret: welche Anfragen den Browser verlassen und wohin sie gehen.',
    ogTitle: 'Datenschutz',
  } satisfies PageMeta,

  terms: {
    title: 'Nutzungsbedingungen — Compass Hub',
    description:
      'Die Nutzungsbedingungen von Compass Hub: kostenlos, ohne Gewähr, und kein Ersatz für richtiges Gerät, wo ein Irrtum gefährlich wäre.',
    ogTitle: 'Nutzungsbedingungen',
  } satisfies PageMeta,

  publisher: 'Compass Hub',
  operatingSystem: 'Android, iOS, iPadOS, Windows, macOS',
};
