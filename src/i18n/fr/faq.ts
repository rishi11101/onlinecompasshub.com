/**
 * French FAQ.
 *
 * Figures computed with this site's own libraries. The declination answer is
 * the one that departs most from the English, and for a reason no other locale
 * has had: French is spoken on both sides of an enormous swing in the field.
 * Paris sits at 2,1° east; Québec at 14,9° WEST. Same language, opposite sign,
 * seven times the magnitude — so an answer written for one is useless for the
 * other, and the honest version says so.
 *
 * Interface names match the French buttons exactly (Activer la boussole,
 * Géographique, Autres heures du soleil, Orientation).
 */

import type { FaqItem } from '../../lib/faq.ts';

export const faq = {
  home: [
    {
      q: 'Les boussoles en ligne fonctionnent-elles sur un ordinateur ?',
      a: "Pas vraiment, et celles qui semblent fonctionner vous montrent une animation. Une boussole a besoin d'un magnétomètre, et les ordinateurs de bureau ainsi que la quasi-totalité des portables n'en ont pas — aucun correctif logiciel n'y changera rien, le matériel n'est tout simplement pas là. Cette page le vérifie et affiche le cadran comme une démonstration au lieu de faire semblant. Utilisez plutôt la position du soleil : savoir où est le soleil vous dit déjà dans quelle direction vous regardez.",
    },
    {
      q: 'Puis-je utiliser mon téléphone comme boussole ?',
      a: "Oui. Pratiquement tous les smartphones fabriqués depuis 2010 environ contiennent un magnétomètre — la même puce que lisent la boussole et les cartes déjà installées. Ouvrez cette page sur le téléphone, autorisez l'accès aux capteurs de mouvement quand il le demande, et le cadran suit vos rotations. Sur iPhone et iPad une demande d'autorisation apparaît la première fois, parce qu'iOS protège les capteurs de mouvement ; sur Android cela démarre normalement sans rien demander.",
    },
    {
      q: 'Quelle est la précision d’une boussole numérique ?',
      a: "Un magnétomètre de téléphone calibré et tenu à l'écart des perturbations tombe généralement à quelques degrés près — comparable à une bonne boussole à plaquette. La limite n'est presque jamais le calcul, c'est l'environnement. Du métal, des aimants ou du courant électrique à proximité peuvent décaler une mesure de 10 à 20 degrés, et un téléphone qui n'a pas été calibré depuis longtemps fera pire encore.",
    },
    {
      q: 'Comment calibrer la boussole de mon téléphone ?',
      a: "Déplacez le téléphone lentement en dessinant un 8, en tournant le poignet au passage pour que l'appareil traverse le plus d'orientations possible. C'est ce qui permet au système d'exploitation de recalculer les écarts du magnétomètre. Cette page affiche un guide avec un anneau qui se remplit à mesure que vous couvrez de nouveaux angles, vous voyez donc quand c'est suffisant au lieu d'agiter au hasard. Restez à l'écart du métal et des aimants pendant l'opération.",
    },
    {
      q: 'Comment activer la boussole dans le navigateur ?',
      a: "Sur Android il n'y a rien à activer : la page commence à lire l'orientation de l'appareil dès son chargement. Sur iPhone et iPad, touchez Activer la boussole et choisissez Autoriser dans la demande ; iOS exige ce geste, cela ne peut donc pas se faire automatiquement. Si vous aviez refusé auparavant, la demande ne réapparaîtra pas : effacez l'autorisation pour ce site dans les réglages du navigateur, rechargez, puis touchez de nouveau.",
    },
    {
      q: 'Quelle est la différence entre le nord magnétique et le nord géographique ?',
      a: "Le nord géographique est le pôle, celui de toutes les cartes. Le nord magnétique est l'endroit où convergent les lignes de champ — actuellement dans l'océan Arctique, et il se déplace. L'angle entre les deux s'appelle la déclinaison magnétique, et il dépend entièrement de l'endroit où vous vous trouvez. C'est particulièrement frappant en français, parce que la langue se parle des deux côtés d'un écart énorme : environ 2,1° vers l'est à Paris, 2,8° à Marseille, 3,0° à Genève — mais 13,6° vers l'OUEST à Montréal et 14,9° à Québec. Sens opposé, et sept fois plus grand. Touchez Géographique et le World Magnetic Model corrige tout cela, généralement sans demander votre position.",
    },
    {
      q: 'Cette boussole en ligne est-elle précise ?',
      a: "Elle est aussi précise que le magnétomètre de votre téléphone, ce qui est le plafond de n'importe quelle application de boussole. Ce que cette page ajoute, c'est la compensation d'inclinaison : elle suit à la fois le bord supérieur du téléphone et la direction de l'appareil photo arrière, en fondant de l'un à l'autre, si bien que relever le téléphone pour viser un point lointain n'abîme pas la mesure. Le nord géographique vient du World Magnetic Model pour votre position, pas d'un décalage fixe.",
    },
  ] satisfies FaqItem[],

  sun: [
    {
      q: 'Quelle est la précision d’une boussole solaire ?',
      a: "La position du soleil se prédit à une fraction de degré près, le calcul n'est donc jamais le maillon faible. Votre précision dépend de votre appréciation à l'œil de l'endroit où se trouve le soleil et de la justesse avec laquelle vous vous alignez — en pratique quelques degrés, ce qui bat encore un magnétomètre non calibré à côté d'une voiture. Méfiez-vous autour du midi solaire en été, quand le soleil est haut et que son azimut file le plus vite.",
    },
    {
      q: 'Comment calculer la position du soleil pour une date quelconque ?',
      a: "Utilisez la ligne de date au-dessus du cadran : avancez d'un jour avec les flèches, ou ouvrez le calendrier et choisissez une date. Faites ensuite glisser le curseur d'heure jusqu'au moment voulu. La direction, la hauteur et le repère suivent tous, et les heures de lever, de coucher et de crépuscule du jour se mettent à jour avec. Les deux réglages passent dans l'adresse de la page : la vue est donc un lien que vous pouvez enregistrer ou envoyer.",
    },
    {
      q: 'Qu’est-ce que l’azimut solaire ?',
      a: "L'azimut solaire est le cap du soleil, mesuré dans le sens des aiguilles d'une montre depuis le nord : 0° au nord, 90° à l'est, 180° au sud, 270° à l'ouest. Associé à la hauteur — l'angle au-dessus de l'horizon — il fixe complètement la position du soleil dans le ciel. Les deux figurent ici sous le cadran, et l'azimut est aussi écrit en toutes lettres, si bien que 168° se lit Sud-Sud-Est.",
    },
    {
      q: 'À quelle heure est l’heure dorée ?',
      a: "Ouvrez Autres heures du soleil. L'heure dorée du matin se termine à l'heure qui y figure ; celle du soir commence à l'autre. Les deux sont délimitées par le soleil à 6° au-dessus de l'horizon, cette lumière basse, chaude et aux ombres longues que les photographes désignent ainsi. À Paris elle dure un peu moins d'une heure, et contre toute attente plus longtemps en hiver qu'en été : environ 52 minutes au solstice de juin contre 57 en décembre, parce que le soleil se couche alors plus obliquement et met plus de temps à franchir les mêmes 6°.",
    },
    {
      q: 'Pourquoi la direction du soleil change-t-elle au cours de la journée ?',
      a: "Parce que la Terre tourne. Le soleil se lève à l'est, traverse le ciel et se couche à l'ouest, en passant par le sud vers le midi solaire si vous êtes dans l'hémisphère nord. L'amplitude parcourue dépend de la saison. À Paris le soleil se couche vers 309° au solstice d'été, nettement au nord de l'ouest, et vers 234° au solstice d'hiver — près de 75° d'écart sur l'année. La hauteur suit le même mouvement : 64,6° à midi en juin contre seulement 17,8° en décembre.",
    },
  ] satisfies FaqItem[],

  moon: [
    {
      q: 'Quelle est la précision d’une boussole lunaire ?',
      a: "La position de la lune est calculée ici à une petite fraction de degré près, donc comme pour le soleil la limite c'est vous et non le calcul — comptez quelques degrés en visant à l'œil, et un peu plus sur un croissant fin dont le centre est plus difficile à juger. La lune se lève aussi environ 50 minutes plus tard chaque jour : un cap noté hier soir ne tiendra pas ce soir.",
    },
    {
      q: 'Qu’est-ce que l’azimut lunaire ?',
      a: "L'azimut lunaire est le cap vers la lune, mesuré dans le sens des aiguilles d'une montre depuis le nord — 0° nord, 90° est, 180° sud, 270° ouest. Avec la hauteur, l'angle au-dessus de l'horizon, il fixe complètement la position de la lune. Les deux se trouvent ici sous le cadran, et l'azimut est aussi écrit en toutes lettres, si bien que 214° se lit également Sud-Ouest.",
    },
    {
      q: 'Dans quelle direction regarder pour voir la lune ?',
      a: "Celle qu'indique le cadran. L'aiguille suit l'azimut de la lune et le repère se place sur l'anneau dans cette direction : tournez jusqu'à lui faire face. Regardez aussi la hauteur — un chiffre négatif signifie qu'elle est sous l'horizon et que chercher ne servira à rien, et la note vous dit alors dans combien de temps elle se lève. Sur un téléphone, Orientation fait tourner le cadran avec vous pour que vous puissiez aligner le repère vers le haut.",
    },
    {
      q: 'La lune est-elle visible en journée ?',
      a: "Souvent, oui — la lune passe à peu près autant de temps au-dessus de l'horizon de jour que de nuit. Elle est plus facile à repérer autour du premier et du dernier quartier, quand elle est haute dans un ciel bleu et assez loin du soleil pour se détacher. La pleine lune fait exception : elle se lève vers le coucher du soleil et se couche vers son lever, elle n'est donc visible qu'à la nuit.",
    },
    {
      q: 'Est-ce que cela fonctionne sur ordinateur et sur téléphone ?',
      a: "Oui, et contrairement à la page de la boussole, celle-ci n'a besoin d'aucun capteur — seulement d'un lieu et d'une horloge, et un ordinateur a les deux. Tout fonctionne pareil dans le navigateur d'un portable et sur un téléphone. Le seul supplément réservé au téléphone est Orientation, qui utilise le magnétomètre pour faire tourner le cadran quand vous vous tournez ; sur un ordinateur le nord reste en haut, ce qui est parfaitement utilisable.",
    },
  ] satisfies FaqItem[],
};
