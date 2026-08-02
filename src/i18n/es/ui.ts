/**
 * Spanish interface copy.
 *
 * Two vocabulary decisions that run through the whole locale:
 *
 * - **"norte geográfico"** for true north, not "norte verdadero". It is the
 *   term maps and textbooks use, and the one paired with "declinación
 *   magnética" everywhere the concept is explained in Spanish.
 * - **"azimut"** rather than the RAE's preferred "acimut". Both are correct;
 *   "azimut" is overwhelmingly the spelling used in the technical and solar
 *   contexts people are searching from. The FAQ names the other spelling once,
 *   so the page answers either query.
 */

import type { LinkedLine } from '../en/ui.ts';

export const ui = {
  common: {
    brand: 'Compass Hub',
    skipToContent: 'Saltar al contenido principal',
    toolsNavLabel: 'Herramientas',
    nav: {
      compass: 'Brújula',
      sun: 'Sol',
      moon: 'Luna',
    },
    footer: {
      tagline:
        'Una brújula y dos páginas que calculan dónde están el sol y la luna. Sin aplicaciones ni registro.',
      toolsHeading: 'Herramientas',
      companyHeading: 'Información',
      links: {
        compass: 'Brújula',
        sun: 'Posición del Sol',
        moon: 'Posición de la Luna',
        about: 'Acerca de',
        contact: 'Contacto',
        privacy: 'Política de Privacidad',
        terms: 'Términos y Condiciones',
      },
      copyright: '© {year} Compass Hub. Gratis y sin registro.',
    },
    faqTitle: 'Preguntas frecuentes',
    languageLabel: 'Idioma',
    lastUpdated: 'Última actualización: {date}',
  },

  compass: {
    h1: 'Brújula Online',
    /**
     * 76 characters against the English 81, so it holds the same two lines at
     * 360px that `.oc-dial`'s height budget assumes. Do not let this grow.
     */
    subtitle: 'Apunta el teléfono y verás tu rumbo al instante. Nunca sale de tu dispositivo.',
    cardTitle: 'Brújula en tiempo real',
    dialTitle: 'Esfera de la brújula con el rumbo actual',
    /**
     * Shown under the card, always. Replaced a figure-8 overlay whose progress
     * ring pretended to measure a calibration no browser reports.
     *
     * Must hold TWO lines at 360px — the dial's height budget in
     * CompassCard.astro reserves exactly that. A longer line pushes the
     * instrument below the fold, so shorten the wording rather than the budget.
     */
    tip: '¿La lectura parece incorrecta? Mueve el teléfono en forma de 8.',
    tipLabel: 'Consejo:',
    modeLabel: 'Referencia de norte',
    /* Paired one-word labels, so the segmented control stays balanced. */
    modeMagnetic: 'Magnético',
    modeTrue: 'Geográfico',
    modalTitle: 'Aquí No Hay Sensor de Brújula',
    modalBody:
      'El magnetómetro es hardware de teléfono: las computadoras y portátiles no lo llevan, así que la esfera de arriba es una demostración. Escanea el código para abrir la brújula en tu teléfono.',
    modalSunTitle: 'Prueba la Posición del Sol',
    modalSunNote: 'La dirección del sol y las horas de amanecer sí funcionan en este dispositivo.',
    modalClose: 'Entendido',
    faqClose:
      'Gratis, sin registro y funciona en cualquier navegador moderno de Android, iPhone y iPad.',
  },

  sky: {
    locationPlaceholder: 'Elige una ubicación',
    change: 'Cambiar',
    zoneWarning:
      'Las horas de abajo usan la zona horaria de tu dispositivo, no la de este lugar. Busca la ciudad para ver las horas locales.',
    searchPlaceholder: 'Busca una ciudad o pega 35.68, 139.65',
    searchLabel: 'Busca una ciudad o introduce unas coordenadas',
    locate: 'Ubicarme',
    prevDay: 'Día anterior',
    nextDay: 'Día siguiente',
    dateLabel: 'Fecha',
    today: 'Hoy',
    now: 'Ahora',
    facingGroupLabel: 'Orientación de la esfera',
    facingNorthUp: 'Norte arriba',
    facingDevice: 'Orientación',
    azimuthLabel: 'Azimut',
  },

  sun: {
    h1: 'Calculadora de Posición del Sol',
    subtitle: 'Hacia dónde mirar, a qué altura está y las horas de amanecer y atardecer de hoy.',
    cardTitle: 'Dirección del sol',
    dialTitle: 'Brújula que muestra en qué dirección está el sol',
    directionOverline: 'DIRECCIÓN DEL SOL',
    timeSliderLabel: 'Hora del día para la posición del sol',
    statsLabel: 'Horas del sol de hoy',
    moreLabel: 'Más horas del sol',
    disclaimer:
      'Las horas suponen un horizonte plano a tu altitud. Montañas y edificios pueden desplazar unos minutos lo que realmente ves.',
    stats: {
      /**
       * "Altura", not "altitud". In Spanish astronomy *altura* is the angle
       * above the horizon and *altitud* is height above sea level — and this
       * page shows both, so using the wrong one would swap two real values.
       */
      altitude: 'Altura',
      sunrise: 'Amanecer',
      sunset: 'Atardecer',
      noon: 'Mediodía solar',
      peak: 'Punto más alto',
      daylength: 'Duración del día',
      'astro-dawn': 'Alba astronómica',
      'nautical-dawn': 'Alba náutica',
      dawn: 'Primera luz',
      'golden-end': 'Fin de la hora dorada matutina',
      'golden-start': 'Inicio de la hora dorada vespertina',
      dusk: 'Última luz',
      'nautical-dusk': 'Crepúsculo náutico',
      'astro-dusk': 'Crepúsculo astronómico',
    },
    faqClose: {
      before:
        'Gratis, sin registro y funciona en cualquier navegador. Si lo que buscas es un rumbo y no el sol, la ',
      link: 'brújula online',
      after: ' lee directamente el magnetómetro de tu teléfono.',
    } satisfies LinkedLine,
  },

  moon: {
    h1: 'Calculadora de Posición de la Luna',
    subtitle: 'Hacia dónde mirar, la fase de esta noche y cuándo sale y se pone.',
    cardTitle: 'Dirección de la luna',
    dialTitle: 'Brújula que muestra en qué dirección está la luna',
    directionOverline: 'DIRECCIÓN DE LA LUNA',
    timeSliderLabel: 'Hora del día para la posición de la luna',
    statsLabel: 'Horas de la luna de esta noche',
    moreLabel: 'Más datos de la luna',
    disclaimer:
      'Corregido para tu posición sobre la superficie terrestre, que desplaza la luna hasta un grado cerca del horizonte. La salida y la puesta suponen un horizonte plano a tu altitud.',
    stats: {
      altitude: 'Altura',
      /* The page is about the moon, so the noun is redundant in the cells. */
      moonrise: 'Salida',
      moonset: 'Puesta',
      transit: 'Punto más alto',
      distance: 'Distancia',
      age: 'Edad lunar',
      'next-full': 'Próxima luna llena',
      'next-new': 'Próxima luna nueva',
    },
    faqClose: {
      before:
        'Gratis, sin registro y funciona en cualquier navegador. Para rumbos de día, la ',
      link: 'calculadora de posición del sol',
      after: ' hace lo mismo con el sol.',
    } satisfies LinkedLine,
  },

  text: {
    about: {
      heading: 'Acerca de',
      intro:
        'Compass Hub son tres herramientas pequeñas: una brújula y dos páginas que calculan dónde están el sol y la luna. Existe porque muchas de las gratuitas están equivocadas sin decirlo.',
      updated: null as string | null,
    },
    contact: {
      heading: 'Contacto',
      intro: 'Una sola dirección, y al otro lado estoy yo. Sin formularios ni número de ticket.',
      updated: null as string | null,
    },
    privacy: {
      heading: 'Privacidad',
      intro:
        'En lugar de una página de buenas intenciones, aquí está la versión concreta: qué sale de tu navegador, adónde va y qué se queda.',
      updated: '31 de julio de 2026' as string | null,
    },
    terms: {
      heading: 'Términos',
      intro:
        'Versión corta: las herramientas son gratuitas, se ofrecen tal cual, y no deberías apostar nada importante a ellas.',
      updated: '31 de julio de 2026' as string | null,
    },
  },
};
