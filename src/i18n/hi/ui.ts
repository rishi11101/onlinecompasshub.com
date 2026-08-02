/**
 * Hindi interface copy.
 *
 * Vocabulary decisions:
 *
 * - **"कम्पास"** rather than the native "दिशा सूचक यंत्र". The Sanskritic term
 *   is correct and appears in textbooks; the borrowing is what people say and
 *   type, and this is a tool page, not a glossary. The full term is used once
 *   in the FAQ so the page answers that query too.
 * - **"भौगोलिक उत्तर" / "चुंबकीय उत्तर"** for the north reference.
 * - **"ऊँचाई"** for the angle above the horizon; the technical "उन्नतांश" would
 *   be precise and unread.
 * - **"गोल्डन आवर"** left as the borrowing — Hindi photography writing uses it.
 */

import type { LinkedLine } from '../en/ui.ts';

export const ui = {
  common: {
    brand: 'Compass Hub',
    skipToContent: 'मुख्य सामग्री पर जाएँ',
    toolsNavLabel: 'उपकरण',
    nav: {
      compass: 'कम्पास',
      sun: 'सूर्य',
      moon: 'चंद्रमा',
    },
    footer: {
      tagline:
        'एक कम्पास, और दो पन्ने जो बताते हैं कि सूरज और चाँद कहाँ हैं। कोई ऐप नहीं, कोई साइन-अप नहीं।',
      toolsHeading: 'उपकरण',
      companyHeading: 'जानकारी',
      links: {
        compass: 'कम्पास',
        sun: 'सूर्य की स्थिति',
        moon: 'चंद्रमा की स्थिति',
        about: 'परिचय',
        contact: 'संपर्क',
        privacy: 'गोपनीयता नीति',
        terms: 'उपयोग की शर्तें',
      },
      copyright: '© {year} Compass Hub. मुफ़्त, साइन-अप की ज़रूरत नहीं।',
    },
    faqTitle: 'अक्सर पूछे जाने वाले सवाल',
    languageLabel: 'भाषा',
    lastUpdated: 'अंतिम अपडेट: {date}',
  },

  compass: {
    h1: 'ऑनलाइन कम्पास',
    /** Measured: holds two lines at 360px. */
    subtitle: 'फ़ोन को घुमाएँ और दिशा तुरंत देखें। यह आपके डिवाइस से बाहर नहीं जाती।',
    cardTitle: 'लाइव कम्पास',
    dialTitle: 'मौजूदा दिशा दिखाता कम्पास डायल',
    /**
     * Shown under the card, always. Replaced a figure-8 overlay whose progress
     * ring pretended to measure a calibration no browser reports.
     *
     * Must hold TWO lines at 360px — the dial's height budget in
     * CompassCard.astro reserves exactly that. A longer line pushes the
     * instrument below the fold, so shorten the wording rather than the budget.
     */
    tip: 'रीडिंग गलत लग रही है? फ़ोन को 8 के आकार में घुमाएँ।',
    tipLabel: 'सुझाव:',
    modeLabel: 'उत्तर का आधार',
    modeMagnetic: 'चुंबकीय',
    modeTrue: 'भौगोलिक',
    modalTitle: 'यहाँ कम्पास सेंसर नहीं है',
    modalBody:
      'मैग्नेटोमीटर फ़ोन का हार्डवेयर है: डेस्कटॉप और लैपटॉप में यह नहीं होता, इसलिए ऊपर वाला डायल सिर्फ़ एक डेमो है। फ़ोन पर असली कम्पास खोलने के लिए कोड स्कैन करें।',
    modalSunTitle: 'इसके बजाय सूर्य की स्थिति देखें',
    modalSunNote: 'सूरज की दिशा और सूर्योदय का समय इस डिवाइस पर भी काम करते हैं।',
    modalClose: 'समझ गया',
    faqClose:
      'मुफ़्त, साइन-अप की ज़रूरत नहीं, और Android, iPhone तथा iPad के हर आधुनिक ब्राउज़र में चलता है।',
  },

  sky: {
    locationPlaceholder: 'स्थान चुनें',
    change: 'बदलें',
    zoneWarning:
      'नीचे दिए समय इस जगह के नहीं, आपके डिवाइस के टाइम ज़ोन के हैं। स्थानीय समय देखने के लिए शहर खोजें।',
    searchPlaceholder: 'शहर खोजें, या 35.68, 139.65 चिपकाएँ',
    searchLabel: 'शहर खोजें या निर्देशांक डालें',
    locate: 'मेरा स्थान',
    prevDay: 'पिछला दिन',
    nextDay: 'अगला दिन',
    dateLabel: 'तारीख़',
    today: 'आज',
    now: 'अभी',
    facingGroupLabel: 'डायल की दिशा',
    facingNorthUp: 'उत्तर ऊपर',
    facingDevice: 'दिशा',
    azimuthLabel: 'दिगंश',
  },

  sun: {
    h1: 'सूर्य की स्थिति',
    subtitle: 'किस ओर देखें, सूरज कितना ऊपर है, और आज सूर्योदय-सूर्यास्त कब।',
    cardTitle: 'सूरज की दिशा',
    dialTitle: 'सूरज किस दिशा में है यह दिखाता कम्पास',
    directionOverline: 'सूरज की दिशा',
    timeSliderLabel: 'सूर्य की स्थिति के लिए दिन का समय',
    statsLabel: 'आज के सूर्य समय',
    moreLabel: 'सूर्य के और समय',
    disclaimer:
      'समय आपकी ऊँचाई पर समतल क्षितिज मानकर निकाले गए हैं। पहाड़ और इमारतें आपको दिखने वाले समय को कुछ मिनट आगे-पीछे कर देंगी।',
    stats: {
      altitude: 'ऊँचाई',
      sunrise: 'उदय',
      sunset: 'अस्त',
      noon: 'सौर मध्याह्न',
      peak: 'उच्चतम बिंदु',
      daylength: 'दिन की लंबाई',
      'astro-dawn': 'खगोलीय भोर',
      'nautical-dawn': 'नाविक भोर',
      dawn: 'पहली रोशनी',
      'golden-end': 'सुबह के गोल्डन आवर का अंत',
      'golden-start': 'शाम के गोल्डन आवर की शुरुआत',
      dusk: 'आख़िरी रोशनी',
      'nautical-dusk': 'नाविक गोधूलि',
      'astro-dusk': 'खगोलीय गोधूलि',
    },
    faqClose: {
      before:
        'मुफ़्त, साइन-अप की ज़रूरत नहीं, हर ब्राउज़र में चलता है। अगर आपको सूरज नहीं बल्कि सीधे दिशा चाहिए, तो ',
      link: 'ऑनलाइन कम्पास',
      after: ' आपके फ़ोन का मैग्नेटोमीटर सीधे पढ़ता है।',
    } satisfies LinkedLine,
  },

  moon: {
    h1: 'चंद्रमा की स्थिति',
    subtitle: 'किस ओर देखें, आज रात की कला, और चाँद कब उगेगा और डूबेगा।',
    cardTitle: 'चाँद की दिशा',
    dialTitle: 'चाँद किस दिशा में है यह दिखाता कम्पास',
    directionOverline: 'चाँद की दिशा',
    timeSliderLabel: 'चंद्रमा की स्थिति के लिए दिन का समय',
    statsLabel: 'आज रात के चंद्र समय',
    moreLabel: 'चंद्रमा की और जानकारी',
    disclaimer:
      'पृथ्वी की सतह पर आपकी स्थिति के हिसाब से सुधारा गया है, जो क्षितिज के पास चाँद को एक डिग्री तक खिसका देता है। उदय और अस्त आपकी ऊँचाई पर समतल क्षितिज मानते हैं।',
    stats: {
      altitude: 'ऊँचाई',
      moonrise: 'उदय',
      moonset: 'अस्त',
      transit: 'उच्चतम बिंदु',
      distance: 'दूरी',
      age: 'चंद्र आयु',
      'next-full': 'अगली पूर्णिमा',
      'next-new': 'अगली अमावस्या',
    },
    faqClose: {
      before: 'मुफ़्त, साइन-अप की ज़रूरत नहीं, हर ब्राउज़र में चलता है। दिन में दिशा के लिए ',
      link: 'सूर्य की स्थिति',
      after: ' यही काम सूरज के साथ करती है।',
    } satisfies LinkedLine,
  },

  text: {
    about: {
      heading: 'परिचय',
      intro:
        'Compass Hub तीन छोटे उपकरण हैं: एक कम्पास, और दो पन्ने जो बताते हैं कि सूरज और चाँद कहाँ हैं। यह इसलिए बना क्योंकि मुफ़्त वाले बहुत सारे चुपचाप ग़लत निकलते हैं।',
      updated: null as string | null,
    },
    contact: {
      heading: 'संपर्क',
      intro: 'एक ही पता, और दूसरी ओर मैं हूँ। कोई फ़ॉर्म नहीं, कोई टिकट नंबर नहीं।',
      updated: null as string | null,
    },
    privacy: {
      heading: 'गोपनीयता',
      intro:
        'भरोसा दिलाने वाले पन्ने के बजाय यहाँ ठोस बात: आपके ब्राउज़र से क्या बाहर जाता है, कहाँ जाता है, और पीछे क्या रह जाता है।',
      updated: '31 जुलाई 2026' as string | null,
    },
    terms: {
      heading: 'उपयोग की शर्तें',
      intro:
        'छोटी बात: उपकरण मुफ़्त हैं, जैसे हैं वैसे दिए गए हैं, और आपको इन पर कोई ज़रूरी चीज़ नहीं टिकानी चाहिए।',
      updated: '31 जुलाई 2026' as string | null,
    },
  },
};
