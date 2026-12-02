import { getLangMeta, t } from './languages.js';
import { SKILL_PATHWAYS } from './data.js';

export function speakText(text, langCode = 'en') {
  if (!('speechSynthesis' in window) || !text) return;
  window.speechSynthesis.cancel();

  const meta = getLangMeta(langCode);
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = meta.speechLang || 'en-IN';
  utter.rate = 0.96;

  const voices = window.speechSynthesis.getVoices();
  const exact = voices.find((v) => v.lang.toLowerCase() === utter.lang.toLowerCase());
  const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(meta.code.toLowerCase()));
  const hindiFallback = voices.find((v) => v.lang.toLowerCase() === 'hi-in');
  const indianEn = voices.find((v) => v.lang.toLowerCase() === 'en-in');

  if (exact) utter.voice = exact;
  else if (prefix) utter.voice = prefix;
  else if (['kok', 'mai', 'ne', 'sa', 'doi', 'brx'].includes(langCode) && hindiFallback) utter.voice = hindiFallback;
  else if (indianEn) utter.voice = indianEn;

  window.speechSynthesis.speak(utter);
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeechRecognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

function getSpeechFallbackLang(langCode) {
  if (['kok', 'mai', 'ne', 'sa', 'doi', 'brx', 'pa', 'gu', 'mr'].includes(langCode)) return 'hi-IN';
  return 'en-IN';
}

export function createRecognizer(langCode, { onStart, onInterim, onResult, onError, onEnd }) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    if (onError) onError('Voice input is not supported in this browser. Please type your question or tap a quick chip.');
    return null;
  }

  let retriedFallback = false;
  let activeInstance = null;

  function build(targetSpeechLang) {
    const recognition = new SR();
    recognition.lang = targetSpeechLang;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => onStart && onStart(targetSpeechLang);

    recognition.onresult = (event) => {
      let interim = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += piece;
        else interim += piece;
      }
      if (interim && onInterim) onInterim(interim);
      if (finalText && onResult) onResult(finalText.trim());
    };

    recognition.onerror = (event) => {
      if (event.error === 'language-not-supported' && !retriedFallback) {
        retriedFallback = true;
        const fallback = getSpeechFallbackLang(langCode);
        activeInstance = build(fallback);
        try {
          activeInstance.start();
          return;
        } catch (_) {}
      }
      if (event.error === 'aborted') return;
      if (onError) {
        const msg = event.error === 'not-allowed'
          ? 'Microphone permission was blocked. Please allow microphone access in your browser or type your question below.'
          : event.error === 'no-speech'
            ? 'No speech detected. Please tap the mic and speak clearly.'
            : `Voice error: ${event.error}. You can type or tap a quick question.`;
        onError(msg);
      }
    };

    recognition.onend = () => {
      if (!retriedFallback || activeInstance === recognition) {
        onEnd && onEnd();
      }
    };

    return recognition;
  }

  const meta = getLangMeta(langCode);
  activeInstance = build(meta.speechLang || 'en-IN');

  return {
    start: () => activeInstance && activeInstance.start(),
    stop: () => activeInstance && activeInstance.stop()
  };
}

