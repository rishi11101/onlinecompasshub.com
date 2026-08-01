/**
 * Spanish FAQ.
 *
 * The questions are queries, not translated sentences: "¿Cómo activo la
 * brújula en el navegador?" is what somebody types, where a literal rendering
 * of "How do I enable my browser's compass?" would not be. The answers carry
 * the same facts and the same numbers as the English — every figure here is
 * the English figure — but they are written rather than converted.
 *
 * Interface names inside the answers match the Spanish buttons exactly
 * (Activar brújula, Geográfico, Más horas del sol, Orientación). An answer
 * that tells someone to press a button labelled something else is worse than
 * no answer.
 */

import type { FaqItem } from '../../lib/faq.ts';

export const faq = {
  home: [
    {
      q: '¿Funcionan las brújulas online en una computadora?',
      a: 'En realidad no, y las que lo aparentan te están mostrando una animación. Una brújula necesita un magnetómetro, y las computadoras de escritorio y prácticamente todos los portátiles no lo llevan: no hay arreglo por software, porque el hardware no está. Esta página lo comprueba y etiqueta la esfera como "lectura de demostración" en lugar de fingir. Usa la Posición del Sol: saber dónde está el sol te dice hacia dónde estás mirando.',
    },
    {
      q: '¿Puedo usar el teléfono como brújula?',
      a: 'Sí. Prácticamente todos los smartphones fabricados desde 2010 llevan un magnetómetro, el mismo chip que leen la brújula y los mapas del sistema. Abre esta página en el teléfono, permite el acceso al movimiento cuando te lo pida y la esfera seguirá tus giros. En iPhone y iPad aparece una petición de permiso la primera vez, porque iOS protege los sensores de movimiento detrás de ella; en Android normalmente arranca sin preguntar nada.',
    },
    {
      q: '¿Qué precisión tiene una brújula digital?',
      a: 'Un magnetómetro de teléfono bien calibrado y lejos de interferencias suele acertar dentro de unos pocos grados, comparable a una brújula de placa decente. El límite casi nunca son las matemáticas, sino lo que tienes alrededor. El metal, los imanes o la corriente eléctrica cercanos pueden desviar una lectura entre 10 y 20 grados, y un teléfono que lleva tiempo sin calibrarse puede ser todavía peor.',
    },
    {
      q: '¿Cómo se calibra una brújula del teléfono?',
      a: 'Mueve el teléfono despacio dibujando un 8, girando la muñeca mientras lo haces para que el aparato pase por tantas orientaciones distintas como sea posible. Eso es lo que permite al sistema operativo recalcular las desviaciones del magnetómetro. Esta página muestra una guía con un anillo que se va llenando conforme cubres ángulos nuevos, así que ves cuándo has hecho suficiente en vez de agitarlo con la esperanza de acertar. Mantente lejos del metal y de los imanes mientras tanto.',
    },
    {
      q: '¿Cómo activo la brújula en el navegador?',
      a: 'En Android no hay nada que activar: la página empieza a leer la orientación del dispositivo en cuanto carga. En iPhone y iPad, pulsa Activar brújula y elige Permitir en el aviso; iOS exige esa pulsación, así que no puede ocurrir de forma automática. Si lo bloqueaste antes el aviso ya no volverá a salir, así que borra el permiso para este sitio en los ajustes del navegador, recarga y vuelve a pulsar.',
    },
    {
      q: '¿Cuál es la diferencia entre el norte magnético y el geográfico?',
      a: 'El norte geográfico es el polo, el norte de todos los mapas. El norte magnético es donde convergen las líneas del campo, ahora mismo en el océano Ártico y desplazándose. El ángulo entre ambos es la declinación magnética y depende de dónde estés parado: apenas un par de grados en España, pero cerca de 9° en Bogotá y más de 10° en Buenos Aires. Cambia a Geográfico y el Modelo Magnético Mundial lo corrige, normalmente sin pedirte la ubicación, porque la declinación varía tan despacio que basta con una posición aproximada.',
    },
    {
      q: '¿Es precisa esta brújula online?',
      a: 'Es tan precisa como el magnetómetro de tu teléfono, que es el techo de cualquier aplicación de brújula. Lo que añade esta página es la compensación por inclinación: sigue a la vez el borde superior del teléfono y hacia dónde apunta la cámara trasera, fundiendo entre ambos, de modo que levantar el teléfono para apuntar a un punto lejano no estropea la lectura. El norte geográfico sale del Modelo Magnético Mundial para tu posición, no de una corrección fija.',
    },
  ] satisfies FaqItem[],

  sun: [
    {
      q: '¿Qué precisión tiene una brújula solar?',
      a: 'La posición del sol es predecible con una fracción de grado, así que las matemáticas nunca son el eslabón débil. Tu precisión depende de calcular a ojo dónde está el sol y de lo bien que te alinees con él: en la práctica unos pocos grados, que aun así supera a un magnetómetro sin calibrar junto a un coche. Ten cuidado alrededor del mediodía solar en verano, cuando el sol está alto y su rumbo cambia más deprisa.',
    },
    {
      q: '¿Cómo calculo la posición del sol en cualquier fecha?',
      a: 'Usa el control de fecha que hay sobre la esfera: avanza día a día con las flechas o abre el calendario y elige uno. Después arrastra el deslizador de hora hasta el momento que quieras. La dirección, la altura y el marcador lo siguen todo, y las horas de amanecer, atardecer y crepúsculo del día se actualizan con ello. Ambos ajustes van a la dirección de la página, así que la vista es un enlace que puedes guardar o enviar.',
    },
    {
      q: '¿Qué es el azimut solar?',
      a: 'El azimut solar —también escrito acimut— es el rumbo de brújula del sol, medido en sentido horario desde el norte: 0° es norte, 90° este, 180° sur y 270° oeste. Junto con la altura, el ángulo sobre el horizonte, fija por completo la posición del sol en el cielo. Aquí aparecen los dos bajo la esfera, y el azimut también escrito en palabras, de modo que 168° se lee como sur-sureste.',
    },
    {
      q: '¿A qué hora es la hora dorada?',
      a: 'Abre Más horas del sol. La hora dorada de la mañana termina a la hora que aparece ahí; la de la tarde empieza en la otra. Ambas las marca el sol al situarse a 6° sobre el horizonte, que es esa luz baja, cálida y de sombras largas a la que los fotógrafos se refieren con el término. La franja dura más cuanto más lejos estés del ecuador: cerca del solsticio de verano en latitudes altas puede alargarse durante horas.',
    },
    {
      q: '¿Por qué cambia la dirección del sol a lo largo del día?',
      a: 'Porque la Tierra gira. El sol sale por el este, cruza el cielo y se pone por el oeste, pasando por el sur alrededor del mediodía solar si estás en el hemisferio norte. Cuánto recorre ese rumbo depende de la estación: unos 180° en los equinoccios, bastante más en verano y menos en invierno. En Madrid se pone hacia el 303° en pleno verano y hacia el 240° en pleno invierno, un giro de más de 60° a lo largo del año.',
    },
  ] satisfies FaqItem[],

  moon: [
    {
      q: '¿Qué precisión tiene una brújula lunar?',
      a: 'La posición de la luna se calcula aquí con una pequeña fracción de grado, así que, igual que con el sol, el límite eres tú y no las matemáticas: cuenta con unos pocos grados apuntando a ojo, y algo peor con una luna en creciente fina, donde cuesta más juzgar dónde está el centro. Además la luna se retrasa unos 50 minutos cada día, así que un rumbo que anotaste anoche no sirve esta noche.',
    },
    {
      q: '¿Qué es el azimut lunar?',
      a: 'El azimut lunar es el rumbo de brújula hacia la luna, medido en sentido horario desde el norte: 0° norte, 90° este, 180° sur y 270° oeste. Con la altura, el ángulo sobre el horizonte, fija por completo la posición de la luna. Los dos están bajo la esfera, y el azimut también aparece escrito en palabras, de modo que 214° se lee además como suroeste.',
    },
    {
      q: '¿Hacia dónde tengo que mirar para ver la luna?',
      a: 'Hacia donde diga la esfera. La aguja apunta a lo largo del rumbo de la luna y el marcador se sitúa en el anillo en esa dirección, así que gira hasta quedar de cara. Mira también la altura: una cifra negativa significa que está bajo el horizonte y por mucho que mires no la verás, y la nota te dice cuánto falta para que salga. En el teléfono, Orientación gira la esfera contigo para que puedas alinear el marcador con la parte de arriba.',
    },
    {
      q: '¿Se puede ver la luna de día?',
      a: 'A menudo sí: la luna pasa más o menos tanto tiempo sobre el horizonte de día como de noche. Es más fácil verla cerca del cuarto creciente y del cuarto menguante, cuando está alta en un cielo azul y lo bastante lejos del sol como para destacar. La luna llena es la excepción: sale cerca del atardecer y se pone cerca del amanecer, así que en la práctica solo se ve de noche.',
    },
    {
      q: '¿Funciona en computadora y en teléfono?',
      a: 'Sí, y a diferencia de la página de la brújula no necesita ningún sensor: solo una ubicación y un reloj, y las dos cosas las tiene una computadora. Todo lo de aquí funciona igual en el navegador de un portátil que en un teléfono. El único extra exclusivo del teléfono es Orientación, que usa el magnetómetro para girar la esfera mientras te mueves; en una computadora la esfera se queda con el norte arriba, que es perfectamente usable.',
    },
  ] satisfies FaqItem[],
};
