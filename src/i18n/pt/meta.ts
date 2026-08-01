/**
 * Portuguese search and share metadata.
 *
 * Head terms targeted, in the order people phrase the query:
 *   bússola online · bússola digital · bússola grátis
 *   posição do sol · azimute solar · hora dourada · pôr do sol
 *   posição da lua · fase da lua · nascer da lua
 *
 * Titles lead with the term rather than the brand, and descriptions sit near
 * 155 characters so Google shows them whole.
 */

import type { AppMeta, PageMeta } from '../en/meta.ts';

export const meta = {
  home: {
    title: 'Bússola Online — Seu Rumo em Tempo Real no Navegador',
    description:
      'Uma bússola online grátis que mostra seu rumo em graus, alterna entre norte magnético e geográfico e funciona no navegador. Sem aplicativo, sem cadastro.',
    ogTitle: 'Bússola Online',
    appName: 'Bússola Online',
    browserRequirements:
      'Requer JavaScript. As leituras em tempo real precisam de um aparelho com magnetômetro.',
    featureList: [
      'Rumo magnético em graus e nos 16 rumos da rosa dos ventos',
      'Norte geográfico com a declinação do Modelo Magnético Mundial',
      'Leituras compensadas pela inclinação, com o celular deitado ou erguido',
      'Calibração guiada em forma de 8 com cobertura na tela',
      'Funciona offline depois de carregada; o rumo é calculado no aparelho',
    ],
  } satisfies AppMeta,

  sun: {
    title: 'Calculadora de Posição do Sol — Onde o Sol Está Agora?',
    description:
      'Descubra a direção e a altura do sol a partir de qualquer lugar e data. Azimute e altura solar, além de nascer, pôr do sol, hora dourada e crepúsculo.',
    ogTitle: 'Posição do Sol',
    appName: 'Calculadora de Posição do Sol',
    browserRequirements: 'Requer JavaScript.',
    featureList: [
      'Azimute e altura solar para qualquer local',
      'Posição do sol em qualquer data e hora, não só agora',
      'Nascer, pôr do sol, meio-dia solar e duração do dia',
      'Hora dourada e crepúsculo civil, náutico e astronômico',
      'Horários corrigidos pela altitude e no fuso do próprio local',
    ],
  } satisfies AppMeta,

  moon: {
    title: 'Calculadora de Posição da Lua — Onde a Lua Está Agora?',
    description:
      'Descubra a direção e a altura da lua a partir de qualquer lugar e data. Azimute lunar, fase e iluminação desta noite, nascer, ocaso e trânsito.',
    ogTitle: 'Posição da Lua',
    appName: 'Calculadora de Posição da Lua',
    browserRequirements: 'Requer JavaScript.',
    featureList: [
      'Azimute e altura da lua para qualquer local',
      'Posição da lua em qualquer data e hora, não só agora',
      'Nome da fase, porcentagem iluminada e idade da lua',
      'Nascer, ocaso e trânsito pelo meridiano',
      'Próxima lua cheia e próxima lua nova, com precisão de minuto',
      'Correção topocêntrica para a posição do observador na Terra',
    ],
  } satisfies AppMeta,

  about: {
    title: 'Sobre — Compass Hub',
    description:
      'Por que o Compass Hub existe: a maioria das bússolas gratuitas da web erra de formas concretas e verificáveis. O que estas três ferramentas fazem diferente.',
    ogTitle: 'Sobre',
  } satisfies PageMeta,

  contact: {
    title: 'Contato — Compass Hub',
    description:
      'Fale com o Compass Hub: erros, leituras estranhas, sugestões. Um endereço de e-mail, lido por uma única pessoa.',
    ogTitle: 'Contato',
  } satisfies PageMeta,

  privacy: {
    title: 'Privacidade — Compass Hub',
    description:
      'O que o Compass Hub envia, o que fica no seu aparelho e o que é guardado. Em detalhe: quais requisições saem do navegador e para onde vão.',
    ogTitle: 'Privacidade',
  } satisfies PageMeta,

  terms: {
    title: 'Termos — Compass Hub',
    description:
      'Os termos de uso do Compass Hub: grátis, como estão, e não substituem um instrumento de verdade onde errar seja perigoso.',
    ogTitle: 'Termos',
  } satisfies PageMeta,

  publisher: 'Compass Hub',
  operatingSystem: 'Android, iOS, iPadOS, Windows, macOS',
};
