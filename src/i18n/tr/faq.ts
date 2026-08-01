/**
 * Turkish FAQ.
 *
 * Figures computed with this site's own libraries. Turkey's declination is
 * unusual among the locales here for being both substantial and uniform —
 * 5,5° to 6,7° east from İzmir to Trabzon — which makes it the one country
 * where "about six degrees" is a rule you can actually carry with you. Japan's
 * spread is 4° and France's is fifteen; Turkey's is barely one.
 *
 * Interface names match the Turkish buttons exactly (Pusulayı etkinleştir,
 * Gerçek, Diğer güneş saatleri, Baktığınız yön).
 */

import type { FaqItem } from '../../lib/faq.ts';

export const faq = {
  home: [
    {
      q: 'Online pusulalar bilgisayarda çalışır mı?',
      a: 'Gerçekte çalışmaz, çalışıyor gibi görünenler ise size bir animasyon gösteriyordur. Pusulanın manyetometreye ihtiyacı vardır; masaüstü bilgisayarlarda ve neredeyse tüm dizüstülerde bu donanım yoktur. Donanım olmadığı için yazılımla çözülecek bir şey de yoktur. Bu sayfa bunu denetler ve numara yapmak yerine kadranı demo olarak etiketler. Onun yerine Güneşin Konumu sayfasını kullanın: güneşin nerede olduğunu bilmek, hangi yöne baktığınızı da söyler.',
    },
    {
      q: 'Telefonumu pusula olarak kullanabilir miyim?',
      a: 'Kullanabilirsiniz. Yaklaşık 2010’dan bu yana üretilen hemen her akıllı telefonda manyetometre bulunur — yerleşik pusula ve harita uygulamalarının okuduğu çipin aynısı. Bu sayfayı telefonda açın, sorulduğunda hareket sensörüne erişim izni verin; siz döndükçe kadran da döner. iPhone ve iPad’de ilk seferde bir izin penceresi çıkar, çünkü iOS hareket sensörlerini bunun ardında tutar; Android’de genellikle hiçbir şey sorulmadan başlar.',
    },
    {
      q: 'Dijital pusula ne kadar hassastır?',
      a: 'Kalibre edilmiş ve parazitten uzak tutulan bir telefon manyetometresi genellikle birkaç derece içinde kalır — düzgün bir plakalı pusulayla karşılaştırılabilir. Sınırı belirleyen neredeyse hiçbir zaman hesap değil, çevredir. Yakındaki metal, mıknatıs veya elektrik akımı ölçümü 10 ila 20 derece kaydırabilir; uzun süredir kalibre edilmemiş bir telefon ise daha da kötü olabilir.',
    },
    {
      q: 'Telefonun pusulası nasıl kalibre edilir?',
      a: 'Telefonu yavaşça 8 çizerek hareket ettirin ve bu sırada bileğinizi de çevirin ki cihaz mümkün olduğunca çok farklı konumdan geçsin. İşletim sisteminin manyetometre sapmalarını yeniden hesaplamasını sağlayan şey budur. Bu sayfada, yeni açıları kapsadıkça dolan bir halka gösteren bir rehber var; böylece umutla sallamak yerine ne zaman yeterli olduğunu görürsünüz. Bu sırada metal ve mıknatıslardan uzak durun.',
    },
    {
      q: 'Tarayıcıda pusula nasıl etkinleştirilir?',
      a: 'Android’de etkinleştirilecek bir şey yok: sayfa yüklenir yüklenmez cihazın yönünü okumaya başlar. iPhone ve iPad’de Pusulayı etkinleştir düğmesine dokunun ve çıkan pencerede İzin Ver’i seçin; iOS bu dokunuşu zorunlu tuttuğu için işlem kendiliğinden gerçekleşemez. Daha önce engellediyseniz pencere bir daha çıkmaz; tarayıcı ayarlarından bu sitenin iznini silin, sayfayı yenileyin ve yeniden dokunun.',
    },
    {
      q: 'Manyetik kuzey ile gerçek kuzey arasındaki fark nedir?',
      a: 'Gerçek kuzey coğrafi kutuptur, yani her haritadaki kuzeydir. Manyetik kuzey ise alan çizgilerinin toplandığı yerdir — şu anda Kuzey Buz Denizi’nde ve sürekli kayıyor. İkisi arasındaki açıya manyetik sapma denir. Türkiye’de bu değer hem küçümsenmeyecek kadar büyük hem de şaşırtıcı biçimde her yerde aynı: İzmir ve Antalya’da yaklaşık 5,5°, İstanbul’da 6,1°, Ankara’da 6,2°, Trabzon’da 6,7° — hepsi doğu yönünde. Yani ülkenin bir ucundan diğerine fark bir dereceyi ancak buluyor; Fransızca konuşulan coğrafyada bu fark on beş dereceyi geçiyor. Gerçek düğmesine dokunduğunuzda World Magnetic Model bunu düzeltir, üstelik çoğu zaman konumunuzu sormadan.',
    },
    {
      q: 'Bu online pusula hassas mı?',
      a: 'Telefonunuzun manyetometresi kadar hassas, ki bu da her pusula uygulamasının tavanıdır. Bu sayfanın eklediği şey eğim düzeltmesidir: telefonun üst kenarının baktığı yönü ve arka kameranın baktığı yönü aynı anda izler, aralarında yumuşak geçiş yapar. Böylece uzaktaki bir noktayı nişanlamak için telefonu kaldırmanız ölçümü bozmaz. Gerçek kuzey, sabit bir kaydırma değeriyle değil, bulunduğunuz konum için World Magnetic Model’den gelir.',
    },
  ] satisfies FaqItem[],

  sun: [
    {
      q: 'Güneşle yön bulmak ne kadar hassastır?',
      a: 'Güneşin konumu derecenin küçük bir kesri kadar hassaslıkla öngörülebilir, yani zayıf halka asla hesap değildir. Hassasiyetiniz, güneşin yerini gözle kestirmenize ve kendinizi ne kadar düzgün hizaladığınıza bağlıdır — pratikte birkaç derece, ki bu bile bir arabanın yanındaki kalibre edilmemiş manyetometreden iyidir. Yazın güneş öğlesi civarında dikkatli olun; güneş yükseldiğinde azimutu en hızlı değişir.',
    },
    {
      q: 'İstediğim tarih için güneşin konumunu nasıl hesaplarım?',
      a: 'Kadranın üstündeki tarih satırını kullanın: oklarla günü tek tek ilerletin ya da takvimi açıp bir tarih seçin. Ardından saat kaydırıcısını istediğiniz ana getirin. Yön, yükseklik ve işaret hepsi buna göre değişir; o günün doğuş, batış ve alacakaranlık saatleri de güncellenir. Her iki ayar da sayfa adresine yazılır, yani gördüğünüz görünüm kaydedip gönderebileceğiniz bir bağlantıdır.',
    },
    {
      q: 'Güneşin azimutu nedir?',
      a: 'Güneşin azimutu, kuzeyden saat yönünde ölçülen pusula yönüdür: 0° kuzey, 90° doğu, 180° güney, 270° batı. Ufuktan yükseklikle birleştiğinde güneşin gökyüzündeki yerini tümüyle belirler. Burada ikisi de kadranın altında görünür ve azimut ayrıca yazıyla da verilir, böylece 168° Güney-güneydoğu diye okunur.',
    },
    {
      q: 'Altın saat ne zaman?',
      a: 'Diğer güneş saatleri bölümünü açın. Sabahın altın saati orada yazan saatte biter; akşamınki diğerinde başlar. İkisini de güneşin ufkun 6° üzerinde bulunması belirler; fotoğrafçıların o alçak, sıcak ve uzun gölgeli ışıkla kastettiği aralık budur. İstanbul’da yaklaşık kırk dakika sürer ve beklenenin aksine kışın biraz daha uzundur: haziran gündönümünde 43 dakika, aralıkta 45. Kışın güneş daha yatık battığı için aynı 6 dereceyi geçmesi daha uzun sürer.',
    },
    {
      q: 'Güneşin yönü gün içinde neden değişir?',
      a: 'Dünya döndüğü için. Güneş doğudan doğar, gökyüzünü kat eder ve batıdan batar; kuzey yarımkürede olduğumuz için güneş öğlesi civarında güneyden geçer. Azimutun kat ettiği yol mevsime bağlıdır. İstanbul’da güneş yaz gündönümünde yaklaşık 303°, kış gündönümünde yaklaşık 239° yönünde batar — yıl içinde 64 dereceye yakın bir salınım. Yükseklik de aynı ölçüde değişir: haziranda öğlen 72,4°, aralıkta yalnızca 25,6°.',
    },
  ] satisfies FaqItem[],

  moon: [
    {
      q: 'Ayla yön bulmak ne kadar hassastır?',
      a: 'Ayın konumu burada derecenin çok küçük bir kesrine kadar hesaplanır, dolayısıyla güneşte olduğu gibi sınır hesap değil sizsiniz — gözle nişanlarken birkaç derece, merkezini kestirmenin zorlaştığı ince hilalde biraz daha fazla bekleyin. Ay ayrıca her gün yaklaşık 50 dakika geç doğar, yani dün akşam not ettiğiniz yön bu akşam tutmaz.',
    },
    {
      q: 'Ayın azimutu nedir?',
      a: 'Ayın azimutu, kuzeyden saat yönünde ölçülen, aya doğru olan pusula yönüdür — 0° kuzey, 90° doğu, 180° güney, 270° batı. Ufuktan yükseklikle birlikte ayın konumunu tümüyle belirler. İkisi de burada kadranın altındadır ve azimut ayrıca yazıyla verilir, böylece 214° aynı zamanda Güneybatı diye okunur.',
    },
    {
      q: 'Ayı görmek için hangi yöne bakmalıyım?',
      a: 'Kadranın gösterdiği yöne. İbre ayın azimutu boyunca uzanır ve işaret halkanın o yönündeki noktasına oturur; karşınıza alana kadar dönün. Yüksekliğe de bakın — eksi bir değer ayın ufkun altında olduğu anlamına gelir ve ne kadar bakarsanız bakın göremezsiniz; not satırı o zaman doğuşuna ne kadar kaldığını söyler. Telefonda Baktığınız yön seçeneği kadranı sizinle birlikte döndürür, böylece işareti yukarı hizalamanız yeter.',
    },
    {
      q: 'Ay gündüz de görünür mü?',
      a: 'Çoğu zaman evet — ay ufkun üstünde gündüz de gece kadar zaman geçirir. En kolay ilk ve son dördün civarında fark edilir; mavi gökyüzünde yüksekte durur ve güneşten yeterince uzak olduğu için göze çarpar. Dolunay istisnadır: gün batımına yakın doğar, gün doğumuna yakın batar, dolayısıyla pratikte yalnızca geceleri görülür.',
    },
    {
      q: 'Bu sayfa hem bilgisayarda hem telefonda çalışır mı?',
      a: 'Evet, ve pusula sayfasının aksine burada hiçbir sensöre gerek yok — yalnızca bir konum ve bir saat gerekiyor, ikisi de bilgisayarda var. Buradaki her şey dizüstü tarayıcısında da telefonda da aynı şekilde çalışır. Yalnızca telefona özel olan tek ek, manyetometreyi kullanarak siz döndükçe kadranı çeviren Baktığınız yön seçeneğidir; bilgisayarda kadran kuzey yukarıda kalır, ki bu da gayet kullanışlıdır.',
    },
  ] satisfies FaqItem[],
};
