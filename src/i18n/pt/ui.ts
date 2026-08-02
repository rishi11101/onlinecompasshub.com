/**
 * Portuguese interface copy (Brazilian).
 *
 * Vocabulary decisions that run through the locale:
 *
 * - **"norte geográfico"** for true north, the term Brazilian maps and school
 *   geography use, and the one that pairs with "declinação magnética".
 * - **"azimute"** — the standard Portuguese spelling, no variant to hedge
 *   against as there was in Spanish.
 * - **"Altura"** for the angle above the horizon, never "altitude": in
 *   Portuguese astronomy *altitude* is height above sea level, and this page
 *   shows both numbers, so swapping them would swap two real values.
 */

import type { LinkedLine } from '../en/ui.ts';

export const ui = {
  common: {
    brand: 'Compass Hub',
    skipToContent: 'Pular para o conteúdo principal',
    toolsNavLabel: 'Ferramentas',
    nav: {
      compass: 'Bússola',
      sun: 'Sol',
      moon: 'Lua',
    },
    footer: {
      tagline:
        'Uma bússola e duas páginas que calculam onde estão o sol e a lua. Sem aplicativo, sem cadastro.',
      toolsHeading: 'Ferramentas',
      companyHeading: 'Informações',
      links: {
        compass: 'Bússola',
        sun: 'Posição do Sol',
        moon: 'Posição da Lua',
        about: 'Sobre',
        contact: 'Contato',
        privacy: 'Política de Privacidade',
        terms: 'Termos e Condições',
      },
      copyright: '© {year} Compass Hub. Grátis e sem cadastro.',
    },
    faqTitle: 'Perguntas frequentes',
    languageLabel: 'Idioma',
    lastUpdated: 'Última atualização: {date}',
  },

  compass: {
    h1: 'Bússola Online',
    /** Shorter than the English, so it holds the same two lines at 360px. */
    subtitle: 'Aponte o celular e veja seu rumo na hora. Ele nunca sai do aparelho.',
    cardTitle: 'Bússola em tempo real',
    dialTitle: 'Mostrador da bússola com o rumo atual',
    /**
     * Shown under the card, always. Replaced a figure-8 overlay whose progress
     * ring pretended to measure a calibration no browser reports.
     *
     * Must hold TWO lines at 360px — the dial's height budget in
     * CompassCard.astro reserves exactly that. A longer line pushes the
     * instrument below the fold, so shorten the wording rather than the budget.
     */
    tip: 'A leitura parece errada? Mova o celular em forma de 8.',
    tipLabel: 'Dica:',
    modeLabel: 'Referência de norte',
    modeMagnetic: 'Magnético',
    modeTrue: 'Geográfico',
    modalTitle: 'Aqui Não Há Sensor de Bússola',
    modalBody:
      'O magnetômetro é hardware de celular: computadores e notebooks não têm um, então o mostrador acima é uma demonstração. Escaneie o código para abrir a bússola no seu celular.',
    modalSunTitle: 'Experimente a Posição do Sol',
    modalSunNote: 'A direção do sol e os horários do nascer funcionam neste aparelho.',
    modalClose: 'Entendi',
    faqClose:
      'Grátis, sem cadastro e funciona em qualquer navegador moderno no Android, iPhone e iPad.',
  },

  sky: {
    locationPlaceholder: 'Escolha um local',
    change: 'Mudar',
    zoneWarning:
      'Os horários abaixo usam o fuso do seu aparelho, não o deste local. Busque a cidade para ver os horários locais.',
    searchPlaceholder: 'Busque uma cidade ou cole 35.68, 139.65',
    searchLabel: 'Busque uma cidade ou digite coordenadas',
    locate: 'Usar minha localização',
    prevDay: 'Dia anterior',
    nextDay: 'Próximo dia',
    dateLabel: 'Data',
    today: 'Hoje',
    now: 'Agora',
    facingGroupLabel: 'Orientação do mostrador',
    facingNorthUp: 'Norte acima',
    facingDevice: 'Orientação',
    azimuthLabel: 'Azimute',
  },

  sun: {
    h1: 'Calculadora de Posição do Sol',
    subtitle: 'Para onde olhar, a que altura ele está e os horários do nascer e do pôr do sol.',
    cardTitle: 'Direção do sol',
    dialTitle: 'Bússola mostrando em que direção está o sol',
    directionOverline: 'DIREÇÃO DO SOL',
    timeSliderLabel: 'Hora do dia para a posição do sol',
    statsLabel: 'Horários do sol hoje',
    moreLabel: 'Mais horários do sol',
    disclaimer:
      'Os horários supõem um horizonte plano na sua altitude. Morros e prédios podem deslocar em alguns minutos o que você realmente vê.',
    stats: {
      altitude: 'Altura',
      sunrise: 'Nascer',
      sunset: 'Pôr do sol',
      noon: 'Meio-dia solar',
      peak: 'Ponto mais alto',
      daylength: 'Duração do dia',
      'astro-dawn': 'Alvorada astronômica',
      'nautical-dawn': 'Alvorada náutica',
      dawn: 'Primeira luz',
      'golden-end': 'Fim da hora dourada da manhã',
      'golden-start': 'Início da hora dourada da tarde',
      dusk: 'Última luz',
      'nautical-dusk': 'Crepúsculo náutico',
      'astro-dusk': 'Crepúsculo astronômico',
    },
    faqClose: {
      before:
        'Grátis, sem cadastro e funciona em qualquer navegador. Se o que você quer é um rumo e não o sol, a ',
      link: 'bússola online',
      after: ' lê o magnetômetro do seu celular diretamente.',
    } satisfies LinkedLine,
  },

  moon: {
    h1: 'Calculadora de Posição da Lua',
    subtitle: 'Para onde olhar, a fase desta noite e quando ela nasce e se põe.',
    cardTitle: 'Direção da lua',
    dialTitle: 'Bússola mostrando em que direção está a lua',
    directionOverline: 'DIREÇÃO DA LUA',
    timeSliderLabel: 'Hora do dia para a posição da lua',
    statsLabel: 'Horários da lua esta noite',
    moreLabel: 'Mais dados da lua',
    disclaimer:
      'Corrigido para a sua posição na superfície da Terra, o que desloca a lua em até um grau perto do horizonte. O nascer e o pôr supõem um horizonte plano na sua altitude.',
    stats: {
      altitude: 'Altura',
      moonrise: 'Nascer',
      moonset: 'Ocaso',
      transit: 'Ponto mais alto',
      distance: 'Distância',
      age: 'Idade da lua',
      'next-full': 'Próxima lua cheia',
      'next-new': 'Próxima lua nova',
    },
    faqClose: {
      before: 'Grátis, sem cadastro e funciona em qualquer navegador. Para rumos de dia, a ',
      link: 'calculadora de posição do sol',
      after: ' faz o mesmo com o sol.',
    } satisfies LinkedLine,
  },

  text: {
    about: {
      heading: 'Sobre',
      intro:
        'O Compass Hub são três ferramentas pequenas: uma bússola e duas páginas que calculam onde estão o sol e a lua. Existe porque muitas das gratuitas erram sem avisar.',
      updated: null as string | null,
    },
    contact: {
      heading: 'Contato',
      intro: 'Um endereço só, e do outro lado sou eu. Sem formulário, sem número de chamado.',
      updated: null as string | null,
    },
    privacy: {
      heading: 'Privacidade',
      intro:
        'Em vez de uma página de boas intenções, aqui vai a versão concreta: o que sai do seu navegador, para onde vai e o que fica.',
      updated: '31 de julho de 2026' as string | null,
    },
    terms: {
      heading: 'Termos',
      intro:
        'Versão curta: as ferramentas são grátis, são oferecidas como estão, e você não deveria apostar nada importante nelas.',
      updated: '31 de julho de 2026' as string | null,
    },
  },
};
