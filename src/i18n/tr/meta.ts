/**
 * Turkish search and share metadata.
 *
 * Head terms targeted:
 *   online pusula · pusula · dijital pusula · yön bulma
 *   güneşin konumu · güneş açısı · altın saat · gün doğumu · gün batımı
 *   ayın konumu · ay evreleri · ay doğumu · dolunay
 *
 * "Pusula" is the everyday word and carries the volume; "online pusula" is the
 * phrase people actually type, more than the native "çevrimiçi pusula", so the
 * title uses the borrowed form and the description carries both.
 */

import type { AppMeta, PageMeta } from '../en/meta.ts';

export const meta = {
  home: {
    title: 'Online Pusula — Yönünüzü Tarayıcıda Anlık Görün',
    description:
      'Yönünüzü derece cinsinden gösteren ücretsiz online pusula. Manyetik ve gerçek kuzey arasında geçiş yapar, tarayıcıda çalışır. Uygulama yok, kayıt yok.',
    ogTitle: 'Online Pusula',
    appName: 'Online Pusula',
    browserRequirements:
      'JavaScript gerekir. Anlık ölçüm için manyetometresi olan bir cihaz gerekir.',
    featureList: [
      'Manyetik yön, derece ve 16 ana yön olarak',
      'World Magnetic Model sapmasıyla gerçek kuzey',
      'Telefon düz dururken de dik tutulurken de eğim düzeltmeli ölçüm',
      'Ekranda ilerleme halkasıyla rehberli 8 kalibrasyonu',
      'Yüklendikten sonra çevrimdışı çalışır; yön cihazda hesaplanır',
    ],
  } satisfies AppMeta,

  sun: {
    title: 'Güneşin Konumu — Güneş Şu Anda Nerede?',
    description:
      'İstediğiniz konum ve tarih için güneşin yönünü ve yüksekliğini bulun. Azimut ve yükseklik, ayrıca gün doğumu, gün batımı, altın saat ve alacakaranlık saatleri.',
    ogTitle: 'Güneşin Konumu',
    appName: 'Güneşin Konumu',
    browserRequirements: 'JavaScript gerekir.',
    featureList: [
      'Her konum için güneşin azimutu ve yüksekliği',
      'Yalnızca şimdi değil, istediğiniz tarih ve saatte güneşin konumu',
      'Gün doğumu, gün batımı, güneş öğlesi ve gün uzunluğu',
      'Altın saat ile sivil, denizcilik ve astronomik alacakaranlık',
      'Yükseltiye göre düzeltilmiş, yerin kendi saat diliminde saatler',
    ],
  } satisfies AppMeta,

  moon: {
    title: 'Ayın Konumu — Ay Şu Anda Nerede?',
    description:
      'İstediğiniz konum ve tarih için ayın yönünü ve yüksekliğini bulun. Azimut, bu geceki evre ve aydınlanma oranı, ay doğumu, ay batımı ve meridyen geçişi.',
    ogTitle: 'Ayın Konumu',
    appName: 'Ayın Konumu',
    browserRequirements: 'JavaScript gerekir.',
    featureList: [
      'Her konum için ayın azimutu ve yüksekliği',
      'Yalnızca şimdi değil, istediğiniz tarih ve saatte ayın konumu',
      'Evrenin adı, aydınlanma yüzdesi ve ay yaşı',
      'Ay doğumu, ay batımı ve meridyen geçişi',
      'Sonraki dolunay ve yeni ay, dakikası dakikasına',
      'Gözlemcinin yeryüzündeki konumu için toposentrik düzeltme',
    ],
  } satisfies AppMeta,

  about: {
    title: 'Hakkında — Compass Hub',
    description:
      'Compass Hub neden var: ücretsiz tarayıcı pusulalarının çoğu belirli ve doğrulanabilir biçimlerde yanılıyor. Bu üç aracın farkı ne.',
    ogTitle: 'Hakkında',
  } satisfies PageMeta,

  contact: {
    title: 'İletişim — Compass Hub',
    description:
      'Compass Hub ile iletişim: hata bildirimleri, yanlış görünen ölçümler, öneriler. Tek bir e-posta adresi, tek bir kişi okuyor.',
    ogTitle: 'İletişim',
  } satisfies PageMeta,

  privacy: {
    title: 'Gizlilik — Compass Hub',
    description:
      'Compass Hub neyi gönderir, cihazınızda ne kalır ve ne saklanır. Somut olarak: hangi istekler tarayıcıdan çıkar ve nereye gider.',
    ogTitle: 'Gizlilik',
  } satisfies PageMeta,

  terms: {
    title: 'Kullanım Koşulları — Compass Hub',
    description:
      'Compass Hub kullanım koşulları: ücretsiz, olduğu gibi sunulur ve yanılmanın tehlikeli olduğu yerlerde gerçek bir aletin yerini tutmaz.',
    ogTitle: 'Kullanım Koşulları',
  } satisfies PageMeta,

  publisher: 'Compass Hub',
  operatingSystem: 'Android, iOS, iPadOS, Windows, macOS',
};
