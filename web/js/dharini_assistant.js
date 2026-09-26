/**
 * DHARTI - NICCI (NIC Chat Interface) & Dharini AI Assistant
 * Official National Informatics Centre & MoRTH AI Government Assistant.
 *
 * Features:
 * - Authentic NICCI UI with "NEED HELP? ASK NICCI" pill callout
 * - Splash Screen with State Emblem of India and name onboarding
 * - Full Voice Narration (Text-To-Speech) — Indian-English voice with per-language support
 * - Speech Recognition (Microphone Speech-To-Text) synced to selected language
 * - Language Selector: English (en-IN), हिन्दी (hi-IN), ਪੰਜਾਬੀ (pa-IN),
 *                      தமிழ் (ta-IN), मराठी (mr-IN), తెలుగు (te-IN)
 * - Millisecond timestamps (HH:mm:ss:SSS) & official circular avatar
 * - Sub-toolbar (Speaker, Lang Picker, Clear, Minimize, Maximize, External)
 * - Deep integration with DHARTI 5-corridor control plane, DGPS proofs,
 *   court stays, and PCI simulator
 */

/* ─── Language Configuration ─────────────────────────────────────────────── */
const NICCI_LANGUAGES = {
  'en-IN': {
    label: 'English',
    flag:  '🇮🇳',
    langPrompt: '1. Select Your Language / भाषा चुनें',
    namePrompt: '2. Officer Name & Designation',
    splashSubtitle: 'National Land Acquisition & Infrastructure Control Plane AI',
    greeting: (name) => `Namaskaar ${name}! This is NICCI, your digital assistant for the DHARTI Land Acquisition Control Plane. How can I help you?`,
    welcome1: (name) => `Namaskaar ${name}`,
    welcome2: () => `This is <strong>NICCI</strong>, your digital assistant for any query related to Open Government Data and the DHARTI National Land Acquisition Control Plane.`,
    welcome3: () => `What can I do for you today?`,
    placeholder: 'Ask NICCI about land bottlenecks, stays, geotags…',
    chips: [
      { q: 'Why is Bengaluru-Chennai corridor blocked?',     label: '🎯 Why is NE-7 blocked?' },
      { q: 'Show me geotagged proof with GPS coordinates',   label: '📍 Geotagged Proof & GPS' },
      { q: 'What is the legal court stay status?',           label: '⚖️ Court Stay Orders' },
      { q: 'Audit SIA vulnerable families and census',       label: '👥 SIA Vulnerable Families' },
      { q: 'Search corridors in Gujarat and Punjab',         label: '🔍 Search Corridors (NE-4, NE-5)' },
    ],
    voiceOn:  'Voice narration activated. I will speak my answers aloud.',
    namePlaceholder: 'e.g. Collector Sharma / Executive Engineer',
    startBtn: 'Start Assistant →',
  },
  'hi-IN': {
    label: 'हिन्दी',
    flag:  '🇮🇳',
    langPrompt: '1. भाषा का चयन करें (Choose Language)',
    namePrompt: '2. अधिकारी का नाम एवं पद दर्ज करें',
    splashSubtitle: 'राष्ट्रीय भूमि अधिग्रहण एवं आधारभूत संरचना नियंत्रण कक्ष AI',
    greeting: (name) => `नमस्कार ${name}! मैं निक़्क़ी हूँ, धरती राष्ट्रीय भूमि अधिग्रहण कंट्रोल प्लेन की डिजिटल सहायक। आपकी क्या सेवा करूँ?`,
    welcome1: (name) => `नमस्कार ${name}`,
    welcome2: () => `मैं <strong>NICCI</strong> हूँ, DHARTI राष्ट्रीय भूमि अधिग्रहण नियंत्रण केन्द्र की डिजिटल सहायक।`,
    welcome3: () => `आज मैं आपकी किस विषय में मदद कर सकती हूँ?`,
    placeholder: 'NICCI से पूछें – भूमि, जमीन, रुकावट, कोर्ट स्टे…',
    chips: [
      { q: 'बेंगलुरु-चेन्नई कॉरिडोर क्यों रुका है?',    label: '🎯 NE-7 क्यों रुका?' },
      { q: 'GPS जियोटैग प्रमाण दिखाएं',                   label: '📍 जियोटैग प्रमाण' },
      { q: 'न्यायालय स्टे आदेश की स्थिति क्या है?',       label: '⚖️ कोर्ट स्टे' },
      { q: 'SIA असुरक्षित परिवारों की जाँच करें',         label: '👥 SIA परिवार' },
      { q: 'गुजरात और पंजाब में कॉरिडोर खोजें',           label: '🔍 कॉरिडोर खोज' },
    ],
    voiceOn:  'वॉइस नैरेशन सक्रिय। मैं अपने उत्तर बोलकर दूँगी।',
    namePlaceholder: 'उदा. कलेक्टर शर्मा / अधिशासी अभियंता',
    startBtn: 'सहायक शुरू करें →',
  },
  'pa-IN': {
    label: 'ਪੰਜਾਬੀ',
    flag:  '🇮🇳',
    langPrompt: '1. ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ (Choose Language)',
    namePrompt: '2. ਅਧਿਕਾਰੀ ਦਾ ਨਾਮ ਅਤੇ ਅਹੁਦਾ ਦਰਜ ਕਰੋ',
    splashSubtitle: 'ਰਾਸ਼ਟਰੀ ਜ਼ਮੀਨ ਪ੍ਰਾਪਤੀ ਕੰਟਰੋਲ ਪਲੇਨ ਏ ਆਈ ਸਹਾਇਕ',
    greeting: (name) => `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${name}! ਮੈਂ ਨਿੱਕੀ ਹਾਂ, ਧਰਤੀ ਜ਼ਮੀਨ ਪ੍ਰਾਪਤੀ ਸਹਾਇਕ। ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰਾਂ?`,
    welcome1: (name) => `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${name}`,
    welcome2: () => `ਮੈਂ <strong>NICCI</strong> ਹਾਂ, DHARTI ਰਾਸ਼ਟਰੀ ਜ਼ਮੀਨ ਪ੍ਰਾਪਤੀ ਕੰਟਰੋਲ ਪਲੇਨ ਦੀ ਡਿਜੀਟਲ ਸਹਾਇਕ।`,
    welcome3: () => `ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਸ ਵਿਸ਼ੇ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦੀ ਹਾਂ?`,
    placeholder: 'NICCI ਤੋਂ ਪੁੱਛੋ – ਜ਼ਮੀਨ, ਰੁਕਾਵਟ, ਕੋਰਟ ਸਟੇ…',
    chips: [
      { q: 'ਬੈਂਗਲੁਰੂ-ਚੇਨਈ ਕੌਰੀਡੋਰ ਕਿਉਂ ਰੁਕਿਆ ਹੈ?',  label: '🎯 NE-7 ਕਿਉਂ ਰੁਕਿਆ?' },
      { q: 'GPS ਜੀਓਟੈਗ ਸਬੂਤ ਦਿਖਾਓ',                  label: '📍 ਜੀਓਟੈਗ ਸਬੂਤ' },
      { q: 'ਕੋਰਟ ਸਟੇ ਦੀ ਸਥਿਤੀ ਕੀ ਹੈ?',                label: '⚖️ ਕੋਰਟ ਸਟੇ' },
      { q: 'SIA ਅਸੁਰੱਖਿਅਤ ਪਰਿਵਾਰਾਂ ਦੀ ਜਾਂਚ ਕਰੋ',      label: '👥 SIA ਪਰਿਵਾਰ' },
      { q: 'ਗੁਜਰਾਤ ਅਤੇ ਪੰਜਾਬ ਵਿੱਚ ਕੌਰੀਡੋਰ ਲੱਭੋ',       label: '🔍 ਕੌਰੀਡੋਰ ਖੋਜ' },
    ],
    voiceOn:  'ਆਵਾਜ਼ ਨੈਰੇਸ਼ਨ ਚਾਲੂ। ਮੈਂ ਬੋਲ ਕੇ ਜਵਾਬ ਦੇਵਾਂਗੀ।',
    namePlaceholder: 'ਜਿਵੇਂ ਕੁਲੈਕਟਰ ਸ਼ਰਮਾ / ਕਾਰਜਕਾਰੀ ਇੰਜੀਨੀਅਰ',
    startBtn: 'ਸਹਾਇਕ ਸ਼ੁਰੂ ਕਰੋ →',
  },
  'ta-IN': {
    label: 'தமிழ்',
    flag:  '🇮🇳',
    langPrompt: '1. மொழியைத் தேர்ந்தெடுக்கவும்',
    namePrompt: '2. அதிகாரி பெயர் மற்றும் பதவியை உள்ளிடவும்',
    splashSubtitle: 'தேசிய நில கையகப்படுத்தல் கட்டுப்பாட்டு மையம் AI',
    greeting: (name) => `வணக்கம் ${name}! நான் நிக்கி, தர்த்தி நில கையகப்படுத்தல் கட்டுப்பாட்டு மையத்தின் உதவியாளர். உங்களுக்கு எப்படி உதவலாம்?`,
    welcome1: (name) => `வணக்கம் ${name}`,
    welcome2: () => `நான் <strong>NICCI</strong>, DHARTI தேசிய நில கையகப்படுத்தல் கட்டுப்பாட்டு மையத்தின் டிஜிட்டல் உதவியாளர்.`,
    welcome3: () => `இன்று நான் உங்களுக்கு எவ்வாறு உதவலாம்?`,
    placeholder: 'NICCI-யிடம் கேளுங்கள் – நிலம், தடை, நீதிமன்ற உத்தரவு…',
    chips: [
      { q: 'பெங்களூரு-சென்னை நெடுஞ்சாலை ஏன் நிறுத்தப்பட்டது?', label: '🎯 NE-7 ஏன் நிறுத்தம்?' },
      { q: 'GPS ஜியோடேக் சான்று காட்டுங்கள்',                      label: '📍 ஜியோடேக் சான்று' },
      { q: 'நீதிமன்ற தடை நிலை என்ன?',                              label: '⚖️ நீதிமன்ற தடை' },
      { q: 'SIA குடும்பங்கள் ஆய்வு',                                label: '👥 SIA குடும்பங்கள்' },
      { q: 'குஜராத் மற்றும் பஞ்சாபில் நெடுஞ்சாலை தேடு',          label: '🔍 நெடுஞ்சாலை தேடல்' },
    ],
    voiceOn:  'குரல் இயக்கப்பட்டது. நான் பதில்களை சத்தமாகச் சொல்வேன்.',
    namePlaceholder: 'எ.கா. ஆட்சியர் சர்மா / நிர்வாக பொறியாளர்',
    startBtn: 'உதவியாளரைத் தொடங்கு →',
  },
  'mr-IN': {
    label: 'मराठी',
    flag:  '🇮🇳',
    langPrompt: '1. भाषा निवडा (Choose Language)',
    namePrompt: '2. अधिकाऱ्याचे नाव व पद प्रविष्ट करा',
    splashSubtitle: 'राष्ट्रीय भूमी संपादन नियंत्रण केंद्र AI सहाय्यक',
    greeting: (name) => `नमस्कार ${name}! मी निक्की आहे, धरती राष्ट्रीय भूमी संपादन नियंत्रण केंद्राची डिजिटल सहाय्यक. मी तुमची कशी मदत करू?`,
    welcome1: (name) => `नमस्कार ${name}`,
    welcome2: () => `मी <strong>NICCI</strong> आहे, DHARTI राष्ट्रीय भूमी संपादन नियंत्रण केंद्राची डिजिटल सहाय्यक.`,
    welcome3: () => `आज मी तुमची कोणत्या विषयावर मदत करू?`,
    placeholder: 'NICCI ला विचारा – जमीन, अडथळे, कोर्ट स्टे…',
    chips: [
      { q: 'बेंगळुरू-चेन्नई कॉरिडॉर का थांबला?',         label: '🎯 NE-7 का थांबला?' },
      { q: 'GPS जिओटॅग पुरावा दाखवा',                     label: '📍 जिओटॅग पुरावा' },
      { q: 'न्यायालय स्टे आदेशाची स्थिती काय आहे?',       label: '⚖️ कोर्ट स्टे' },
      { q: 'SIA असुरक्षित कुटुंबांचे ऑडिट करा',           label: '👥 SIA कुटुंब' },
      { q: 'गुजरात आणि पंजाबमधील कॉरिडॉर शोधा',          label: '🔍 कॉरिडॉर शोध' },
    ],
    voiceOn:  'व्हॉइस नॅरेशन सुरू. मी माझ्या उत्तरे बोलेन.',
    namePlaceholder: 'उदा. जिल्हाधिकारी शर्मा / कार्यकारी अभियंता',
    startBtn: 'सहाय्यक सुरू करा →',
  },
  'te-IN': {
    label: 'తెలుగు',
    flag:  '🇮🇳',
    langPrompt: '1. మీ భాషను ఎంచుకోండి (Choose Language)',
    namePrompt: '2. అధికారి పేరు మరియు హోదా నమోదు చేయండి',
    splashSubtitle: 'జాతీయ భూ సేకరణ నియంత్రణ కేంద్రం AI సహాయకురాలు',
    greeting: (name) => `నమస్కారం ${name}! నేను నిక్కి, ధర్తి జాతీయ భూ సేకరణ నియంత్రణ కేంద్రం డిజిటల్ సహాయకురాలను. మీకు ఎలా సహాయపడగలను?`,
    welcome1: (name) => `నమస్కారం ${name}`,
    welcome2: () => `నేను <strong>NICCI</strong>, DHARTI జాతీయ భూ సేకరణ నియంత్రణ కేంద్రం డిజిటల్ సహాయకురాలను.`,
    welcome3: () => `ఈ రోజు నేను మీకు ఎలా సహాయపడగలను?`,
    placeholder: 'NICCI ని అడగండి – భూమి, అడ్డంకులు, కోర్టు స్టే…',
    chips: [
      { q: 'బెంగళూరు-చెన్నై కారిడార్ ఎందుకు ఆగింది?',   label: '🎯 NE-7 ఎందుకు ఆగింది?' },
      { q: 'GPS జియోటాగ్ ప్రమాణం చూపించు',               label: '📍 జియోటాగ్ ప్రమాణం' },
      { q: 'కోర్టు స్టే ఆర్డర్ స్థితి ఏమిటి?',           label: '⚖️ కోర్టు స్టే' },
      { q: 'SIA హాని గ్రస్తుల ఆడిట్',                    label: '👥 SIA కుటుంబాలు' },
      { q: 'గుజరాత్ మరియు పంజాబ్‌లో కారిడార్లు వెతకండి', label: '🔍 కారిడార్ శోధన' },
    ],
    voiceOn:  'వాయిస్ నేరేషన్ ప్రారంభమైంది. నేను సమాధానాలు పోలుస్తాను.',
    namePlaceholder: 'ఉదా. కలెక్టర్ శర్మ / ఎగ్జిక్యూటివ్ ఇంజనీర్',
    startBtn: 'సహాయకురాలిని ప్రారంభించు →',
  },
};

