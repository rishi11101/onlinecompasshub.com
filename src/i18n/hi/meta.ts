/**
 * Hindi search and share metadata.
 *
 * Head terms targeted:
 *   ऑनलाइन कम्पास · कम्पास · दिशा सूचक यंत्र · दिशा कैसे पता करें
 *   सूर्य की स्थिति · सूर्योदय सूर्यास्त · गोल्डन आवर
 *   चंद्रमा की स्थिति · चंद्र कला · चंद्रोदय · पूर्णिमा
 *
 * A caveat worth recording: Indian users search for tools like this in English
 * far more often than the population would suggest, so the realistic ceiling
 * for these Devanagari queries is lower than for any other locale here. The
 * copy is written to be genuinely good for whoever does arrive rather than
 * stretched to chase volume that may not exist.
 */

import type { AppMeta, PageMeta } from '../en/meta.ts';

export const meta = {
  home: {
    title: 'ऑनलाइन कम्पास — ब्राउज़र में अपनी दिशा तुरंत देखें',
    description:
      'मुफ़्त ऑनलाइन कम्पास जो आपकी दिशा डिग्री में दिखाता है, चुंबकीय और भौगोलिक उत्तर के बीच बदलता है, और ब्राउज़र में ही चलता है। कोई ऐप नहीं, कोई साइन-अप नहीं।',
    ogTitle: 'ऑनलाइन कम्पास',
    appName: 'ऑनलाइन कम्पास',
    browserRequirements:
      'JavaScript ज़रूरी है। लाइव रीडिंग के लिए मैग्नेटोमीटर वाला डिवाइस चाहिए।',
    featureList: [
      'चुंबकीय दिशा डिग्री में और 16 दिशाओं में',
      'World Magnetic Model के दिक्पात के साथ भौगोलिक उत्तर',
      'फ़ोन सीधा हो या तिरछा, झुकाव-सुधार के साथ रीडिंग',
      'स्क्रीन पर प्रगति दिखाती 8 के आकार वाली कैलिब्रेशन गाइड',
      'एक बार लोड होने के बाद ऑफ़लाइन चलता है; दिशा डिवाइस पर ही निकलती है',
    ],
  } satisfies AppMeta,

  sun: {
    title: 'सूर्य की स्थिति — सूरज अभी कहाँ है?',
    description:
      'किसी भी जगह और तारीख़ के लिए सूरज की दिशा और ऊँचाई जानें। दिगंश और ऊँचाई के साथ सूर्योदय, सूर्यास्त, गोल्डन आवर और गोधूलि के समय।',
    ogTitle: 'सूर्य की स्थिति',
    appName: 'सूर्य की स्थिति',
    browserRequirements: 'JavaScript ज़रूरी है।',
    featureList: [
      'किसी भी जगह के लिए सूरज का दिगंश और ऊँचाई',
      'सिर्फ़ अभी नहीं, किसी भी तारीख़ और समय की सूर्य स्थिति',
      'सूर्योदय, सूर्यास्त, सौर मध्याह्न और दिन की लंबाई',
      'गोल्डन आवर तथा नागरिक, नाविक और खगोलीय गोधूलि',
      'ऊँचाई के हिसाब से सुधरे समय, उसी जगह के टाइम ज़ोन में',
    ],
  } satisfies AppMeta,

  moon: {
    title: 'चंद्रमा की स्थिति — चाँद अभी कहाँ है?',
    description:
      'किसी भी जगह और तारीख़ के लिए चाँद की दिशा और ऊँचाई जानें। दिगंश, आज रात की कला और प्रकाशित हिस्सा, चंद्रोदय, चंद्रास्त और मध्याह्न पारगमन।',
    ogTitle: 'चंद्रमा की स्थिति',
    appName: 'चंद्रमा की स्थिति',
    browserRequirements: 'JavaScript ज़रूरी है।',
    featureList: [
      'किसी भी जगह के लिए चाँद का दिगंश और ऊँचाई',
      'सिर्फ़ अभी नहीं, किसी भी तारीख़ और समय की चंद्र स्थिति',
      'कला का नाम, प्रकाशित प्रतिशत और चंद्र आयु',
      'चंद्रोदय, चंद्रास्त और याम्योत्तर पारगमन',
      'अगली पूर्णिमा और अमावस्या, मिनट तक',
      'पृथ्वी की सतह पर प्रेक्षक की स्थिति के लिए भू-केंद्रीय सुधार',
    ],
  } satisfies AppMeta,

  about: {
    title: 'परिचय — Compass Hub',
    description:
      'Compass Hub क्यों बना: मुफ़्त ब्राउज़र कम्पास ज़्यादातर ठोस और जाँचे जा सकने वाले तरीक़ों से ग़लत होते हैं। ये तीन उपकरण क्या अलग करते हैं।',
    ogTitle: 'परिचय',
  } satisfies PageMeta,

  contact: {
    title: 'संपर्क — Compass Hub',
    description:
      'Compass Hub से संपर्क: गड़बड़ी की सूचना, ग़लत दिखती रीडिंग, सुझाव। एक ईमेल पता, पढ़ने वाला एक ही व्यक्ति।',
    ogTitle: 'संपर्क',
  } satisfies PageMeta,

  privacy: {
    title: 'गोपनीयता — Compass Hub',
    description:
      'Compass Hub क्या भेजता है, आपके डिवाइस पर क्या रहता है, और क्या सहेजा जाता है। ठोस रूप से: कौन-से अनुरोध ब्राउज़र से बाहर जाते हैं और कहाँ जाते हैं।',
    ogTitle: 'गोपनीयता',
  } satisfies PageMeta,

  terms: {
    title: 'उपयोग की शर्तें — Compass Hub',
    description:
      'Compass Hub की उपयोग शर्तें: मुफ़्त, जैसा है वैसा, और जहाँ ग़लती ख़तरनाक हो वहाँ असली उपकरण की जगह नहीं।',
    ogTitle: 'उपयोग की शर्तें',
  } satisfies PageMeta,

  publisher: 'Compass Hub',
  operatingSystem: 'Android, iOS, iPadOS, Windows, macOS',
};
