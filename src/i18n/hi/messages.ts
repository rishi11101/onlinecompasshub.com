/**
 * Hindi runtime strings.
 *
 * Register is आप throughout — the polite second person, which is what Hindi
 * web copy uses with a visitor and carries no stiffness.
 *
 * FONT: there is no Devanagari webfont on this site, and deliberately so — a
 * Devanagari cut runs to hundreds of kilobytes and neither family here
 * publishes one. Hindi therefore renders entirely in the reader's system face
 * (Nirmala UI, Noto Sans Devanagari, Kohinoor). That is the same situation
 * Japanese is in, and it is the good outcome: BOTH the display and the body
 * variable fall through to the same system font, so the page is typeset
 * consistently rather than switching face mid-word. No `:lang()` override is
 * needed here, unlike Vietnamese and Turkish.
 */

export const messages = {
  compass: {
    /**
     * Must hold ONE line at 360px, against a measured 294px budget. Devanagari
     * carries marks above and below the baseline, so it costs height rather
     * than width — verified in the browser.
     */
    infoPreview: 'डेमो: कम्पास सेंसर नहीं है।',
    infoBlocked:
      'मोशन सेंसर की अनुमति रोक दी गई है। ब्राउज़र सेटिंग्स में इस साइट को अनुमति दें, फिर कम्पास चालू करें दबाएँ।',
    infoLive: 'चालू',

    ctaEnable: 'कम्पास चालू करें',
    ctaRecalibrate: 'फिर से कैलिब्रेट करें',
    ctaCalibrate: 'कैलिब्रेट करें',
    ctaChecking: 'जाँच हो रही है…',
    locating: 'स्थान खोजा जा रहा है…',

    refTrue: 'भौगोलिक उत्तर',
    refMagnetic: 'चुंबकीय उत्तर',

    calHint: 'चुंबक और धातु से दूर रखें।',
    calHintDone: 'हो गया — इतना काफ़ी है।',
    calHintProgress: 'जारी रखें… {pct}%',
    calibrated: 'कम्पास कैलिब्रेट हो गया।',

    trueNorthFailed: 'यहाँ भौगोलिक उत्तर नहीं निकाला जा सका। चुंबकीय उत्तर दिखाया जा रहा है।',
    locationFailed: 'स्थान उपलब्ध नहीं है। निर्देशांक देखने के लिए स्थान की अनुमति दें।',

    declination: '{v} दिक्पात',
    modalPlace: 'आप {place} में हैं।',
    modalPlaceDeclination: 'आप {place} में हैं। यहाँ चुंबकीय दिक्पात {decl} है।',

    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया',
    selected: 'चुन लिया गया',

    srHeading: '{deg} डिग्री, {cardinal}',
  },

  sky: {
    locating: 'स्थान खोजा जा रहा है…',
    locateFailed: 'आपका स्थान नहीं मिला। अनुमति दें, या शहर का नाम खोजें।',
    recent: 'हाल के',
    searching: 'खोजा जा रहा है…',
    noResults: 'कोई मेल खाता स्थान नहीं मिला।',
    searchFailed: 'खोज उपलब्ध नहीं है। दोबारा कोशिश करें, या निर्देशांक चिपकाएँ।',
    coordsOutOfRange: 'अक्षांश ±90 और देशांतर ±180 के बीच होना चाहिए।',
    startPrompt: 'कोई शहर खोजें, या अपना मौजूदा स्थान इस्तेमाल करें।',
    approximate: 'अनुमानित',
    todayLabel: 'आज',

    facingStarting: 'कम्पास शुरू हो रहा है…',
    facingLive: 'जब तक निशान ऊपर न आ जाए, घूमते रहें।',
    facingBlocked:
      'मोशन सेंसर की अनुमति रोक दी गई है। इस साइट को अनुमति दें, फिर दिशा दोबारा दबाएँ।',
    facingUnsupported: 'इस डिवाइस में कम्पास सेंसर नहीं है।',

    azimuthValue: 'उत्तर से {deg}°',
    /** Short: this lands in a third-width stat cell alongside two others. */
    altitudeBelow: '{v}° नीचे',
    nextDaySuffix: ' +1',
  },

  sun: {
    none: 'नहीं',
    notePolarDay: 'मध्यरात्रि सूर्य — उस दिन सूरज नहीं डूबता।',
    notePolarNight: 'ध्रुवीय रात — उस दिन सूरज नहीं उगता।',

    pinnedAboveWithSunset: 'क्षितिज के ऊपर — उस समय {d} दिन की रोशनी बची है।',
    pinnedAbove: 'उस समय क्षितिज के ऊपर।',
    pinnedBelowWithSunrise: 'क्षितिज के नीचे — सूर्योदय में {d} बाकी है।',
    pinnedBelow: 'उस समय क्षितिज के नीचे।',

    liveBelowWithSunrise: 'क्षितिज के नीचे। सूर्योदय {d} में।',
    liveBelowSet: 'क्षितिज के नीचे — आज सूरज डूब चुका है।',
    liveAboveWithSunset: 'सूर्यास्त {d} में।',
    liveAboveNoSunset: 'आज सूरज दोबारा नहीं डूबेगा।',

    twilightPolarDay: 'सूरज पूरे दिन क्षितिज के ऊपर रहता है, इसलिए बताने को कोई गोधूलि नहीं है।',
    twilightPolarNight: 'सूरज पूरे दिन क्षितिज के नीचे रहता है।',
    twilightNightless:
      'आज रात सूरज क्षितिज से 6° से ज़्यादा नीचे नहीं जाता — यहाँ आज पूरी तरह अँधेरा नहीं होगा।',
  },

  moon: {
    upAllDay: 'पूरे दिन',
    neverUp: 'कभी नहीं',
    noneToday: 'आज नहीं',

    /** The eight phases. अमावस्या and पूर्णिमा are known to every reader. */
    phases: [
      'अमावस्या',
      'वर्धमान अर्धचंद्र',
      'प्रथम चतुर्थांश',
      'वर्धमान उत्तल चंद्र',
      'पूर्णिमा',
      'क्षीयमान उत्तल चंद्र',
      'अंतिम चतुर्थांश',
      'क्षीयमान अर्धचंद्र',
    ],

    phaseLine: '{name} · {pct}% प्रकाशित',
    distance: '{km} किमी',
    age: '{days} दिन',
    transit: '{time} · {alt}°',

    noteNeverUp: 'यहाँ चंद्रमा पूरे दिन क्षितिज के नीचे रहता है।',
    noteAlwaysUp: 'यहाँ चंद्रमा पूरे दिन क्षितिज के ऊपर रहता है।',

    pinnedAboveWithSet: 'क्षितिज के ऊपर — {d} बाद डूबेगा।',
    pinnedAbove: 'उस समय क्षितिज के ऊपर।',
    pinnedBelowWithRise: 'क्षितिज के नीचे — {d} बाद उगेगा।',
    pinnedBelow: 'उस समय क्षितिज के नीचे।',

    liveBelowWithRise: 'क्षितिज के नीचे। चंद्रोदय {d} में।',
    liveBelowSet: 'क्षितिज के नीचे — चंद्रमा डूब चुका है।',
    liveAboveWithSet: 'चंद्रास्त {d} में।',
    liveAbovePhase: '{name}, {pct}% प्रकाशित।',
  },

  /** उत्तर, दक्षिण, पूर्व, पश्चिम — the same initials the dial uses. */
  hemisphere: {
    north: 'उ',
    south: 'द',
    east: 'पू',
    west: 'प',
  },
};
