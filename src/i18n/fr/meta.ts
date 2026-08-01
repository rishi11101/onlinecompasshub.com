/**
 * French search and share metadata.
 *
 * Head terms targeted:
 *   boussole en ligne · boussole gratuite · trouver le nord
 *   position du soleil · azimut solaire · heure dorée · course du soleil
 *   position de la lune · phase de la lune · lever de lune
 *
 * "Boussole en ligne" is the phrase, not "compas" — in French *compas* is the
 * drawing instrument, and using it here would target the wrong query entirely.
 */

import type { AppMeta, PageMeta } from '../en/meta.ts';

export const meta = {
  home: {
    title: 'Boussole en Ligne — Votre Cap en Direct dans le Navigateur',
    description:
      'Une boussole en ligne gratuite qui affiche votre cap en degrés, bascule entre nord magnétique et géographique et fonctionne dans le navigateur. Sans application ni inscription.',
    ogTitle: 'Boussole en ligne',
    appName: 'Boussole en ligne',
    browserRequirements:
      'Nécessite JavaScript. Les mesures en direct exigent un appareil doté d’un magnétomètre.',
    featureList: [
      'Cap magnétique en degrés et sur les 16 aires de vent',
      'Nord géographique avec la déclinaison du World Magnetic Model',
      "Mesure compensée en inclinaison, téléphone à plat ou relevé",
      'Calibrage guidé en 8 avec couverture affichée à l’écran',
      'Fonctionne hors ligne une fois chargée ; le cap est calculé sur l’appareil',
    ],
  } satisfies AppMeta,

  sun: {
    title: 'Position du Soleil — Où Est le Soleil en ce Moment ?',
    description:
      'Trouvez la direction et la hauteur du soleil depuis n’importe quel lieu et à n’importe quelle date. Azimut et hauteur, plus lever, coucher, heure dorée et crépuscules.',
    ogTitle: 'Position du Soleil',
    appName: 'Position du Soleil',
    browserRequirements: 'Nécessite JavaScript.',
    featureList: [
      'Azimut et hauteur du soleil pour n’importe quel lieu',
      'Position du soleil à n’importe quelle date et heure, pas seulement maintenant',
      'Lever, coucher, midi solaire et durée du jour',
      'Heure dorée et crépuscules civil, nautique et astronomique',
      'Heures corrigées de l’altitude, dans le fuseau horaire du lieu',
    ],
  } satisfies AppMeta,

  moon: {
    title: 'Position de la Lune — Où Est la Lune en ce Moment ?',
    description:
      'Trouvez la direction et la hauteur de la lune depuis n’importe quel lieu et à n’importe quelle date. Azimut, phase et éclairement de ce soir, lever, coucher et passage au méridien.',
    ogTitle: 'Position de la Lune',
    appName: 'Position de la Lune',
    browserRequirements: 'Nécessite JavaScript.',
    featureList: [
      'Azimut et hauteur de la lune pour n’importe quel lieu',
      'Position de la lune à n’importe quelle date et heure, pas seulement maintenant',
      'Nom de la phase, pourcentage éclairé et âge de la lune',
      'Lever, coucher et passage au méridien',
      'Prochaine pleine lune et prochaine nouvelle lune, à la minute près',
      'Correction topocentrique pour la position de l’observateur sur la Terre',
    ],
  } satisfies AppMeta,

  about: {
    title: 'À propos — Compass Hub',
    description:
      'Pourquoi Compass Hub existe : la plupart des boussoles web gratuites se trompent de façons précises et vérifiables. Ce que ces trois outils font différemment.',
    ogTitle: 'À propos',
  } satisfies PageMeta,

  contact: {
    /**
     * "Me contacter", not the bare "Contact" the h1 uses — that word is
     * identical in French and English, so the plain form gave this page a
     * <title> byte-identical to the English one. hreflang would have sorted it
     * out, but a French searcher seeing a French verb knows which result is
     * theirs before they click, and it matches the page's own voice: this is
     * one person, so "me", never "nous".
     */
    title: 'Me contacter — Compass Hub',
    description:
      'Contacter Compass Hub : signalements de bugs, mesures erronées, suggestions. Une adresse e-mail, lue par une seule personne.',
    ogTitle: 'Contact',
  } satisfies PageMeta,

  privacy: {
    title: 'Confidentialité — Compass Hub',
    description:
      'Ce que Compass Hub envoie, ce qui reste sur votre appareil et ce qui est stocké. Précisément : quelles requêtes quittent le navigateur et où elles vont.',
    ogTitle: 'Confidentialité',
  } satisfies PageMeta,

  terms: {
    title: "Conditions d'utilisation — Compass Hub",
    description:
      "Les conditions d'utilisation de Compass Hub : gratuit, fourni tel quel, et pas un substitut à un vrai instrument là où se tromper serait dangereux.",
    ogTitle: "Conditions d'utilisation",
  } satisfies PageMeta,

  publisher: 'Compass Hub',
  operatingSystem: 'Android, iOS, iPadOS, Windows, macOS',
};
