/**
 * Per-page search and share metadata, plus the parts of the JSON-LD that are
 * words rather than structure.
 *
 * `title` carries the long, keyword-bearing form for a results page. `ogTitle`
 * is the short one, because a chat preview has no room for a tail and
 * "Online Compass — Live Direction Finder in Your Browser — Compass Hub" is
 * three dashes of nothing.
 *
 * These are the highest-value strings on the site to get right per language:
 * the title and description are what a searcher reads before deciding whether
 * to click, and they are where the head term has to appear naturally.
 */

export interface PageMeta {
  title: string;
  description: string;
  ogTitle: string;
}

export interface AppMeta extends PageMeta {
  /** `WebApplication.name` in the JSON-LD. */
  appName: string;
  browserRequirements: string;
  featureList: readonly string[];
}

export const meta = {
  home: {
    title: 'Online Compass — Live Direction Finder in Your Browser',
    description:
      'A free online compass that shows your live heading in degrees, switches between magnetic and true north, and works in the browser. No app, no sign-up.',
    ogTitle: 'Online Compass',
    appName: 'Online Compass',
    browserRequirements:
      'Requires JavaScript. Live readings need a device with a magnetometer.',
    featureList: [
      'Live magnetic heading in degrees and 16-point cardinal directions',
      'True north with magnetic declination from the World Magnetic Model',
      'Tilt-compensated readings whether the phone is held flat or upright',
      'Guided figure-8 calibration with on-screen coverage',
      'Works offline once loaded; heading is computed on the device',
    ],
  } satisfies AppMeta,

  sun: {
    title: 'Sun Position Calculator — Where Is the Sun Right Now?',
    description:
      'Find the sun’s direction and angle from any location, on any date. Live solar azimuth and altitude, plus sunrise, sunset, golden hour and twilight times.',
    ogTitle: 'Sun Position Calculator',
    appName: 'Sun Position Calculator',
    browserRequirements: 'Requires JavaScript.',
    featureList: [
      'Solar azimuth and altitude for any location',
      'Sun position on any date and time, not just now',
      'Sunrise, sunset, solar noon and day length',
      'Golden hour, civil, nautical and astronomical twilight',
      'Elevation-corrected times in the location’s own time zone',
    ],
  } satisfies AppMeta,

  moon: {
    title: 'Moon Position Calculator — Where Is the Moon Right Now?',
    description:
      'Find the moon’s direction and altitude from any location, on any date. Live lunar azimuth, tonight’s phase and illumination, moonrise, moonset and transit.',
    ogTitle: 'Moon Position Calculator',
    appName: 'Moon Position Calculator',
    browserRequirements: 'Requires JavaScript.',
    featureList: [
      'Lunar azimuth and altitude for any location',
      'Moon position on any date and time, not just now',
      'Phase name, percentage illuminated and moon age',
      'Moonrise, moonset and meridian transit',
      'Next full and new moon, to the minute',
      'Topocentric correction for the observer’s position on the Earth',
    ],
  } satisfies AppMeta,

  about: {
    title: 'About — Compass Hub',
    description:
      'Why Compass Hub exists: most free browser compasses are wrong in specific, checkable ways. This is what these three tools do differently, and how the maths is verified.',
    ogTitle: 'About',
  } satisfies PageMeta,

  contact: {
    title: 'Contact — Compass Hub',
    description:
      'Get in touch about Compass Hub: bug reports, wrong readings, suggestions. One email address, read by one person.',
    ogTitle: 'Contact',
  } satisfies PageMeta,

  privacy: {
    title: 'Privacy — Compass Hub',
    description:
      'What Compass Hub sends, what stays on your device, and what is stored. Plainly, and specifically: which requests leave the browser and where they go.',
    ogTitle: 'Privacy',
  } satisfies PageMeta,

  terms: {
    title: 'Terms — Compass Hub',
    description:
      'The terms for using Compass Hub: free to use, provided as-is, and not a substitute for proper equipment where being wrong is dangerous.',
    ogTitle: 'Terms',
  } satisfies PageMeta,

  /** The organisation behind all of it. Not translated — it is a name. */
  publisher: 'Compass Hub',
  /** Platform names, which are proper nouns in every language. */
  operatingSystem: 'Android, iOS, iPadOS, Windows, macOS',
};
