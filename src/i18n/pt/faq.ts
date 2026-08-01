/**
 * Portuguese FAQ (Brazilian).
 *
 * Every number here was computed with this site's own libraries for Brazilian
 * locations rather than converted from the English text. Two of them change
 * the answer rather than just localising it:
 *
 * - Declination in Brazil is enormous — 22° in São Paulo, 23° no Rio — where
 *   the English article's examples are around a degree. For a Brazilian reader
 *   the magnetic/true distinction is not a footnote, it is the whole point.
 * - South of the equator the sun passes to the NORTH at midday and the
 *   solstice sunsets are the other way round from the English. Translating the
 *   English sentence would have produced a confidently wrong answer.
 *
 * Interface names match the Portuguese buttons exactly (Ativar bússola,
 * Geográfico, Mais horários do sol, Orientação).
 */

import type { FaqItem } from '../../lib/faq.ts';

export const faq = {
  home: [
    {
      q: 'As bússolas online funcionam no computador?',
      a: 'Na prática não, e as que parecem funcionar estão mostrando uma animação. Uma bússola precisa de um magnetômetro, e computadores de mesa e praticamente todos os notebooks não têm um: não existe solução por software, porque o hardware não está lá. Esta página verifica isso e rotula o mostrador como "demonstração" em vez de fingir. Use a Posição do Sol: saber onde o sol está já diz para que lado você está virado.',
    },
    {
      q: 'Posso usar o celular como bússola?',
      a: 'Pode. Praticamente todo smartphone fabricado desde 2010 tem um magnetômetro, o mesmo chip que a bússola e os mapas do sistema leem. Abra esta página no celular, permita o acesso ao movimento quando ele pedir, e o mostrador acompanha você conforme gira. No iPhone e no iPad aparece um pedido de permissão na primeira vez, porque o iOS protege os sensores de movimento atrás dele; no Android normalmente começa sem perguntar nada.',
    },
    {
      q: 'Qual a precisão de uma bússola digital?',
      a: 'Um magnetômetro de celular bem calibrado e longe de interferência costuma acertar dentro de poucos graus, comparável a uma bússola de placa decente. O limite quase nunca é a matemática, e sim o que está por perto. Metal, ímãs ou corrente elétrica próximos podem puxar uma leitura de 10 a 20 graus, e um celular que não é calibrado há um tempo pode ficar pior que isso.',
    },
    {
      q: 'Como calibrar a bússola do celular?',
      a: 'Mova o celular devagar desenhando um 8, girando o pulso enquanto faz isso para que o aparelho passe por quantas orientações diferentes for possível. É isso que permite ao sistema operacional recalcular os desvios do magnetômetro. Esta página mostra um guia com um anel que vai se preenchendo conforme você cobre ângulos novos, então dá para ver quando já foi suficiente em vez de sacudir na esperança de acertar. Fique longe de metal e de ímãs enquanto isso.',
    },
    {
      q: 'Como ativar a bússola no navegador?',
      a: 'No Android não há nada para ativar: a página começa a ler a orientação do aparelho assim que carrega. No iPhone e no iPad, toque em Ativar bússola e escolha Permitir no aviso; o iOS exige esse toque, então não pode acontecer automaticamente. Se você bloqueou antes, o aviso não volta a aparecer, então limpe a permissão para este site nas configurações do navegador, recarregue e toque de novo.',
    },
    {
      q: 'Qual a diferença entre norte magnético e norte geográfico?',
      a: 'O norte geográfico é o polo, o norte de todos os mapas. O norte magnético é onde as linhas do campo convergem, no momento no oceano Ártico e se deslocando. O ângulo entre os dois é a declinação magnética e depende de onde você está. No Brasil ela é grande: cerca de 22° em São Paulo e 23° no Rio de Janeiro, o suficiente para uma agulha apontar bem longe do norte do mapa. Em Portugal fica abaixo de um grau. Mude para Geográfico e o Modelo Magnético Mundial corrige isso, normalmente sem pedir sua localização, porque a declinação varia devagar o bastante para uma posição aproximada bastar.',
    },
    {
      q: 'Esta bússola online é precisa?',
      a: 'Ela é tão precisa quanto o magnetômetro do seu celular, que é o teto de qualquer aplicativo de bússola. O que esta página acrescenta é a compensação de inclinação: ela acompanha ao mesmo tempo a borda superior do celular e para onde a câmera traseira aponta, fazendo a transição entre as duas, de modo que erguer o aparelho para mirar um ponto distante não estraga a leitura. O norte geográfico vem do Modelo Magnético Mundial para a sua posição, não de um desvio fixo.',
    },
  ] satisfies FaqItem[],

  sun: [
    {
      q: 'Qual a precisão de uma bússola solar?',
      a: 'A posição do sol é previsível com uma fração de grau, então a matemática nunca é o elo fraco. Sua precisão depende de julgar a olho onde o sol está e de quão bem você se alinha com ele: na prática poucos graus, o que ainda assim ganha de um magnetômetro descalibrado ao lado de um carro. Tome cuidado perto do meio-dia solar no verão, quando o sol está alto e o rumo dele muda mais rápido.',
    },
    {
      q: 'Como calcular a posição do sol em qualquer data?',
      a: 'Use o controle de data acima do mostrador: avance um dia por vez com as setas ou abra o calendário e escolha uma. Depois arraste o controle de hora até o momento que quiser. A direção, a altura e o marcador acompanham tudo, e os horários de nascer, pôr do sol e crepúsculo do dia se atualizam junto. Os dois ajustes vão para o endereço da página, então a visualização é um link que você pode salvar ou enviar.',
    },
    {
      q: 'O que é azimute solar?',
      a: 'O azimute solar é o rumo de bússola do sol, medido no sentido horário a partir do norte: 0° é norte, 90° leste, 180° sul e 270° oeste. Junto com a altura, o ângulo acima do horizonte, ele fixa por completo a posição do sol no céu. Os dois aparecem abaixo do mostrador aqui, e o azimute também vem escrito por extenso, de modo que 168° se lê como sul-sudeste.',
    },
    {
      q: 'Que horas é a hora dourada?',
      a: 'Abra Mais horários do sol. A hora dourada da manhã termina no horário listado ali; a da tarde começa no outro. As duas são marcadas pelo sol a 6° acima do horizonte, que é aquela luz baixa, quente e de sombras longas a que os fotógrafos se referem. A faixa dura mais quanto mais longe do equador você estiver — no Brasil ela é relativamente curta, e perto do solstício em latitudes altas pode se estender por horas.',
    },
    {
      q: 'Por que a direção do sol muda ao longo do dia?',
      a: 'Porque a Terra gira. O sol nasce a leste, cruza o céu e se põe a oeste. No hemisfério sul, incluindo quase todo o Brasil, ele passa ao NORTE por volta do meio-dia solar — o contrário do que acontece na Europa e nos Estados Unidos, e o motivo pelo qual uma parede voltada para o norte é a que mais pega sol aqui. Quanto o rumo percorre depende da estação: em São Paulo o sol se põe por volta de 243° no solstício de dezembro e por volta de 295° no de junho, uma variação de mais de 50° ao longo do ano.',
    },
  ] satisfies FaqItem[],

  moon: [
    {
      q: 'Qual a precisão de uma bússola lunar?',
      a: 'A posição da lua é calculada aqui com uma pequena fração de grau, então, assim como com o sol, o limite é você e não a matemática: conte com poucos graus mirando a olho, e um pouco pior numa lua crescente fina, em que é mais difícil julgar onde fica o centro. A lua também atrasa cerca de 50 minutos por dia, então um rumo que você anotou ontem à noite não vale hoje.',
    },
    {
      q: 'O que é azimute lunar?',
      a: 'O azimute lunar é o rumo de bússola até a lua, medido no sentido horário a partir do norte: 0° norte, 90° leste, 180° sul e 270° oeste. Com a altura, o ângulo acima do horizonte, ele fixa por completo a posição da lua. Os dois ficam abaixo do mostrador aqui, e o azimute também aparece escrito por extenso, de modo que 214° se lê ainda como sudoeste.',
    },
    {
      q: 'Para que lado devo olhar para ver a lua?',
      a: 'Para onde o mostrador indicar. A agulha aponta ao longo do rumo da lua e o marcador fica no anel naquela direção, então gire até ficar de frente. Veja também a altura: um número negativo significa que ela está abaixo do horizonte e não adianta procurar, e a nota diz quanto falta para ela nascer. No celular, Orientação gira o mostrador junto com você para alinhar o marcador com o topo.',
    },
    {
      q: 'Dá para ver a lua de dia?',
      a: 'Com frequência, sim: a lua passa mais ou menos tanto tempo acima do horizonte de dia quanto de noite. É mais fácil vê-la perto do quarto crescente e do quarto minguante, quando fica alta num céu azul e longe o bastante do sol para se destacar. A lua cheia é a exceção: nasce perto do pôr do sol e se põe perto do nascer, então na prática só é vista à noite.',
    },
    {
      q: 'Funciona no computador e no celular?',
      a: 'Sim, e diferente da página da bússola ela não precisa de sensor nenhum: só de uma localização e de um relógio, e um computador tem os dois. Tudo aqui funciona igual no navegador de um notebook e no de um celular. O único extra exclusivo do celular é Orientação, que usa o magnetômetro para girar o mostrador conforme você se vira; no computador o mostrador fica com o norte acima, o que é perfeitamente usável.',
    },
  ] satisfies FaqItem[],
};
