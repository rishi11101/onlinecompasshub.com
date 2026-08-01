/**
 * German FAQ.
 *
 * Figures are computed with this site's own libraries for German-speaking
 * locations: declination runs 3–5° EAST across the area (Berlin 5,2°, Wien
 * 5,3°, Zürich 3,6°), and Berlin's sunset azimuth swings 82° across the year —
 * both larger than the English text's UK examples, so the numbers are not
 * interchangeable.
 *
 * "Missweisung" is named once alongside "Deklination" so the page answers
 * either query; the nautical pair rechtweisend/missweisend is mentioned for
 * the same reason.
 *
 * Interface names match the German buttons exactly (Kompass aktivieren,
 * Geografisch, Weitere Sonnenzeiten, Blickrichtung).
 */

import type { FaqItem } from '../../lib/faq.ts';

export const faq = {
  home: [
    {
      q: 'Funktionieren Online-Kompasse am PC?',
      a: 'Eigentlich nicht, und die, bei denen es so aussieht, zeigen dir eine Animation. Ein Kompass braucht ein Magnetometer, und Desktop-Rechner sowie praktisch alle Laptops haben keins – dagegen hilft keine Software, weil die Hardware schlicht fehlt. Diese Seite prüft das und beschriftet die Rose als Demo, statt so zu tun als ob. Nimm stattdessen den Sonnenstand: zu wissen, wo die Sonne steht, sagt dir auch, wohin du blickst.',
    },
    {
      q: 'Kann ich mein Handy als Kompass benutzen?',
      a: 'Ja. Praktisch jedes Smartphone seit etwa 2010 hat ein Magnetometer – denselben Chip, den auch die eingebaute Kompass-App und die Karten auslesen. Öffne diese Seite auf dem Handy, erlaube den Bewegungszugriff, wenn danach gefragt wird, und die Rose folgt deinen Drehungen. Auf iPhone und iPad erscheint beim ersten Mal eine Abfrage, weil iOS die Bewegungssensoren dahinter absichert; Android startet normalerweise ohne Nachfrage.',
    },
    {
      q: 'Wie genau ist ein digitaler Kompass?',
      a: 'Ein kalibriertes Handy-Magnetometer, frei von Störungen gehalten, liegt typischerweise auf wenige Grad genau – vergleichbar mit einem ordentlichen Kartenkompass. Die Grenze ist fast nie die Mathematik, sondern die Umgebung. Metall, Magnete oder Strom in der Nähe können eine Messung um 10 bis 20 Grad verziehen, und ein Handy, das länger nicht kalibriert wurde, kann noch schlechter liegen.',
    },
    {
      q: 'Wie kalibriere ich den Kompass am Handy?',
      a: 'Bewege das Handy langsam in einer liegenden Acht und dreh dabei das Handgelenk mit, damit das Gerät möglichst viele verschiedene Lagen durchläuft. Genau das erlaubt dem Betriebssystem, die Abweichungen des Magnetometers neu zu bestimmen. Diese Seite zeigt dazu eine Anleitung mit einem Ring, der sich füllt, während du neue Winkel abdeckst – so siehst du, wann es reicht, statt hoffnungsvoll zu wedeln. Halte dich dabei von Metall und Magneten fern.',
    },
    {
      q: 'Wie aktiviere ich den Kompass im Browser?',
      a: 'Unter Android gibt es nichts zu aktivieren: Die Seite beginnt beim Laden, die Geräteausrichtung auszulesen. Auf iPhone und iPad tippst du auf Kompass aktivieren und wählst in der Abfrage Erlauben; iOS verlangt dieses Tippen, es kann also nicht automatisch passieren. Hast du zuvor blockiert, erscheint die Abfrage nicht wieder – lösche die Berechtigung für diese Seite in den Browser-Einstellungen, lade neu und tippe erneut.',
    },
    {
      q: 'Was ist der Unterschied zwischen magnetisch und geografisch Nord?',
      a: 'Geografisch Nord ist der Pol, das Norden jeder Karte. Magnetisch Nord ist dort, wo die Feldlinien zusammenlaufen – derzeit im Nordpolarmeer, und wandernd. Der Winkel dazwischen heißt Deklination oder Missweisung, in der Seefahrt spricht man von rechtweisend und missweisend Nord. Er hängt vom Standort ab: im deutschsprachigen Raum sind es aktuell etwa 3 bis 5 Grad nach Osten – rund 5,2° in Berlin, 5,3° in Wien und 3,6° in Zürich. Tippe auf Geografisch, und das World Magnetic Model rechnet das heraus, meist ohne Standortabfrage, weil sich die Deklination langsam genug ändert, dass eine ungefähre Position genügt.',
    },
    {
      q: 'Ist dieser Online-Kompass genau?',
      a: 'Er ist so genau wie das Magnetometer in deinem Handy, und das ist die Obergrenze für jede Kompass-App. Was diese Seite ergänzt, ist die Neigungskompensation: Sie verfolgt gleichzeitig die Oberkante des Handys und die Blickrichtung der Rückkamera und blendet zwischen beiden über, sodass das Anheben des Geräts zum Anpeilen die Messung nicht verdirbt. Geografisch Nord kommt aus dem World Magnetic Model für deine Position, nicht aus einem festen Versatz.',
    },
  ] satisfies FaqItem[],

  sun: [
    {
      q: 'Wie genau ist ein Sonnenkompass?',
      a: 'Der Sonnenstand ist auf Bruchteile eines Grades vorhersagbar, die Mathematik ist hier also nie das schwache Glied. Deine Genauigkeit hängt davon ab, wie gut du die Sonne mit dem Auge einschätzt und wie sauber du dich ausrichtest – in der Praxis wenige Grad, was ein unkalibriertes Magnetometer neben einem Auto immer noch schlägt. Vorsicht rund um den Sonnenmittag im Sommer, wenn die Sonne hoch steht und ihr Azimut am schnellsten wandert.',
    },
    {
      q: 'Wie berechne ich den Sonnenstand für ein beliebiges Datum?',
      a: 'Nutze die Datumszeile über der Rose: mit den Pfeilen einen Tag weiter, oder den Kalender öffnen und ein Datum wählen. Danach ziehst du den Zeitregler auf den gewünschten Moment. Richtung, Höhe und Markierung folgen alle, und die Auf-, Untergangs- und Dämmerungszeiten des Tages aktualisieren sich mit. Beide Einstellungen wandern in die Seitenadresse, die Ansicht ist also ein Link, den du speichern oder verschicken kannst.',
    },
    {
      q: 'Was ist der Azimut der Sonne?',
      a: 'Der Azimut der Sonne ist ihre Kompassrichtung, im Uhrzeigersinn von Norden gemessen: 0° ist Nord, 90° Ost, 180° Süd, 270° West. Zusammen mit der Höhe – dem Winkel über dem Horizont – legt er den Sonnenstand am Himmel vollständig fest. Beide stehen hier unter der Rose, und der Azimut zusätzlich in Worten, sodass 168° als Südsüdost zu lesen ist.',
    },
    {
      q: 'Wann ist die goldene Stunde?',
      a: 'Öffne Weitere Sonnenzeiten. Die goldene Stunde am Morgen endet zu der dort genannten Zeit; die abendliche beginnt zur anderen. Beide werden davon bestimmt, dass die Sonne 6° über dem Horizont steht – jenes tiefe, warme Licht mit langen Schatten, das Fotografen damit meinen. Im deutschsprachigen Raum dauert sie knapp eine Stunde, und entgegen der Erwartung im Winter länger als im Sommer: in Berlin rund 58 Minuten im Juni, aber etwa 66 Minuten im Dezember, weil die Sonne dann flacher auf- und untergeht und länger für dieselben 6° braucht. Erst deutlich weiter nördlich, in Skandinavien oder Island, zieht sich das Fenster um die Sommersonnenwende über Stunden.',
    },
    {
      q: 'Warum ändert sich die Richtung der Sonne im Tagesverlauf?',
      a: 'Weil sich die Erde dreht. Die Sonne geht im Osten auf, wandert über den Himmel und geht im Westen unter, wobei sie auf der Nordhalbkugel um den Sonnenmittag durch Süden zieht. Wie weit der Azimut dabei läuft, hängt von der Jahreszeit ab. In Berlin geht die Sonne zur Sommersonnenwende bei rund 313° unter, deutlich nördlich von Westen, und zur Wintersonnenwende bei rund 231° – eine Schwankung von gut 80° über das Jahr. Auch die Höhe ändert sich drastisch: mittags 61° im Juni gegenüber nur 14° im Dezember.',
    },
  ] satisfies FaqItem[],

  moon: [
    {
      q: 'Wie genau ist ein Mondkompass?',
      a: 'Der Mondstand wird hier auf einen kleinen Bruchteil eines Grades berechnet, wie bei der Sonne bist also du die Grenze und nicht die Mathematik – rechne mit wenigen Grad beim Anpeilen mit dem Auge, und etwas mehr bei einer schmalen Sichel, wo die Mitte schwerer einzuschätzen ist. Der Mond geht außerdem jeden Tag etwa 50 Minuten später auf, eine Richtung von gestern Abend stimmt heute also nicht mehr.',
    },
    {
      q: 'Was ist der Azimut des Mondes?',
      a: 'Der Azimut des Mondes ist die Kompassrichtung zu ihm, im Uhrzeigersinn von Norden gemessen – 0° Nord, 90° Ost, 180° Süd, 270° West. Zusammen mit der Höhe, dem Winkel über dem Horizont, legt er den Mondstand vollständig fest. Beide stehen hier unter der Rose, und der Azimut zusätzlich in Worten, sodass 214° auch als Südwest zu lesen ist.',
    },
    {
      q: 'In welche Richtung muss ich schauen, um den Mond zu sehen?',
      a: 'Dorthin, wohin die Rose zeigt. Der Zeiger folgt dem Azimut des Mondes und die Markierung sitzt am Ring in dieser Richtung, dreh dich also, bis du davor stehst. Sieh auch auf die Höhe: ein negativer Wert heißt, er steht unter dem Horizont und Suchen hilft nicht – die Notiz sagt dir dann, wie lange es bis zum Aufgang dauert. Am Handy dreht Blickrichtung die Rose mit dir, damit du die Markierung nach oben ausrichten kannst.',
    },
    {
      q: 'Ist der Mond auch tagsüber sichtbar?',
      a: 'Oft ja – der Mond steht ungefähr genauso lange bei Tag über dem Horizont wie bei Nacht. Am leichtesten findet man ihn um das erste und letzte Viertel, wenn er hoch am blauen Himmel steht und weit genug von der Sonne entfernt ist, um aufzufallen. Der Vollmond ist die Ausnahme: er geht um Sonnenuntergang auf und um Sonnenaufgang unter, ist also praktisch nur nachts zu sehen.',
    },
    {
      q: 'Funktioniert das am PC und am Handy?',
      a: 'Ja, und anders als die Kompass-Seite braucht das hier überhaupt keinen Sensor – nur einen Ort und eine Uhr, und beides hat ein Rechner. Alles funktioniert im Laptop-Browser genauso wie am Handy. Der einzige Zusatz nur fürs Handy ist Blickrichtung, das über das Magnetometer die Rose mitdreht, während du dich drehst; am Rechner bleibt Norden oben, was völlig brauchbar ist.',
    },
  ] satisfies FaqItem[],
};
