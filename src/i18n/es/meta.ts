/**
 * Spanish search and share metadata.
 *
 * Head terms targeted, in order of how people actually phrase the query:
 *   brújula online · brújula digital · brújula gratis
 *   posición del sol · azimut solar · hora dorada
 *   posición de la luna · fase lunar · salida de la luna
 *
 * The titles lead with the term rather than burying it behind the brand,
 * because the first two or three words are what a searcher reads before
 * deciding. Descriptions are kept near 155 characters so Google shows them
 * whole instead of cutting mid-clause.
 */

import type { AppMeta, PageMeta } from '../en/meta.ts';

export const meta = {
  home: {
    title: 'Brújula Online — Rumbo en Tiempo Real en tu Navegador',
    description:
      'Una brújula online gratis que muestra tu rumbo en grados, cambia entre norte magnético y geográfico y funciona en el navegador. Sin apps ni registro.',
    ogTitle: 'Brújula Online',
    appName: 'Brújula Online',
    browserRequirements:
      'Requiere JavaScript. Las lecturas en tiempo real necesitan un dispositivo con magnetómetro.',
    featureList: [
      'Rumbo magnético en grados y en los 16 rumbos de la rosa',
      'Norte geográfico con la declinación del Modelo Magnético Mundial',
      'Lecturas compensadas por inclinación, con el teléfono plano o en alto',
      'Calibración guiada en forma de 8 con cobertura en pantalla',
      'Funciona sin conexión una vez cargada; el rumbo se calcula en el dispositivo',
    ],
  } satisfies AppMeta,

  sun: {
    title: 'Calculadora de Posición del Sol — ¿Dónde Está el Sol?',
    description:
      'Encuentra la dirección y la altura del sol desde cualquier lugar y en cualquier fecha. Azimut y altura solar, más amanecer, atardecer, hora dorada y crepúsculo.',
    ogTitle: 'Posición del Sol',
    appName: 'Calculadora de Posición del Sol',
    browserRequirements: 'Requiere JavaScript.',
    featureList: [
      'Azimut y altura solar para cualquier ubicación',
      'Posición del sol en cualquier fecha y hora, no solo ahora',
      'Amanecer, atardecer, mediodía solar y duración del día',
      'Hora dorada y crepúsculo civil, náutico y astronómico',
      'Horas corregidas por altitud y en la zona horaria del propio lugar',
    ],
  } satisfies AppMeta,

  moon: {
    title: 'Calculadora de Posición de la Luna — ¿Dónde Está la Luna?',
    description:
      'Encuentra la dirección y la altura de la luna desde cualquier lugar y fecha. Azimut lunar, fase e iluminación de esta noche, salida, puesta y tránsito.',
    ogTitle: 'Posición de la Luna',
    appName: 'Calculadora de Posición de la Luna',
    browserRequirements: 'Requiere JavaScript.',
    featureList: [
      'Azimut y altura de la luna para cualquier ubicación',
      'Posición de la luna en cualquier fecha y hora, no solo ahora',
      'Nombre de la fase, porcentaje iluminado y edad lunar',
      'Salida, puesta y tránsito por el meridiano',
      'Próxima luna llena y próxima luna nueva, al minuto',
      'Corrección topocéntrica para la posición del observador en la Tierra',
    ],
  } satisfies AppMeta,

  about: {
    title: 'Acerca de — Compass Hub',
    description:
      'Por qué existe Compass Hub: la mayoría de brújulas web gratuitas fallan de formas concretas y comprobables. Qué hacen distinto estas tres herramientas.',
    ogTitle: 'Acerca de',
  } satisfies PageMeta,

  contact: {
    title: 'Contacto — Compass Hub',
    description:
      'Ponte en contacto con Compass Hub: fallos, lecturas erróneas, sugerencias. Una dirección de correo, leída por una sola persona.',
    ogTitle: 'Contacto',
  } satisfies PageMeta,

  privacy: {
    title: 'Privacidad — Compass Hub',
    description:
      'Qué envía Compass Hub, qué se queda en tu dispositivo y qué se guarda. Con detalle: qué peticiones salen del navegador y adónde van exactamente.',
    ogTitle: 'Privacidad',
  } satisfies PageMeta,

  terms: {
    title: 'Términos — Compass Hub',
    description:
      'Los términos de uso de Compass Hub: gratis, tal cual, y no sustituyen a un instrumento de verdad allí donde equivocarse resulte peligroso.',
    ogTitle: 'Términos',
  } satisfies PageMeta,

  publisher: 'Compass Hub',
  operatingSystem: 'Android, iOS, iPadOS, Windows, macOS',
};