/* ─── Phonetic Normalization for Natural Speech across Indian Languages ────── */
function phoneticNormalize(text, lang) {
  if (!text) return '';
  let clean = text
    .replace(/[*_#`[\]()]/g, ' ')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/<[^>]*>/g, ' ');

  if (lang === 'hi-IN') {
    clean = clean
      .replace(/₹\s*([\d.]+)\s*(Cr|crore)?/gi, '$1 करोड़ रुपये')
      .replace(/₹\s*([\d.]+)\s*(L|lakh)?/gi, '$1 लाख रुपये')
      .replace(/₹/g, 'रुपये ')
      .replace(/Ha\b/gi, 'हेक्टेयर')
      .replace(/km\b/gi, 'किलोमीटर')
      .replace(/\bNE-7\b/gi, 'एन ई सात एक्सप्रेसवे')
      .replace(/\bNE-4\b/gi, 'एन ई चार')
      .replace(/\bNE-5\b/gi, 'एन ई पांच')
      .replace(/\bNE-2\b/gi, 'एन ई दो')
      .replace(/\bNH-319B\b/gi, 'एन एच 319 बी')
      .replace(/\bNHAI\b/gi, 'एन एच ए आई')
      .replace(/\bPCI\b/gi, 'पी सी आई')
      .replace(/\bMoRTH\b/gi, 'सड़क परिवहन मंत्रालय')
      .replace(/\bNICCI\b/gi, 'निक़्क़ी')
      .replace(/\bDHARTI\b/gi, 'धरती')
      .replace(/\bWP\s*(\d+)\/(\d+)/gi, 'रिट याचिका संख्या $1 बटा $2')
      .replace(/\bP-118\b/gi, 'पार्सल पी 118')
      .replace(/\bP-(\d+)\b/gi, 'पार्सल पी $1')
      .replace(/\bRFCTLARR\b/gi, 'भूमि अधिग्रहण कानून')
      .replace(/\bDGPS\b/gi, 'डी जी पी एस')
      .replace(/\bCALA\b/gi, 'सक्षम प्राधिकारी काला');
  } else if (lang === 'pa-IN') {
    // ── Gurmukhi → Roman phonetic transliteration ──
    // Windows has only en-US voices; we must transliterate all Gurmukhi so
    // the English TTS engine can speak Punjabi text correctly and fully.

    // 1. Full phrase replacements (most specific first)
    const gurmukhiPhrases = [
      // Greetings & NICCI identity
      ['ਸਤ ਸ੍ਰੀ ਅਕਾਲ', 'Sat Sri Akaal'],
      ['ਮੈਂ ਨਿੱਕੀ ਹਾਂ', 'Main Nikki haan'],
      ['ਮੈਂ NICCI ਹਾਂ', 'Main Nikki haan'],
      ['ਧਰਤੀ ਜ਼ਮੀਨ ਪ੍ਰਾਪਤੀ ਸਹਾਇਕ', 'Dharti zameen praapti sahaaik'],
      ['ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰਾਂ', 'Tuhadi kiven madad karaan'],
      ['ਮੈਂ ਬੋਲ ਕੇ ਜਵਾਬ ਦੇਵਾਂਗੀ', 'Main bol ke jawaab devaan gi'],
      ['ਆਵਾਜ਼ ਨੈਰੇਸ਼ਨ ਚਾਲੂ', 'Aawaaz narration chaalu'],
      // Welcome messages
      ['ਰਾਸ਼ਟਰੀ ਜ਼ਮੀਨ ਪ੍ਰਾਪਤੀ ਕੰਟਰੋਲ ਪਲੇਨ ਏ ਆਈ ਸਹਾਇਕ', 'Rashtriya zameen praapti control plane AI sahaaik'],
      ['DHARTI ਰਾਸ਼ਟਰੀ ਜ਼ਮੀਨ ਪ੍ਰਾਪਤੀ ਕੰਟਰੋਲ ਪਲੇਨ ਦੀ ਡਿਜੀਟਲ ਸਹਾਇਕ', 'Dharti Rashtriya zameen praapti control plane di digital sahaaik'],
      ['ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਸ ਵਿਸ਼ੇ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦੀ ਹਾਂ', 'Aaj main tuhadi kis vishe vich madad kar sakdi haan'],
      // Chip labels & questions
      ['ਬੈਂਗਲੁਰੂ-ਚੇਨਈ ਕੌਰੀਡੋਰ ਕਿਉਂ ਰੁਕਿਆ ਹੈ', 'Bengaluru Chennai corridor kiyun rukia hai'],
      ['GPS ਜੀਓਟੈਗ ਸਬੂਤ ਦਿਖਾਓ', 'GPS geotag saboot dikhaao'],
      ['ਕੋਰਟ ਸਟੇ ਦੀ ਸਥਿਤੀ ਕੀ ਹੈ', 'court stay di sthiti ki hai'],
      ['SIA ਅਸੁਰੱਖਿਅਤ ਪਰਿਵਾਰਾਂ ਦੀ ਜਾਂਚ ਕਰੋ', 'SIA asurakhit parivaaraan di jaanch karo'],
      ['ਗੁਜਰਾਤ ਅਤੇ ਪੰਜਾਬ ਵਿੱਚ ਕੌਰੀਡੋਰ ਲੱਭੋ', 'Gujarat ate Punjab vich corridor labho'],
      // Common domain words
      ['ਕਰੋੜ ਰੁਪਏ', 'crore rupaye'],
      ['ਕਰੋੜ', 'crore'],
      ['ਰੁਪਏ', 'rupaye'],
      ['ਕਿਲੋਮੀਟਰ', 'kilometre'],
      ['ਕੌਰੀਡੋਰ', 'corridor'],
      ['ਜ਼ਮੀਨ', 'zameen'],
      ['ਪ੍ਰਾਪਤੀ', 'praapti'],
      ['ਸਹਾਇਕ', 'sahaaik'],
      ['ਭੂਮੀ', 'bhoomi'],
      ['ਅਧਿਗ੍ਰਹਿਣ', 'adhigrahan'],
      ['ਅਦਾਲਤ', 'adalat'],
      ['ਸਟੇ', 'stay'],
      ['ਮੁਆਵਜ਼ਾ', 'muaavzaa'],
      ['ਰੁਕਾਵਟ', 'rukaavat'],
      ['ਪਾਰਸਲ', 'parcel'],
      ['ਹੈਕਟੇਅਰ', 'hectare'],
      ['ਪਿੰਡ', 'pind'],
      ['ਜ਼ਿਲ੍ਹਾ', 'zila'],
      ['ਰਾਜ', 'raaj'],
      ['ਪੰਜਾਬ', 'Punjab'],
      ['ਗੁਜਰਾਤ', 'Gujarat'],
      ['ਕੁਲੈਕਟਰ', 'Collector'],
      ['ਇੰਜੀਨੀਅਰ', 'Engineer'],
      ['ਅਧਿਕਾਰੀ', 'adhikaari'],
      ['ਡਿਜੀਟਲ', 'digital'],
      ['ਰਾਸ਼ਟਰੀ', 'Rashtriya'],
      ['ਨਿੱਕੀ', 'Nikki'],
      ['ਧਰਤੀ', 'Dharti'],
    ];
    for (const [gu, rom] of gurmukhiPhrases) {
      clean = clean.split(gu).join(rom);
    }

    // 2. Money / units
    clean = clean
      .replace(/₹\s*([\d.]+)\s*(Cr|crore)?/gi, '$1 crore rupaye')
      .replace(/₹/g, 'rupaye ')
      .replace(/\bHa\b/gi, 'hectare')
      .replace(/km\b/gi, 'kilometre');

    // 3. Project codes
    clean = clean
      .replace(/\bNE-7\b/gi, 'N E 7 expressway')
      .replace(/\bNE-4\b/gi, 'N E 4')
      .replace(/\bNE-5\b/gi, 'N E 5')
      .replace(/\bNE-2\b/gi, 'N E 2')
      .replace(/\bNH-319B\b/gi, 'N H 319 B')
      .replace(/\bNHAI\b/gi, 'N H A I')
      .replace(/\bPCI\b/gi, 'P C I')
      .replace(/\bNICCI\b/gi, 'Nikki')
      .replace(/\bDHARTI\b/gi, 'Dharti')
      .replace(/\bRFCTLARR\b/gi, 'zameen adhigrahan kaanoon')
      .replace(/\bDGPS\b/gi, 'D G P S')
      .replace(/\bMoRTH\b/gi, 'sadak vibhaag')
      .replace(/\bCALA\b/gi, 'CALA')
      .replace(/\bSIA\b/gi, 'S I A')
      .replace(/\bWP\s*(\d+)\/(\d+)/gi, 'writ yaachika $1 by $2')
      .replace(/\bP-(\d+)\b/gi, 'parcel P $1');

    // 4. Character-level Gurmukhi → Roman fallback for any remaining Gurmukhi
    const gurmukhiCharMap = {
      'ਅ':'a','ਆ':'aa','ਇ':'i','ਈ':'ee','ਉ':'u','ਊ':'oo','ਏ':'e','ਐ':'ai',
      'ਓ':'o','ਔ':'au','ਕ':'k','ਖ':'kh','ਗ':'g','ਘ':'gh','ਙ':'ng',
      'ਚ':'ch','ਛ':'chh','ਜ':'j','ਝ':'jh','ਞ':'ny','ਟ':'t','ਠ':'th',
      'ਡ':'d','ਢ':'dh','ਣ':'n','ਤ':'t','ਥ':'th','ਦ':'d','ਧ':'dh',
      'ਨ':'n','ਪ':'p','ਫ':'ph','ਬ':'b','ਭ':'bh','ਮ':'m','ਯ':'y',
      'ਰ':'r','ਲ':'l','ਵ':'v','ਸ':'s','ਹ':'h','ਸ਼':'sh','ਜ਼':'z',
      'ਲ਼':'l','ਣ਼':'n','ੲ':'i','ੳ':'u','ਾ':'aa','ਿ':'i','ੀ':'ee',
      'ੁ':'u','ੂ':'oo','ੇ':'e','ੈ':'ai','ੋ':'o','ੌ':'au','਼':'',
      'ੰ':'n','ੱ':'','ੲ':'i','ੳ':'u','।':'.','੍':'','ੵ':'y',
      '੦':'0','੧':'1','੨':'2','੩':'3','੪':'4','੫':'5',
      '੬':'6','੭':'7','੮':'8','੯':'9',
    };
    clean = clean.split('').map(ch => gurmukhiCharMap[ch] !== undefined ? gurmukhiCharMap[ch] : ch).join('');
  } else if (lang === 'ta-IN') {
    clean = clean
      .replace(/₹\s*([\d.]+)\s*(Cr|crore)?/gi, '$1 கோடி ரூபாய்')
      .replace(/₹/g, 'ரூபாய் ')
      .replace(/km\b/gi, 'கிலோமீட்டர்')
      .replace(/\bNE-7\b/gi, 'என் இ 7')
      .replace(/\bNICCI\b/gi, 'நிக்கி')
      .replace(/\bDHARTI\b/gi, 'தர்த்தி')
      .replace(/\bPCI\b/gi, 'பி சி ஐ');
  } else if (lang === 'mr-IN') {
    clean = clean
      .replace(/₹\s*([\d.]+)\s*(Cr|crore)?/gi, '$1 कोटी रुपये')
      .replace(/₹/g, 'रुपये ')
      .replace(/km\b/gi, 'किलोमीटर')
      .replace(/\bNE-7\b/gi, 'एन ई 7')
      .replace(/\bNICCI\b/gi, 'निक्की')
      .replace(/\bDHARTI\b/gi, 'धरती')
      .replace(/\bPCI\b/gi, 'पी सी आय');
  } else if (lang === 'te-IN') {
    clean = clean
      .replace(/₹\s*([\d.]+)\s*(Cr|crore)?/gi, '$1 కోట్ల రూపాయలు')
      .replace(/₹/g, 'రూపాయలు ')
      .replace(/km\b/gi, 'కిలోమీటర్లు')
      .replace(/\bNE-7\b/gi, 'ఎన్ ఈ 7')
      .replace(/\bNICCI\b/gi, 'నిక్కి')
      .replace(/\bDHARTI\b/gi, 'ధర్తి')
      .replace(/\bPCI\b/gi, 'పి సి ఐ');
  } else {
    // Default en-IN
    clean = clean
      .replace(/₹\s*([\d.]+)\s*Cr\b/gi, '$1 crore rupees')
      .replace(/₹\s*([\d.]+)\s*L\b/gi, '$1 lakh rupees')
      .replace(/₹/g, 'rupees ')
      .replace(/\bNE-7\b/gi, 'N. E. 7 expressway')
      .replace(/\bNE-4\b/gi, 'N. E. 4 expressway')
      .replace(/\bNE-5\b/gi, 'N. E. 5 expressway')
      .replace(/\bNE-2\b/gi, 'N. E. 2 expressway')
      .replace(/\bNH-319B\b/gi, 'National Highway 319 B')
      .replace(/\bNHAI\b/gi, 'N H A I')
      .replace(/\bPCI\b/gi, 'P. C. I. Physical Contiguity Index')
      .replace(/\bNICCI\b/gi, 'Nick-ee')
      .replace(/\bDHARTI\b/gi, 'Dhar-tee')
      .replace(/\bRFCTLARR\b/gi, 'R. F. C. T. L. A. R. R. Act')
      .replace(/\bDGPS\b/gi, 'D. G. P. S.')
      .replace(/\bHa\b/gi, 'hectares')
      .replace(/\bkm\b/gi, 'kilometers')
      .replace(/\bWP\s*(\d+)\/(\d+)/gi, 'Writ Petition $1 of $2')
      .replace(/\bP-118\b/gi, 'Parcel P one eighteen');
  }
  return clean.replace(/\s+/g, ' ').trim();
}

/* ─── Voice preference per language (ordered by preference) ─────────────── */
const NICCI_VOICE_PREFS = {
  'en-IN': [
    v => (v.lang === 'en-IN' || v.lang === 'en_IN') && /natural|neerja|heera|veena|raveena|google/i.test(v.name),
    v => (v.lang === 'en-IN' || v.lang === 'en_IN'),
    v => /india|neerja|heera|ravi|veena|raveena|kavya/i.test(v.name),
    v => (v.lang === 'hi-IN' || v.lang === 'hi_IN') && /natural|google/i.test(v.name),
    v => (v.lang === 'hi-IN' || v.lang === 'hi_IN'),
    v => (v.lang === 'en-GB' || v.lang === 'en_GB') && /female|natural|sonia|hazel/i.test(v.name),
    v => (v.lang === 'en-GB' || v.lang === 'en_GB'),
    v => v.lang.startsWith('en'),
    v => true,
  ],
  'hi-IN': [
    v => (v.lang === 'hi-IN' || v.lang === 'hi_IN') && /natural|swara|kalpana|hemant|google/i.test(v.name),
    v => (v.lang === 'hi-IN' || v.lang === 'hi_IN' || v.lang === 'hi'),
    v => v.lang.startsWith('hi'),
    v => (v.lang === 'en-IN' || v.lang === 'en_IN'),
    v => true,
  ],
  'pa-IN': [
    v => /pa-IN|pa_IN|pa/i.test(v.lang),
    v => /punjabi/i.test(v.name),
    v => (v.lang === 'hi-IN' || v.lang === 'hi_IN'),
    v => v.lang.startsWith('en'),
    v => true,
  ],
  'ta-IN': [
    v => /ta-IN|ta_IN|ta/i.test(v.lang),
    v => /tamil|pallavi/i.test(v.name),
    v => (v.lang === 'en-IN' || v.lang === 'en_IN'),
    v => true,
  ],
  'mr-IN': [
    v => /mr-IN|mr_IN|mr/i.test(v.lang),
    v => /marathi|aarohi/i.test(v.name),
    v => (v.lang === 'hi-IN' || v.lang === 'hi_IN'),
    v => true,
  ],
  'te-IN': [
    v => /te-IN|te_IN|te/i.test(v.lang),
    v => /telugu|chitra/i.test(v.name),
    v => (v.lang === 'en-IN' || v.lang === 'en_IN'),
    v => true,
  ],
};

/* ─── NicciAssistant Class ───────────────────────────────────────────────── */
class NicciAssistant {
  constructor() {
    this.isOpen = false;
    this.isMaximized = false;
    this.ttsEnabled = true;
    this.isSpeaking = false;
    this.isListening = false;
    this.userName = sessionStorage.getItem('dharti_nicci_username') || '';
    this.hasGreeted = false;

    // Language: default to Indian English
    this.currentLang = sessionStorage.getItem('dharti_nicci_lang') || 'en-IN';

    this.recognition = null;
    this.speechSynth = window.speechSynthesis || null;
    this.allVoices = [];
    this.selectedVoice = null;

    this.initSpeechSynth();
    this.initSpeechRecognition();
    this.init();
  }

  /* ── Helpers ── */
  get langCfg() {
    return NICCI_LANGUAGES[this.currentLang] || NICCI_LANGUAGES['en-IN'];
  }

  /* ── TTS voice init ── */
  initSpeechSynth() {
    if (!this.speechSynth) return;
    const load = () => {
      this.allVoices = this.speechSynth.getVoices();
      this._pickVoiceForLang(this.currentLang);
    };
    load();
    if (this.speechSynth.onvoiceschanged !== undefined) {
      this.speechSynth.onvoiceschanged = load;
    }
  }

  _pickVoiceForLang(lang) {
    const prefs = NICCI_VOICE_PREFS[lang] || NICCI_VOICE_PREFS['en-IN'];
    for (const test of prefs) {
      const v = this.allVoices.find(test);
      if (v) { this.selectedVoice = v; return; }
    }
    this.selectedVoice = this.allVoices[0] || null;
  }

  /* ── STT init ── */
  initSpeechRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    try {
      this.recognition = new SR();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.lang = this.currentLang;

      this.recognition.onstart  = () => { this.isListening = true;  this.updateMicUi(true);  };
      this.recognition.onend    = () => { this.isListening = false; this.updateMicUi(false); };
      this.recognition.onerror  = (e) => { console.warn('STT error:', e); this.isListening = false; this.updateMicUi(false); };
      this.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (this.inputEl) { this.inputEl.value = transcript; this.handleSend(); }
      };
    } catch (err) {
      console.warn('Speech recognition init failed:', err);
    }
  }

  /* ── DOM Build ── */
  init() {
    if (document.getElementById('nicci-ai-widget')) return;

    const widget = document.createElement('div');
    widget.id = 'nicci-ai-widget';
    widget.className = 'nicci-widget-container';

    const langOptions = Object.entries(NICCI_LANGUAGES).map(([code, cfg]) =>
      `<option value="${code}" ${code === this.currentLang ? 'selected' : ''}>${cfg.flag} ${cfg.label}</option>`
    ).join('');

    const cfg = this.langCfg;

    widget.innerHTML = `
      <!-- Floating Callout Pill & Circular Avatar -->
      <div id="nicci-fab-wrapper" class="nicci-fab-wrapper">
        <div id="nicci-speech-callout" class="nicci-speech-callout" title="Ask NICCI - National Digital Assistant">
          <span>NEED HELP? ASK NICCI</span>
          <div class="nicci-callout-arrow"></div>
        </div>
        <div id="nicci-fab" class="nicci-fab" title="NIC Chat Interface (NICCI)">
          <div class="nicci-avatar-outer-ring">
            <img src="assets/nicci_avatar.jpg" alt="NICCI Digital Assistant" class="nicci-fab-img">
            <span class="nicci-fab-online-dot"></span>
          </div>
        </div>
      </div>

      <!-- Main Drawer Window -->
      <div id="nicci-drawer" class="nicci-drawer hidden">

        <!-- STATE 1: Splash Screen -->
        <div id="nicci-splash-view" class="nicci-splash-view ${this.userName ? 'hidden' : ''}">
          <div class="nicci-splash-top-bar">
            <button id="nicci-splash-minimize" class="nicci-splash-btn" title="Minimize">⌵</button>
          </div>
          <div class="nicci-splash-content">
            <div class="nicci-emblem-wrap">
              <img src="assets/emblem_of_india.svg" alt="Emblem of India" class="nicci-white-emblem">
            </div>
            <h2 class="nicci-splash-title">NIC Chat Interface (NICCI)</h2>
            <p class="nicci-splash-subtitle" id="nicci-splash-subtitle">${cfg.splashSubtitle || 'National Land Acquisition & Infrastructure Control Plane AI'}</p>
            <div class="nicci-splash-avatar-box">
              <div class="nicci-splash-avatar-glow"></div>
              <img src="assets/nicci_avatar.jpg" alt="NICCI" class="nicci-splash-avatar-img">
            </div>

            <!-- STEP 1: Select Language First -->
            <div class="nicci-splash-lang-section">
              <div class="nicci-splash-step-label" id="nicci-splash-lang-label">
                <span>🌐</span> <span>${cfg.langPrompt || '1. Select Language / भाषा चुनें'}</span>
              </div>
              <div class="nicci-splash-lang-grid" id="nicci-splash-lang-grid">
                ${Object.entries(NICCI_LANGUAGES).map(([code, c]) => `
                  <button type="button" class="nicci-splash-lang-btn ${code === this.currentLang ? 'active' : ''}" data-lang="${code}">
                    <span class="nicci-lang-flag">${c.flag}</span>
                    <span class="nicci-lang-name">${c.label}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- STEP 2: Enter Name in Chosen Language -->
            <div class="nicci-splash-form">
              <div class="nicci-splash-step-label" id="nicci-splash-name-label">
                <span>👤</span> <span>${cfg.namePrompt || '2. Officer Name & Designation'}</span>
              </div>
              <input type="text" id="nicci-user-name-input" class="nicci-splash-input"
                placeholder="${cfg.namePlaceholder}" value="${this.userName || ''}" autocomplete="off">
              <button id="nicci-btn-start" class="nicci-btn-start">${cfg.startBtn}</button>
            </div>
          </div>
        </div>

        <!-- STATE 2: Active Chat View -->
        <div id="nicci-chat-view" class="nicci-chat-view ${this.userName ? '' : 'hidden'}">
          <!-- Top Header -->
          <div class="nicci-header">
            <div class="nicci-header-left">
              <div class="nicci-header-avatar-wrap">
                <img src="assets/nicci_avatar.jpg" alt="NICCI" class="nicci-header-avatar-img" id="nicci-header-avatar">
                <span class="nicci-avatar-sound-waves" id="nicci-sound-waves"></span>
              </div>
              <div class="nicci-header-info">
                <div class="nicci-header-name">
                  <span>NICCI</span>
                  <span class="nicci-status-dot"></span>
                </div>
                <div class="nicci-header-role">Your Digital Assistant</div>
              </div>
            </div>
            <div class="nicci-header-right">
              <button id="nicci-btn-menu" class="nicci-hdr-icon-btn" title="Menu">☰</button>
            </div>
          </div>

          <!-- Secondary Toolbar -->
          <div class="nicci-sub-toolbar">
            <div class="nicci-toolbar-left">
              <button id="nicci-btn-expand" class="nicci-tool-btn" title="Toggle Fullscreen">⤢</button>
              <button id="nicci-btn-move"   class="nicci-tool-btn" title="Drag &amp; Move">✥</button>
            </div>
            <div class="nicci-toolbar-right">
              <!-- Language Selector -->
              <select id="nicci-lang-select" class="nicci-lang-select" title="Choose Language / भाषा चुनें">
                ${langOptions}
              </select>
              <button id="nicci-btn-voice" class="nicci-tool-btn active-voice" title="Toggle Voice Narration">
                <span id="nicci-voice-icon">🔊</span>
              </button>
              <button id="nicci-btn-clear"   class="nicci-tool-btn" title="Clear Chat History">🗑️</button>
              <button id="nicci-btn-minimize" class="nicci-tool-btn" title="Minimize Window">🗕</button>
              <button id="nicci-btn-popout"  class="nicci-tool-btn" title="Open Explanatory AI Tab">↗</button>
            </div>
          </div>

          <!-- Messages Area -->
          <div id="nicci-messages" class="nicci-messages-area">
            <!-- Messages inserted dynamically -->
          </div>

          <!-- Bottom Input Bar -->
          <div class="nicci-input-bar">
            <input type="text" id="nicci-user-input" class="nicci-input"
              placeholder="${cfg.placeholder}" autocomplete="off">
            <button id="nicci-btn-mic"  class="nicci-btn-tool-mic" title="Speak query with microphone">🎙️</button>
            <button id="nicci-btn-send" class="nicci-btn-send" title="Send Query">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </div>
        </div>

      </div>
    `;

    document.body.appendChild(widget);
    this.containerEl = widget;
    this.messagesEl  = document.getElementById('nicci-messages');
    this.inputEl     = document.getElementById('nicci-user-input');

    this.bindEvents();

    if (this.userName) {
      this.renderInitialGreeting(false);
    }
  }

  /* ── Event Binding ── */
  bindEvents() {
    const fab     = document.getElementById('nicci-fab');
    const callout = document.getElementById('nicci-speech-callout');
    if (fab)     fab.addEventListener('click',     () => this.toggleDrawer());
    if (callout) callout.addEventListener('click', () => this.toggleDrawer());

    const startBtn  = document.getElementById('nicci-btn-start');
    const nameInput = document.getElementById('nicci-user-name-input');
    if (startBtn)  startBtn.addEventListener('click',   () => this.handleStart());
    if (nameInput) nameInput.addEventListener('keydown', e => { if (e.key === 'Enter') this.handleStart(); });

    const splashMin = document.getElementById('nicci-splash-minimize');
    if (splashMin) splashMin.addEventListener('click', () => this.closeDrawer());

    const minBtn = document.getElementById('nicci-btn-minimize');
    if (minBtn) minBtn.addEventListener('click', () => this.closeDrawer());

    const voiceBtn = document.getElementById('nicci-btn-voice');
    if (voiceBtn) voiceBtn.addEventListener('click', () => this.toggleVoice());

    const clearBtn = document.getElementById('nicci-btn-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => this.clearChat());

    const expandBtn = document.getElementById('nicci-btn-expand');
    if (expandBtn) expandBtn.addEventListener('click', () => this.toggleMaximize());

    const popoutBtn = document.getElementById('nicci-btn-popout');
    if (popoutBtn) {
      popoutBtn.addEventListener('click', () => {
        const explainTab = document.querySelector('.nav-tab-btn[data-tab="explanatory-ai"]');
        if (explainTab) explainTab.click();
        this.closeDrawer();
      });
    }

    const sendBtn = document.getElementById('nicci-btn-send');
    if (sendBtn) sendBtn.addEventListener('click', () => this.handleSend());
    if (this.inputEl) {
      this.inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') this.handleSend(); });
    }

    const micBtn = document.getElementById('nicci-btn-mic');
    if (micBtn) micBtn.addEventListener('click', () => this.toggleMicrophone());

    // ── Splash Screen Language Selector Buttons ──
    const splashLangBtns = document.querySelectorAll('.nicci-splash-lang-btn');
    splashLangBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const lang = btn.getAttribute('data-lang');
        if (lang) {
          this.switchLanguage(lang);
        }
      });
    });

    // ── Toolbar Language selector ──
    const langSel = document.getElementById('nicci-lang-select');
    if (langSel) {
      langSel.addEventListener('change', (e) => {
        this.switchLanguage(e.target.value);
      });
    }

    if (this.messagesEl) {
      this.messagesEl.addEventListener('click', (e) => {
        const chip = e.target.closest('.nicci-chip');
        if (chip) {
          const query = chip.getAttribute('data-query');
          if (query && this.inputEl) { this.inputEl.value = query; this.handleSend(); }
        }
        const actionBtn = e.target.closest('.nicci-action-btn');
        if (actionBtn) this.executeAction(actionBtn.getAttribute('data-action'));
      });
    }
  }

  /* ── Language switching ── */
  switchLanguage(lang) {
    if (!NICCI_LANGUAGES[lang]) return;
    this.currentLang = lang;
    sessionStorage.setItem('dharti_nicci_lang', lang);
    localStorage.setItem('dharti_nicci_lang', lang);

    // Update voice
    this._pickVoiceForLang(lang);

    // Update STT language
    if (this.recognition) {
      this.recognition.lang = lang;
    }

    const cfg = this.langCfg;

    // Update splash labels, title and placeholder dynamically
    const splashSub = document.getElementById('nicci-splash-subtitle');
    if (splashSub) splashSub.textContent = cfg.splashSubtitle;
    const splashLangLbl = document.getElementById('nicci-splash-lang-label');
    if (splashLangLbl) splashLangLbl.innerHTML = `<span>🌐</span> <span>${cfg.langPrompt}</span>`;
    const splashNameLbl = document.getElementById('nicci-splash-name-label');
    if (splashNameLbl) splashNameLbl.innerHTML = `<span>👤</span> <span>${cfg.namePrompt}</span>`;
    const nameInp = document.getElementById('nicci-user-name-input');
    if (nameInp) nameInp.placeholder = cfg.namePlaceholder;
    const startBtn = document.getElementById('nicci-btn-start');
    if (startBtn) startBtn.textContent = cfg.startBtn;

    // Update active highlight on splash buttons
    document.querySelectorAll('.nicci-splash-lang-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });

    // Synchronize toolbar dropdown
    const langSel = document.getElementById('nicci-lang-select');
    if (langSel && langSel.value !== lang) langSel.value = lang;

    // Update input placeholder
    if (this.inputEl) this.inputEl.placeholder = cfg.placeholder;

    // Cancel any ongoing speech
    if (this.speechSynth) this.speechSynth.cancel();
    this.setSpeakingState(false);

    // Refresh greeting if chat is open
    if (this.userName && this.messagesEl) {
      this.messagesEl.innerHTML = '';
      this.renderInitialGreeting(this.isOpen);
    }
  }

  /* ── Session Start ── */
  handleStart() {
    const input = document.getElementById('nicci-user-name-input');
    const val = (input ? input.value : '').trim() || 'Guest Officer';
    this.userName = val;
    sessionStorage.setItem('dharti_nicci_username', val);

    document.getElementById('nicci-splash-view').classList.add('hidden');
    document.getElementById('nicci-chat-view').classList.remove('hidden');
    this.renderInitialGreeting(true);
  }

  /* ── Initial Greeting ── */
  renderInitialGreeting(shouldSpeak = false) {
    if (!this.messagesEl || this.messagesEl.children.length > 0) return;

    const cfg  = this.langCfg;
    const name = this.escapeHtml(this.userName);
    const t1 = this.getCurrentTimestamp();
    const t2 = this.getCurrentTimestamp(150);
    const t3 = this.getCurrentTimestamp(300);

    const chipsHtml = cfg.chips.map(c =>
      `<span class="nicci-chip" data-query="${this.escapeHtml(c.q)}">${c.label}</span>`
    ).join('');

    this.messagesEl.innerHTML = `
      <div class="nicci-msg-row nicci-bot-row">
        <div class="nicci-msg-bubble">
          <div class="nicci-msg-text">${cfg.welcome1(name)}</div>
          <div class="nicci-msg-time">${t1}</div>
        </div>
        <img src="assets/nicci_avatar.jpg" alt="NICCI" class="nicci-bubble-avatar">
      </div>

      <div class="nicci-msg-row nicci-bot-row">
        <div class="nicci-msg-bubble">
          <div class="nicci-msg-text">${cfg.welcome2()}</div>
          <div class="nicci-msg-time">${t2}</div>
        </div>
        <img src="assets/nicci_avatar.jpg" alt="NICCI" class="nicci-bubble-avatar">
      </div>

      <div class="nicci-msg-row nicci-bot-row">
        <div class="nicci-msg-bubble">
          <div class="nicci-msg-text">${cfg.welcome3()}</div>
          <div class="nicci-chips-cluster">${chipsHtml}</div>
          <div class="nicci-msg-time">${t3}</div>
        </div>
        <img src="assets/nicci_avatar.jpg" alt="NICCI" class="nicci-bubble-avatar">
      </div>
    `;

    this.scrollToBottom();

    if (this.ttsEnabled && shouldSpeak && this.isOpen) {
      this.hasGreeted = true;
      this.speak(cfg.greeting(this.userName));
    }
  }

  /* ── Drawer ── */
  toggleDrawer() {
    const drawer = document.getElementById('nicci-drawer');
    if (!drawer) return;
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      drawer.classList.remove('hidden');
      if (!this.userName) {
        const ni = document.getElementById('nicci-user-name-input');
        if (ni) ni.focus();
      } else {
        if (this.inputEl) this.inputEl.focus();
        // Speak greeting only on entering if not yet greeted
        if (!this.hasGreeted && this.ttsEnabled) {
          this.hasGreeted = true;
          this.speak(this.langCfg.greeting(this.userName));
        }
      }
    } else {
      drawer.classList.add('hidden');
      if (this.speechSynth) this.speechSynth.cancel();
      this.setSpeakingState(false);
    }
  }

  closeDrawer() {
    const drawer = document.getElementById('nicci-drawer');
    if (drawer) { drawer.classList.add('hidden'); this.isOpen = false; }
    if (this.speechSynth) this.speechSynth.cancel();
    this.setSpeakingState(false);
  }

  toggleMaximize() {
    const drawer = document.getElementById('nicci-drawer');
    if (!drawer) return;
    this.isMaximized = !this.isMaximized;
    drawer.classList.toggle('maximized', this.isMaximized);
  }

  toggleVoice() {
    this.ttsEnabled = !this.ttsEnabled;
    const voiceBtn = document.getElementById('nicci-btn-voice');
    const icon     = document.getElementById('nicci-voice-icon');
    if (this.ttsEnabled) {
      if (voiceBtn) voiceBtn.classList.add('active-voice');
      if (icon) icon.textContent = '🔊';
      this.speak(this.langCfg.voiceOn);
    } else {
      if (voiceBtn) voiceBtn.classList.remove('active-voice');
      if (icon) icon.textContent = '🔇';
      if (this.speechSynth) this.speechSynth.cancel();
      this.setSpeakingState(false);
    }
  }

  toggleMicrophone() {
    if (!this.recognition) {
      alert('Speech recognition is not supported in this browser. Please type your query.');
      return;
    }
    if (this.isListening) {
      this.recognition.stop();
    } else {
      // Ensure lang is current before starting
      this.recognition.lang = this.currentLang;
      try { this.recognition.start(); } catch (err) { console.warn(err); }
    }
  }

  clearChat() {
    if (this.messagesEl) { this.messagesEl.innerHTML = ''; this.renderInitialGreeting(); }
  }

  /* ── Message handling ── */
  handleSend() {
    const text = (this.inputEl ? this.inputEl.value : '').trim();
    if (!text) return;
    this.appendUserMessage(text);
    this.inputEl.value = '';
    const typingId = this.showTypingIndicator();
    setTimeout(() => {
      this.removeTypingIndicator(typingId);
      const currentProj = window.projectTracker ? window.projectTracker.currentProject : null;
      const explanation = window.explanatoryEngine ? window.explanatoryEngine.explain(text, currentProj) : null;
      this.appendBotResponse(explanation, text, currentProj);
    }, 600);
  }

  appendUserMessage(text) {
    const row = document.createElement('div');
    row.className = 'nicci-msg-row nicci-user-row';
    row.innerHTML = `
      <div class="nicci-msg-bubble user-bubble">
        <div class="nicci-msg-text">${this.escapeHtml(text)}</div>
        <div class="nicci-msg-time">${this.getCurrentTimestamp()}</div>
      </div>
    `;
    this.messagesEl.appendChild(row);
    this.scrollToBottom();
  }

  showTypingIndicator() {
    const id  = 'typing-' + Date.now();
    const row = document.createElement('div');
    row.id = id;
    row.className = 'nicci-msg-row nicci-bot-row nicci-typing-row';
    row.innerHTML = `
      <div class="nicci-msg-bubble typing-bubble">
        <div class="nicci-typing-dots"><span></span><span></span><span></span></div>
      </div>
      <img src="assets/nicci_avatar.jpg" alt="NICCI" class="nicci-bubble-avatar">
    `;
    this.messagesEl.appendChild(row);
    this.scrollToBottom();
    return id;
  }

  removeTypingIndicator(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  appendBotResponse(resp, queryText, currentProj) {
    if (!resp) return;

    const row = document.createElement('div');
    row.className = 'nicci-msg-row nicci-bot-row';

    let actionsHtml = '';
    if (resp.category === 'BOTTLENECK_OPTIMIZATION' || resp.action_type === 'TRIGGER_UNLOCK_SIMULATION') {
      actionsHtml = `
        <div class="nicci-action-cluster">
          <button class="nicci-action-btn" data-action="SIMULATE_UNLOCK">⚡ Run Continuous Frontage Simulator</button>
          <button class="nicci-action-btn btn-sec" data-action="OPEN_PROOF_P118">📍 View P-118 Geotagged Proof</button>
        </div>`;
    } else if (resp.category === 'GEOTAGGED_DOCUMENT_PROOF' || resp.action_type === 'OPEN_DOCUMENT_PROOF') {
      actionsHtml = `
        <div class="nicci-action-cluster">
          <button class="nicci-action-btn" data-action="OPEN_CURRENT_PROOF">📜 Open Official Geotagged Proof &amp; Seal</button>
          <button class="nicci-action-btn btn-sec" data-action="SWITCH_GIS_MAP">🗺️ Open GIS Corridor Map</button>
        </div>`;
    } else if (resp.category === 'LEGAL_LITIGATION') {
      actionsHtml = `
        <div class="nicci-action-cluster">
          <button class="nicci-action-btn" data-action="OPEN_CURRENT_PROOF">⚖️ View High Court WP-4021/2023 Stay</button>
        </div>`;
    } else if (resp.category === 'SIA_SOCIAL_SAFEGUARD') {
      actionsHtml = `
        <div class="nicci-action-cluster">
          <button class="nicci-action-btn" data-action="SWITCH_PROJECT_TRACKER">👥 View SIA Ingestion Dossier</button>
        </div>`;
    } else if (resp.category === 'FEDERATED_SCRAPERS' || resp.action_type === 'TRIGGER_SCRAPER_HUB') {
      actionsHtml = `
        <div class="nicci-action-cluster">
          <button class="nicci-action-btn" data-action="RUN_CONCURRENT_SCRAPE">⚡ Run Concurrent 15-Portal Scrape</button>
          <button class="nicci-action-btn btn-sec" data-action="SCROLL_SCRAPER_HUB">🏛️ View Federated Scraper Hub</button>
        </div>`;
    }

    let metricsHtml = '';
    if (resp.metrics) {
      metricsHtml = `<div class="nicci-metrics-row">`;
      for (const [k, v] of Object.entries(resp.metrics)) {
        metricsHtml += `<span class="nicci-metric-badge"><strong>${this.formatKey(k)}:</strong> ${v}</span>`;
      }
      metricsHtml += `</div>`;
    }

    row.innerHTML = `
      <div class="nicci-msg-bubble">
        <div class="nicci-bubble-header">
          <span class="nicci-cat-tag">${resp.category || 'GOVERNMENT_VERDICT'}</span>
          <span class="nicci-verified-tag">✓ Tamper-Proof</span>
        </div>
        <div class="nicci-msg-title">${resp.title || 'Statutory Assessment'}</div>
        <div class="nicci-msg-text">${resp.direct_answer}</div>
        ${metricsHtml}
        <div class="nicci-statutory-clause">
          <span>⚖️ <strong>Statutory Authority:</strong> ${resp.statutory_authority || 'RFCTLARR Act 2013 &amp; NH Act 1956'}</span>
        </div>
        ${actionsHtml}
        <div class="nicci-msg-time">${this.getCurrentTimestamp()}</div>
      </div>
      <img src="assets/nicci_avatar.jpg" alt="NICCI" class="nicci-bubble-avatar">
    `;

    row.querySelectorAll('.nicci-action-btn').forEach(btn => {
      btn.addEventListener('click', () => this.executeAction(btn.getAttribute('data-action')));
    });

    this.messagesEl.appendChild(row);
    this.scrollToBottom();

    if (this.ttsEnabled) {
      this.speak(resp.direct_answer);
    }
  }

  executeAction(action) {
    if (!action) return;
    if (action === 'SIMULATE_UNLOCK') {
      const t = document.querySelector('.nav-tab-btn[data-tab="pci"]');
      if (t) t.click();
    } else if (action === 'SWITCH_GIS_MAP') {
      const t = document.querySelector('.nav-tab-btn[data-tab="cockpit"]');
      if (t) t.click();
    } else if (action === 'SWITCH_PROJECT_TRACKER') {
      const t = document.querySelector('.nav-tab-btn[data-tab="project-tracker"]');
      if (t) t.click();
    } else if (action === 'RUN_CONCURRENT_SCRAPE') {
      const t = document.querySelector('.nav-tab-btn[data-tab="project-tracker"]');
      if (t) t.click();
      if (window.projectTracker) window.projectTracker.triggerConcurrentScrape();
    } else if (action === 'SCROLL_SCRAPER_HUB') {
      const t = document.querySelector('.nav-tab-btn[data-tab="project-tracker"]');
      if (t) t.click();
      const hub = document.querySelector('.scraper-hub-card');
      if (hub) hub.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'OPEN_CURRENT_PROOF' || action === 'OPEN_PROOF_P118') {
      if (window.projectTracker && window.projectTracker.currentProject && window.documentProofModal) {
        const p = window.projectTracker.currentProject;
        const proof = (p.document_proofs && p.document_proofs.forest_clearance) || {
          document_title: 'Statutory Land Acquisition Clearance & Sanction Order',
          document_type: 'STAGE1_FOREST_CLEARANCE',
          issuing_authority: 'Ministry of Road Transport and Highways (MoRTH)',
          official_letter_no: p.proposal_no || 'F.No. 4-KAB819/2026-RO',
          issuance_date: '2026-08-14',
          location: p.geolocation,
          rfc6234_sha256: p.fc_sha256,
          conditions: [
            'Conforms strictly to Section 38 RFCTLARR Act 2013 prior to physical possession.',
            'Trimble R12 DGPS boundary stones embedded on ground.'
          ]
        };
        window.documentProofModal.open(proof, p);
      }
    }
  }

  /* ── TTS speak ── */
  speak(text) {
    if (!this.speechSynth || !text) return;
    this.speechSynth.cancel();

    // Phonetic normalization for natural pronunciation across languages
    const clean = phoneticNormalize(text, this.currentLang);
    if (!clean) return;

    const utt = new SpeechSynthesisUtterance(clean);

    // ── Indian-English and other Indian-language specific settings ──
    utt.lang  = this.currentLang;
    utt.rate  = (this.currentLang === 'en-IN' || this.currentLang.startsWith('en')) ? 0.94 : 0.92;
    utt.pitch = 1.05;

    if (this.selectedVoice) utt.voice = this.selectedVoice;

    utt.onstart = () => this.setSpeakingState(true);
    utt.onend   = () => this.setSpeakingState(false);
    utt.onerror = () => this.setSpeakingState(false);

    this.speechSynth.speak(utt);
  }

  setSpeakingState(speaking) {
    this.isSpeaking = speaking;
    const waves      = document.getElementById('nicci-sound-waves');
    const avatar     = document.getElementById('nicci-header-avatar');
    const fabWrapper = document.getElementById('nicci-fab-wrapper');
    if (speaking) {
      if (waves)      waves.classList.add('speaking-active');
      if (avatar)     avatar.classList.add('avatar-speaking-pulse');
      if (fabWrapper) fabWrapper.classList.add('fab-speaking-pulse');
    } else {
      if (waves)      waves.classList.remove('speaking-active');
      if (avatar)     avatar.classList.remove('avatar-speaking-pulse');
      if (fabWrapper) fabWrapper.classList.remove('fab-speaking-pulse');
    }
  }

  updateMicUi(listening) {
    const btn = document.getElementById('nicci-btn-mic');
    if (!btn) return;
    if (listening) {
      btn.classList.add('mic-recording');
      btn.title = 'Listening… Speak your query';
      btn.innerHTML = '🔴';
    } else {
      btn.classList.remove('mic-recording');
      btn.title = 'Speak query using microphone';
      btn.innerHTML = '🎙️';
    }
  }

  /* ── Utilities ── */
  getCurrentTimestamp(offsetMs = 0) {
    const d = new Date(Date.now() + offsetMs);
    const h  = String(d.getHours()).padStart(2, '0');
    const m  = String(d.getMinutes()).padStart(2, '0');
    const s  = String(d.getSeconds()).padStart(2, '0');
    const ms = String(d.getMilliseconds()).padStart(3, '0');
    return `${h}:${m}:${s}:${ms}`;
  }

  scrollToBottom() {
    if (this.messagesEl) this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
  }

  formatKey(key) {
    return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  escapeHtml(str) {
    return (str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}

/* ─── Global Instance ────────────────────────────────────────────────────── */
window.nicciAssistant  = new NicciAssistant();
window.dhariniAssistant = window.nicciAssistant;