const KEYWORD_MAP = [
  { id: 'tailoring', words: ['tailor', 'stitch', 'blouse', 'silai', 'सिलाई', 'शिवणकाम', 'દર્જી', 'સિલાઈ', 'সেলাই', 'தையல்', 'టైలరింగ్', 'ಟೈಲರಿಂಗ್', 'തയ്യൽ', 'ਸਿਲਾਈ', 'ସିଲାଇ', 'سلائی'] },
  { id: 'cooking', words: ['cook', 'food', 'tiffin', 'dabba', 'pickle', 'khana', 'खाना', 'रसोई', 'स्वयंपाक', 'રસોઈ', 'রান্না', 'சமையல்', 'వంట', 'ಅಡುಗೆ', 'പാചകം', 'ਖਾਣਾ', 'ରୋଷେଇ', 'کھانا'] },
  { id: 'mehendi', words: ['mehendi', 'mehndi', 'henna', 'मेहंदी', 'महेन्दी', 'મહેંદી', 'মেহেদি', 'மருதாணி', 'మెహందీ', 'ಮೆಹಂದಿ', 'മെഹന്ദി', 'ਮਹਿੰਦੀ', 'ମେହେନ୍ଦି', 'مہندی'] },
  { id: 'beauty', words: ['beauty', 'salon', 'parlour', 'makeup', 'ब्यूटी', 'पार्लर', 'બ્યુટી', 'বিউটি', 'அழகு', 'బ్యూటీ', 'ಬ್ಯೂಟಿ'] },
  { id: 'knitting', words: ['knit', 'embroidery', 'crochet', 'बुनाई', 'कढ़ाई', 'ભરતકામ', 'বুনন', 'பின்னல்'] },
  { id: 'tutoring', words: ['tutor', 'teach', 'tuition', 'school', 'पढ़ाना', 'ट्यूशन', 'शिकवणी', 'ટ્યુશન', 'টিউশন', 'டியூஷன்', 'ట్యూషన్', 'ಟ್ಯೂಷನ್', 'ട്യൂഷൻ', 'ਟਿਊਸ਼ਨ', 'ଟିଉସନ୍', 'ٹیوشن'] },
  { id: 'farming', words: ['farm', 'garden', 'plant', 'agri', 'खेती', 'शेती', 'ખેતી', 'ચાষ', 'விவசாயம்', 'వ్యవసాయం'] },
  { id: 'digital', words: ['design', 'poster', 'canva', 'video', 'content', 'डिजाइन', 'पोस्टर', 'ડિઝાઇન'] },
  { id: 'dataentry', words: ['data', 'excel', 'typing', 'computer', 'डेटा', 'कंप्यूटर', 'ડેટા', 'ডাটা', 'டேட்டா', 'డేటా'] },
  { id: 'retail', words: ['resell', 'shop', 'whatsapp', 'sell', 'retail', 'बेचना', 'दुकान', 'विक्री'] },
  { id: 'saree', words: ['saree', 'draping', 'pleat', 'साड़ी', 'साडी', 'સાડી', 'শাড়ি', 'சேலை', 'చీర'] },
  { id: 'flowers', words: ['flower', 'gift', 'garland', 'फूल', 'फुले', 'गिफ्ट', 'ફૂલ'] },
  { id: 'care', words: ['care', 'child', 'elder', 'baby', 'देखभाल', 'काळजी', 'સંભાળ'] },
  { id: 'support', words: ['call', 'customer', 'sales', 'support', 'फोन', 'ग्राहक'] },
  { id: 'microenterprise', words: ['business', 'udyam', 'micro', 'shg', 'व्यापार', 'व्यवसाय', 'ધંધો', 'ব্যবসা', 'தொழில்', 'వ్యాపారం'] }
];

export function processTalkAndGoQuery(rawText, langCode = 'en') {
  const q = (rawText || '').toLowerCase();

  // 1. Check for specific skill pathway match
  for (const entry of KEYWORD_MAP) {
    if (entry.words.some((w) => q.includes(w))) {
      const pathway = SKILL_PATHWAYS.find((p) => p.id === entry.id);
      const isHome = q.includes('home') || q.includes('ghar') || q.includes('घर') || q.includes('ઘરે') || q.includes('வீட்ட') || q.includes('ఇంటి');
      const routesLabel = t(langCode, 'routesLabel');
      const safetyLabel = t(langCode, 'safetyLabel');
      const reply = `${pathway.name} — ${routesLabel} ${pathway.routes.join(', ')}. ${safetyLabel} ${pathway.safetyCheck}`;
      return {
        reply,
        actionView: 'pathways',
        highlightPathwayId: pathway.id,
        filterHomeBased: isHome
      };
    }
  }

  // 2. Time / home-based constraint queries
  if (
    q.includes('2 hour') || q.includes('3 hour') || q.includes('2–3') || q.includes('part time') ||
    q.includes('ghante') || q.includes('घंटे') || q.includes('तास') || q.includes('કલાક') ||
    q.includes('ঘণ্টা') || q.includes('மணி') || q.includes('గంటలు') || q.includes('گھنٹے') ||
    q.includes('home') || q.includes('ghar') || q.includes('घर') || q.includes('ઘરે')
  ) {
    return {
      reply: `${t(langCode, 'navDiscover')}: ${t(langCode, 'wizSub')}`,
      actionView: 'discover'
    };
  }

  // 3. Skill badge / assessment queries
  if (
    q.includes('badge') || q.includes('proof') || q.includes('check') || q.includes('test') || q.includes('assess') ||
    q.includes('बैज') || q.includes('बॅज') || q.includes('બેજ') || q.includes('ব্যাজ') ||
    q.includes('பேட்ஜ்') || q.includes('బ్యాడ్జ్') || q.includes('بیج')
  ) {
    return {
      reply: `${t(langCode, 'assessTitle')}: ${t(langCode, 'assessSub')}`,
      actionView: 'assess'
    };
  }

  // 4. Safety / scam / free / government schemes
  if (
    q.includes('scam') || q.includes('safe') || q.includes('free') || q.includes('fee') || q.includes('ncs') || q.includes('udyam') ||
    q.includes('सुरक्षित') || q.includes('मुफ़्त') || q.includes('मोफत') || q.includes('મફત') ||
    q.includes('নিরাপদ') || q.includes('பாதுகாப்') || q.includes('సురక్షిత') || q.includes('محفوظ')
  ) {
    return {
      reply: `${t(langCode, 'safetyTitle')}: ${t(langCode, 'safetyDesc')}`,
      actionView: 'help'
    };
  }

  // 5. Fallback helpful guidance in user's active language
  return {
    reply: `${t(langCode, 'sectionPathwaysTitle')} — ${t(langCode, 'talkHint')}`,
    actionView: 'pathways'
  };
}
