import { getTranslationPack, BASE_EN } from './translations.js';

// All 22 Scheduled Languages of India (8th Schedule) + English
export const LANGUAGES = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr', speechLang: 'en-IN', font: null, greeting: 'Welcome to Path Proof AI. Your skills have value!' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr', speechLang: 'hi-IN', font: 'Noto+Sans+Devanagari:wght@400;600;700;800', greeting: 'पाथ प्रूफ एआई में आपका स्वागत है। आपके कौशल में मूल्य है!' },
  { code: 'gu', nativeName: 'ગુજરાતી', englishName: 'Gujarati', dir: 'ltr', speechLang: 'gu-IN', font: 'Noto+Sans+Gujarati:wght@400;600;700;800', greeting: 'પાથ પ્રૂફ એઆઈમાં આપનું સ્વાગત છે. તમારી આવડતનું મૂલ્ય છે!' },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi', dir: 'ltr', speechLang: 'mr-IN', font: 'Noto+Sans+Devanagari:wght@400;600;700;800', greeting: 'पाथ प्रूफ एआयमध्ये आपले स्वागत आहे. तुमच्या कौशल्याला किंमत आहे!' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali', dir: 'ltr', speechLang: 'bn-IN', font: 'Noto+Sans+Bengali:wght@400;600;700;800', greeting: 'পাথ প্রুফ এআই-তে স্বাগতম। আপনার দক্ষতার মূল্য আছে!' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil', dir: 'ltr', speechLang: 'ta-IN', font: 'Noto+Sans+Tamil:wght@400;600;700;800', greeting: 'பாத் ப்ரூஃப் ஏஐ-க்கு வரவேற்கிறோம். உங்கள் திறமைக்கு மதிப்பு உண்டு!' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu', dir: 'ltr', speechLang: 'te-IN', font: 'Noto+Sans+Telugu:wght@400;600;700;800', greeting: 'పాత్ ప్రూఫ్ ఏఐకి స్వాగతం. మీ నైపుణ్యాలకు విలువ ఉంది!' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada', dir: 'ltr', speechLang: 'kn-IN', font: 'Noto+Sans+Kannada:wght@400;600;700;800', greeting: 'ಪಾತ್ ಪ್ರೂಫ್ ಎಐಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ಕೌಶಲ್ಯಗಳಿಗೆ ಮೌಲ್ಯವಿದೆ!' },
  { code: 'ml', nativeName: 'മലയാളം', englishName: 'Malayalam', dir: 'ltr', speechLang: 'ml-IN', font: 'Noto+Sans+Malayalam:wght@400;600;700;800', greeting: 'പാത്ത് പ്രൂഫ് എഐയിലേക്ക് സ്വാഗതം. നിങ്ങളുടെ കഴിവുകൾക്ക് മൂല്യമുണ്ട്!' },
  { code: 'pa', nativeName: 'ਪੰਜਾਬੀ', englishName: 'Punjabi', dir: 'ltr', speechLang: 'pa-IN', font: 'Noto+Sans+Gurmukhi:wght@400;600;700;800', greeting: 'ਪਾਥ ਪਰੂਫ਼ ਏਆਈ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ। ਤੁਹਾਡੇ ਹੁਨਰ ਦੀ ਕਦਰ ਹੈ!' },
  { code: 'or', nativeName: 'ଓଡ଼ିଆ', englishName: 'Odia', dir: 'ltr', speechLang: 'or-IN', font: 'Noto+Sans+Oriya:wght@400;600;700;800', greeting: 'ପାଥ୍ ପ୍ରୁଫ୍ ଏଆଇକୁ ସ୍ୱାਗତ। ଆପଣଙ୍କ ଦକ୍ଷତାର ମୂଲ୍ୟ ଅଛି!' },
  { code: 'as', nativeName: 'অসমীয়া', englishName: 'Assamese', dir: 'ltr', speechLang: 'as-IN', font: 'Noto+Sans+Bengali:wght@400;600;700;800', greeting: 'পাথ প্ৰুফ এআইলৈ স্বাগতম। আপোনাৰ দক্ষতাৰ মূল্য আছে!' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu', dir: 'rtl', speechLang: 'ur-IN', font: 'Noto+Nastaliq+Urdu:wght@400;600;700', greeting: 'پاتھ پروف اے آئی میں خوش آمدید۔ آپ کے ہنر کی قدر ہے!' },
  { code: 'kok', nativeName: 'कोंकणी', englishName: 'Konkani', dir: 'ltr', speechLang: 'kok-IN', font: 'Noto+Sans+Devanagari:wght@400;600;700;800', greeting: 'पाथ प्रूफ एआयंत तुमकां येवकार!' },
  { code: 'mai', nativeName: 'मैथिली', englishName: 'Maithili', dir: 'ltr', speechLang: 'hi-IN', font: 'Noto+Sans+Devanagari:wght@400;600;700;800', greeting: 'पाथ प्रूफ एआई मे अहाँक स्वागत अछि!' },
  { code: 'ne', nativeName: 'नेपाली', englishName: 'Nepali', dir: 'ltr', speechLang: 'ne-NP', font: 'Noto+Sans+Devanagari:wght@400;600;700;800', greeting: 'पाथ प्रुफ एआईमा तपाईंलाई स्वागत छ!' },
  { code: 'sa', nativeName: 'संस्कृतम्', englishName: 'Sanskrit', dir: 'ltr', speechLang: 'sa-IN', font: 'Noto+Sans+Devanagari:wght@400;600;700;800', greeting: 'पाथ प्रूफ एआई मध्ये स्वागतम्!' },
  { code: 'doi', nativeName: 'डोगरी', englishName: 'Dogri', dir: 'ltr', speechLang: 'hi-IN', font: 'Noto+Sans+Devanagari:wght@400;600;700;800', greeting: 'पाथ प्रूफ एआई च तुंदा स्वागत ऐ!' },
  { code: 'ks', nativeName: 'कॉशुर / کٲشُر', englishName: 'Kashmiri', dir: 'rtl', speechLang: 'ur-IN', font: 'Noto+Nastaliq+Urdu:wght@400;600;700', greeting: 'پاتھ پروف اے آئی منز چھُ توہہِ خوش آمدید!' },
  { code: 'sd', nativeName: 'سنڌي', englishName: 'Sindhi', dir: 'rtl', speechLang: 'ur-IN', font: 'Noto+Nastaliq+Urdu:wght@400;600;700', greeting: 'پاٿ پروف اي آءِ ۾ ڀليڪار!' },
  { code: 'mni', nativeName: 'ꯃꯩꯇꯩꯂꯣꯟ', englishName: 'Manipuri (Meitei)', dir: 'ltr', speechLang: 'en-IN', font: 'Noto+Sans+Meetei+Mayek:wght@400;600;700', greeting: 'Path Proof AI-da taramna okchari!' },
  { code: 'brx', nativeName: 'बड़ो', englishName: 'Bodo', dir: 'ltr', speechLang: 'hi-IN', font: 'Noto+Sans+Devanagari:wght@400;600;700;800', greeting: 'पाथ प्रूफ एआईआव नोंथांखौ बरायबाय!' },
  { code: 'sat', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', englishName: 'Santali', dir: 'ltr', speechLang: 'en-IN', font: 'Noto+Sans+Ol+Chiki:wght@400;600;700', greeting: 'Path Proof AI re sagun daram!' }
];

export function getLangMeta(code) {
  return LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
}

export function t(code, key) {
  const pack = getTranslationPack(code);
  return pack[key] || BASE_EN[key] || key;
}

export function applyLanguageSettings(code) {
  const meta = getLangMeta(code);
  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;

  // Dynamically load Noto Sans font for the chosen Indic script
  if (meta.font) {
    const linkId = 'dynamic-indic-font';
    let link = document.getElementById(linkId);
    if (!link) {
      link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href = `https://fonts.googleapis.com/css2?family=${meta.font}&display=swap`;
  }
}
