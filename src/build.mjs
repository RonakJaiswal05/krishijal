// KrishiJal site: one template, two languages.
// Run from the site folder:  node src/build.mjs
// Writes index.html (Hindi, the main page) and en.html (English). Edit the words in T below, never in the
// built files: they are overwritten on every build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writePages } from './pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// a version tag on the site's own CSS and JS, new on every build, so a browser never keeps an old copy
const V = Date.now().toString(36);

/* ------------------------------------------------------------------ gold line icons (drawn for the site, in
   the spirit of the label's own gold icons) */
const I = {
  roots: '<path d="M12 3v9"/><path d="M12 8C10 5.4 7.2 5 5.6 5.6 5.8 8.2 8.4 9.6 12 9"/><path d="M12 8c2-2.6 4.8-3 6.4-2.4-.2 2.6-2.8 4-6.4 3.4"/><path d="M3.5 13h17"/><path d="M12 13v7M12 16l-3.4 4M12 16l3.4 4M9.4 17.4 6.6 18M14.6 17.4l2.8.6"/>',
  drop: '<path d="M12 3.2c3.6 4.3 6.2 7.6 6.2 10.6a6.2 6.2 0 0 1-12.4 0c0-3 2.6-6.3 6.2-10.6z"/><path d="M9 14.4a3.1 3.1 0 0 0 3 2.8"/>',
  sprout: '<path d="M12 20v-7.5"/><path d="M12 12.5C12 9.3 9.7 7 6.2 7c0 3.2 2.3 5.5 5.8 5.5z"/><path d="M12 10.6c0-2.8 2.1-4.9 5.2-4.9 0 2.8-2.1 4.9-5.2 4.9z"/><path d="M3 20h18"/>',
  wheat: '<path d="M12 21V7"/><path d="M12 8C10.3 7.6 9.3 6.1 9.3 4.2c1.7.4 2.7 1.9 2.7 3.8zm0 0c1.7-.4 2.7-1.9 2.7-3.8-1.7.4-2.7 1.9-2.7 3.8z"/><path d="M12 13c-2-.3-3.5-1.9-3.7-4 2 .3 3.5 1.9 3.7 4zm0 0c2-.3 3.5-1.9 3.7-4-2 .3-3.5 1.9-3.7 4z"/><path d="M12 18c-2-.3-3.5-1.9-3.7-4 2 .3 3.5 1.9 3.7 4zm0 0c2-.3 3.5-1.9 3.7-4-2 .3-3.5 1.9-3.7 4z"/>',
  capsule: '<g transform="rotate(-38 12 12)"><rect x="3" y="8.7" width="18" height="6.6" rx="3.3"/><path d="M12 8.7v6.6"/></g>',
  glass: '<path d="M6 4h12l-1.6 15.3a1.6 1.6 0 0 1-1.6 1.4H9.2a1.6 1.6 0 0 1-1.6-1.4L6 4z"/><path d="M6.9 10.5h10.2"/><path d="M10 14.5h.01M13.5 16h.01"/>',
  stir: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.7 4.2v3.6h-3.6"/>',
  sprayer: '<rect x="5" y="8" width="9" height="12" rx="2"/><path d="M8 8V5h3v3"/><path d="M14 11h3.2l2.3-2.3"/><path d="M21 7.2l.8-.8M21.2 8.8l1 .2M20 6l.2-1"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/><path d="M8.5 14h2M13.5 14h2M8.5 17h2"/>',
  sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  rupee: '<path d="M7 4.5h10M7 8.5h10M7 4.5h3.8a4 4 0 0 1 0 8H7l7.5 7"/>',
  tag: '<path d="M3.5 12.2V4.5h7.7l9.3 9.3-7.7 7.7z"/><circle cx="7.8" cy="8.8" r="1.4"/>',
  factory: '<path d="M3 20.5V10l5 3v-3l5 3V6.5h3v14z"/><path d="M2.5 20.5h19M17.5 20.5v-11h3v11"/>',
  shield: '<path d="M12 3l7 3v5.2c0 4.5-3 8.3-7 9.8-4-1.5-7-5.3-7-9.8V6z"/><path d="M8.7 12.2l2.3 2.3 4.4-4.6"/>',
  leaf: '<path d="M5 19c0-8 5.6-13.2 14-14-.6 8.6-5.8 14-14 14z"/><path d="M5 19l8.2-8.2"/>',
  crop: '<path d="M12 20V9"/><path d="M12 9c-3.4 0-5.6-2.2-5.6-5.4 3.4 0 5.6 2.2 5.6 5.4zm0 3c3 0 5-2 5-4.8-3 0-5 2-5 4.8z"/><path d="M4 20h16"/>',
  rotate: '<path d="M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.8 3.4v3.9h-3.9"/><path d="M20 12a8 8 0 0 1-14.3 4.9"/><path d="M5.2 20.6v-3.9h3.9"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};
const ico = (k, cls = 'ico') => `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24">${I[k]}</svg></span>`;

/* ------------------------------------------------------------------ words */
const T = {
  hi: {
    lang: 'hi', file: 'index.html', other: 'en.html', otherLabel: 'English', otherLang: 'en',
    title: 'कृषिजल: फसलों के लिए ह्यूमिक और फुल्विक एसिड कैप्सूल',
    desc: 'पानी में घुलने वाले 30 कैप्सूल ₹1,200 में। एक कैप्सूल से 15 लीटर की टंकी बनती है, जड़ों, मिट्टी और उपज के लिए।',
    skip: 'सीधे जानकारी पर जाएं', logoAlt: 'कृषिजल (KrishiJal)', menu: 'मेन्यू', navAria: 'मुख्य', pause: 'फसलों की पट्टी रोकें',
    nav: { benefits: 'फायदे', bottle: 'बोतल', use: 'तरीका', calc: 'हिसाब', faq: 'सवाल' },
    mega: { col1: 'चार फायदे', col2: 'तीन कदम', cardTitle: 'सभी फसलों के लिए', cardLine: 'अनाज, दालें, सब्ज़ियाँ, फल', cardAlt: 'जुताई किए खेत में बीज बोती महिला किसान', faqAlt: 'जुताई किए खेत में बीज बोता किसान' },
    order: 'कृषिजल ऑर्डर करें',
    hero: {
      eyebrow: 'ह्यूमिक + फुल्विक एसिड · पानी में घुलने वाले कैप्सूल',
      h1: '<span class="gold">1 कैप्सूल, 15 लीटर,</span> पूरी फसल को ताकत',
      lead: 'कृषिजल का एक कैप्सूल 15 लीटर की टंकी में घोलकर छिड़कें। जड़ें मज़बूत, मिट्टी की सेहत बेहतर और उपज ज़्यादा।',
      second: 'बोतल घुमाकर देखें',
      trust: 'WHO-GMP प्लांट में बना · ISO 9001:2015 · मेक इन इंडिया',
      drag: 'माउस घुमाएं, बोतल घूमेगी',
      chips: [['roots', 'मज़बूत जड़ें'], ['drop', 'बेहतर जल धारण'], ['wheat', 'अधिक उपज']],
      alt: 'कृषिजल की सफ़ेद बोतल, सामने से: हरा-सुनहरा लेबल, 30 पानी में घुलने वाले कैप्सूल',
      facts: [['₹1,200', '30 कैप्सूल की बोतल'], ['₹40', 'एक टंकी का खर्च'], ['15–20 दिन', 'हर छिड़काव के बीच'], ['सभी फसलें', 'अनाज, सब्ज़ी, फल']],
    },
    crops: ['गेहूं', 'धान', 'मक्का', 'कपास', 'गन्ना', 'सोयाबीन', 'चना', 'सरसों', 'आलू', 'टमाटर', 'मिर्च', 'प्याज़', 'केला', 'अंगूर', 'अनार'],
    cropsLabel: 'सभी फसलों के लिए',
    benefits: {
      eyebrow: 'बोतल पर छपे चार फायदे',
      h2: 'फसल को चार फायदे',
      sub: 'ये चारों फायदे कृषिजल के लेबल पर लिखे हैं। खेत में इनका मतलब यह है:',
      items: [
        ['roots', 'roots', 'जड़ें मज़बूत करता है', 'मज़बूत जड़ वाला पौधा आँधी-पानी में टिका रहता है और मिट्टी से खुराक ले पाता है।', 'हाथ में मिट्टी समेत उखड़ा पौधा, घनी जड़ें दिखती हुईं'],
        ['water', 'drop', 'मिट्टी में पानी रोकता है', 'मिट्टी पानी को देर तक पकड़ कर रखती है, जिससे सिंचाई का पानी जड़ों के पास काम आता है।', 'पानी भरा धान का खेत, किनारे ताड़ के पेड़'],
        ['soil', 'sprout', 'मिट्टी की सेहत सुधारता है', 'मिट्टी की सेहत सुधरती है, और अगली फसल भी इसी मिट्टी में बोई जाती है।', 'लाल मिट्टी से निकलता टमाटर का नन्हा पौधा'],
        ['yield', 'wheat', 'उपज बढ़ाता है', 'जड़, पानी और मिट्टी ठीक हों, तो उसका नतीजा कटाई के समय दिखता है।', 'हरी गेहूं की भरी हुई बालियाँ'],
      ],
    },
    show: {
      h2: 'कृषिजल की बोतल, हर तरफ़ से',
      hint: 'नीचे स्क्रॉल करें, बोतल घूमेगी',
      chapters: [
        { side: 'सामने', title: 'लेबल का सामने वाला हिस्सा', items: [['capsule', 'ह्यूमिक और फुल्विक एसिड पाउडर कैप्सूल'], ['tag', '30 कैप्सूल, पानी में घुलने वाले'], ['crop', 'सभी फसलों के लिए उपयोगी'], ['leaf', '100% सुरक्षित और पर्यावरण के अनुकूल']] },
        { side: 'बगल में', title: 'लेबल पर छपा इस्तेमाल का तरीका', items: [['glass', 'घोलें: 1 कैप्सूल, 1 गिलास पानी'], ['stir', 'हिलाएं: पूरा घुलने तक'], ['sprayer', 'छिड़कें: 15 लीटर की टंकी से'], ['sun', 'सुबह या शाम, हर 15–20 दिन']] },
        { side: 'पीछे', title: 'कीमत, बैच और बनाने वाले', items: [['rupee', 'एमआरपी ₹1,200, सभी टैक्स सहित'], ['calendar', 'बैच KJ01102026: अक्टूबर 2026 से अक्टूबर 2028'], ['factory', 'यूनाइटेड न्यूट्रास्यूटिकल्स, WHO-GMP प्लांट, डेराबस्सी (पंजाब)'], ['shield', 'ISO 9001:2015 प्रमाणित कंपनी, मेक इन इंडिया']] },
      ],
      endTitle: '30 टंकी के लिए एक बोतल',
      endLine: '₹1,200, सभी टैक्स सहित। मार्केटिंग: ज़ोनेस्ट नैचुरल्स, अंधेरी ईस्ट, मुंबई।',
      alt: 'कृषिजल की बोतल, स्क्रॉल के साथ घूमती हुई',
    },
    use: {
      eyebrow: 'इस्तेमाल का तरीका',
      h2: '15 लीटर की टंकी, तीन कदम में तैयार',
      steps: [
        ['1 कैप्सूल पानी में घोलें', 'कैप्सूल खोलकर पाउडर 1 गिलास (200–250 मिली) साफ़ पानी में डालें। पूरा घुलने तक हिलाएं।', '1 कैप्सूल', 'स्टील के गिलास में डाला जा रहा साफ़ पानी'],
        ['टंकी में डालकर छिड़कें', 'घोल को 15 लीटर के स्प्रेयर में डालें, टंकी पानी से भरें और पूरी फसल पर बराबर छिड़कें।', '15 लीटर', 'मक्के के हरे खेत में पीठ पर स्प्रेयर से छिड़काव करता किसान'],
        ['हर 15–20 दिन में दोहराएं', 'छिड़काव सुबह या शाम को करें, जब धूप तेज़ न हो। दोपहर की धूप में न छिड़कें।', 'सुबह या शाम', 'पहाड़ी गाँव में गोभी और सरसों का खेत'],
      ],
    },
    promise: {
      label: 'हर बोतल पर लिखा वादा',
      text: 'कृषिजल की हर बोतल पर एक ही बात लिखी है: स्वस्थ मिट्टी, बेहतर फसल, <strong>खुशहाल किसान।</strong>',
      alt: 'पके सुनहरे धान के खेत में फसल काटती महिला किसान',
    },
    calc: {
      eyebrow: 'एक टंकी का खर्च ₹40',
      h2: 'आपके खेत का हिसाब',
      sub: 'एक कैप्सूल से 15 लीटर की एक टंकी बनती है। अपने खेत की गिनती चुनें, बोतलें और खर्च नीचे दिखेगा।',
      tanks: 'एक छिड़काव में कितनी टंकी', tanksHint: '15 लीटर वाली टंकी',
      sprays: 'पूरी फसल में कितने छिड़काव', spraysHint: 'हर 15–20 दिन पर एक',
      less: 'कम करें', more: 'बढ़ाएं',
      rTanks: 'कुल टंकी', rBottles: 'बोतलें', rCost: 'कुल खर्च',
      spare: (n) => n ? `${n} कैप्सूल बचेंगे` : 'एक भी कैप्सूल नहीं बचेगा',
      perTank: '1 बोतल = 30 कैप्सूल = 30 टंकी = ₹1,200',
      buy: (n) => `${n} बोतल ऑर्डर करें`,
    },
    faq: {
      h2: 'किसानों के आम सवाल',
      sub: 'जो सवाल यहाँ नहीं है, वह ऑर्डर पक्का करने वाले फ़ोन पर पूछ लें।',
      items: [
        ['crops', 'किन फसलों में डाल सकते हैं?', 'सभी फसलों में: अनाज, दालें, सब्ज़ियाँ, फल और नकदी फसलें। बोतल पर लिखा है “सभी फसलों के लिए उपयोगी”।'],
        ['dissolve', 'क्या कैप्सूल पूरा घुल जाता है?', 'हाँ, ये पानी में घुलने वाले पाउडर कैप्सूल हैं। कैप्सूल खोलकर सिर्फ़ पाउडर डालें और हिलाते रहें।'],
        ['safe', 'क्या कृषिजल सुरक्षित है?', 'बोतल पर “100% सुरक्षित और पर्यावरण के अनुकूल” लिखा है। यह उर्वरक नियंत्रण आदेश 1985 की अनुसूची VI, क्रम 9 के तहत आता है।'],
        ['shelf', 'बोतल कितने समय तक ठीक रहती है?', 'बनने की तारीख से 2 साल। बोतल के पीछे बैच, बनने की तारीख और आखिरी तारीख छपी है।'],
        ['acre', 'मेरे खेत में कितनी बोतलें लगेंगी?', 'यह आपकी टंकियों की गिनती पर है। ऊपर “आपके खेत का हिसाब” में अपनी गिनती डालकर देख लें।'],
      ],
    },
    form: {
      h2: 'कृषिजल का ऑर्डर',
      sub: 'फ़ॉर्म भरें, हम आपके नंबर पर फ़ोन करके ऑर्डर पक्का करेंगे।',
      priceName: 'कृषिजल, 30 कैप्सूल की 1 बोतल', priceNote: 'सभी टैक्स सहित', price: '₹1,200',
      alt: 'कृषिजल की बोतल, जिसे उंगली से घुमाकर देखा जा सकता है', turn: 'बोतल घुमाएं',
      name: 'आपका नाम', nameErr: 'अपना पूरा नाम लिखें।',
      phone: 'मोबाइल नंबर', phoneErr: '10 अंकों का मोबाइल नंबर लिखें।',
      village: 'गाँव या शहर', villageErr: 'अपने गाँव या शहर का नाम लिखें।',
      district: 'ज़िला और राज्य', districtErr: 'ज़िला और राज्य लिखें, जैसे: सीकर, राजस्थान।',
      qty: 'कितनी बोतलें', qtyErr: 'बोतलों की गिनती अंकों में लिखें, जैसे 2।',
      sent: 'आपका कृषिजल ऑर्डर मिल गया। हम जल्द फ़ोन करके ऑर्डर पक्का करेंगे।',
      note: 'ऑर्डर पक्का होने से पहले कोई पैसा नहीं लिया जाता।',
    },
    close: { h2: 'स्वस्थ मिट्टी से शुरू करें', line: '30 कैप्सूल, 30 टंकी, ₹1,200।' },
    footer: {
      lede: 'ज़ोनेस्ट नैचुरल्स द्वारा मार्केट किया गया, अंधेरी ईस्ट, मुंबई।',
      colA: 'जानकारी', colB: 'बोतल', colC: 'भाषा',
      links: { benefits: 'चार फायदे', use: 'इस्तेमाल का तरीका', calc: 'खेत का हिसाब', bottle: 'बोतल हर तरफ़ से', faq: 'आम सवाल' },
      privacy: 'गोपनीयता', terms: 'शर्तें', credits: 'फ़ोटो साभार: Wikimedia Commons',
    },
  },

  en: {
    lang: 'en', file: 'en.html', other: 'index.html', otherLabel: 'हिंदी', otherLang: 'hi',
    title: 'KrishiJal: humic and fulvic acid capsules for crops',
    desc: '30 water-soluble capsules for ₹1,200. One capsule makes a 15-litre spray tank, for the roots, the soil and the yield.',
    skip: 'Skip to content', logoAlt: 'KrishiJal (कृषिजल)', menu: 'Menu', navAria: 'Main', pause: 'Pause the crop strip',
    nav: { benefits: 'Benefits', bottle: 'Bottle', use: 'Method', calc: 'Calculator', faq: 'Questions' },
    mega: { col1: 'Four benefits', col2: 'Three steps', cardTitle: 'For all crops', cardLine: 'Grains, pulses, vegetables, fruit', cardAlt: 'Women farmers sowing seed in a ploughed field', faqAlt: 'A farmer sowing seed by hand in a ploughed field' },
    order: 'Order KrishiJal',
    hero: {
      eyebrow: 'Humic + fulvic acid · water-soluble capsules',
      h1: '<span class="gold">1 capsule, 15 litres,</span> a stronger crop',
      lead: 'Dissolve one KrishiJal capsule in a 15-litre tank and spray. Stronger roots, healthier soil and a bigger harvest.',
      second: 'Turn the bottle',
      trust: 'Made in a WHO-GMP plant · ISO 9001:2015 · Make in India',
      drag: 'Move the mouse to turn it',
      chips: [['roots', 'Strong roots'], ['drop', 'Holds water'], ['wheat', 'More yield']],
      alt: 'The white KrishiJal bottle from the front: a green and gold label, 30 water-soluble capsules',
      facts: [['₹1,200', 'a bottle of 30 capsules'], ['₹40', 'for each tank'], ['15–20 days', 'between sprays'], ['All crops', 'grains, vegetables, fruit']],
    },
    crops: ['Wheat', 'Paddy', 'Maize', 'Cotton', 'Sugarcane', 'Soybean', 'Chickpea', 'Mustard', 'Potato', 'Tomato', 'Chilli', 'Onion', 'Banana', 'Grapes', 'Pomegranate'],
    cropsLabel: 'For all crops',
    benefits: {
      eyebrow: 'Four benefits on the label',
      h2: 'Four benefits for your crop',
      sub: 'All four are printed on the KrishiJal label. This is what they mean in the field:',
      items: [
        ['roots', 'roots', 'Builds strong roots', 'A plant with strong roots stands through wind and rain and can draw food from the soil.', 'A hand holding an uprooted plant with its dense roots and soil'],
        ['water', 'drop', 'Holds water in the soil', 'The soil keeps water for longer, so each watering stays near the roots where it is needed.', 'A flooded paddy field with palm trees along its edge'],
        ['soil', 'sprout', 'Improves soil health', 'The soil gets healthier, and next season’s crop goes into the same soil.', 'A young tomato seedling coming up through red soil'],
        ['yield', 'wheat', 'Raises the yield', 'When the roots, the water and the soil are right, it shows at harvest.', 'Full green ears of wheat in a field'],
      ],
    },
    show: {
      h2: 'The KrishiJal bottle, from every side',
      hint: 'Scroll down and the bottle turns',
      chapters: [
        { side: 'Front', title: 'The front of the label', items: [['capsule', 'Humic and fulvic acid powder capsules'], ['tag', '30 capsules, water-soluble'], ['crop', 'For all crops'], ['leaf', '100% safe and eco-friendly']] },
        { side: 'Side', title: 'How to use it, printed on the label', items: [['glass', 'Dissolve: 1 capsule, 1 glass of water'], ['stir', 'Stir: until fully dissolved'], ['sprayer', 'Spray: from a 15-litre tank'], ['sun', 'Morning or evening, every 15–20 days']] },
        { side: 'Back', title: 'Price, batch and maker', items: [['rupee', 'MRP ₹1,200, all taxes included'], ['calendar', 'Batch KJ01102026: October 2026 to October 2028'], ['factory', 'United Nutraceuticals, a WHO-GMP plant in Derabassi (Punjab)'], ['shield', 'ISO 9001:2015 certified company, Make in India']] },
      ],
      endTitle: 'One bottle for 30 tanks',
      endLine: '₹1,200, all taxes included. Marketed by Zonest Naturals, Andheri East, Mumbai.',
      alt: 'The KrishiJal bottle, turning as you scroll',
    },
    use: {
      eyebrow: 'How to use it',
      h2: 'A 15-litre tank, ready in three steps',
      steps: [
        ['Dissolve 1 capsule in water', 'Open the capsule and tip the powder into 1 glass (200–250 ml) of clean water. Stir until it has fully dissolved.', '1 capsule', 'Clean water being poured into a steel glass'],
        ['Pour it in the tank and spray', 'Pour the solution into a 15-litre sprayer, top the tank up with water and spray the whole crop evenly.', '15 litres', 'A farmer spraying a green maize field with a backpack sprayer'],
        ['Repeat every 15–20 days', 'Spray in the morning or the evening, when the sun is not strong. Do not spray in the midday sun.', 'Morning or evening', 'A cabbage and mustard field in a hill village'],
      ],
    },
    promise: {
      label: 'The line on every bottle',
      text: 'Every bottle of KrishiJal carries the same line: healthy soil, better crop, <strong>happy farmer.</strong>',
      alt: 'A woman harvesting a field of ripe golden paddy',
    },
    calc: {
      eyebrow: '₹40 for each tank',
      h2: 'Work out your field',
      sub: 'One capsule makes one 15-litre tank. Set the numbers for your field and the bottles and cost show below.',
      tanks: 'Tanks for one spray', tanksHint: 'A 15-litre tank',
      sprays: 'Sprays in the season', spraysHint: 'One every 15–20 days',
      less: 'Fewer', more: 'More',
      rTanks: 'Tanks in all', rBottles: 'Bottles', rCost: 'Total cost',
      spare: (n) => n ? `${n} capsules left over` : 'No capsules left over',
      perTank: '1 bottle = 30 capsules = 30 tanks = ₹1,200',
      buy: (n) => `Order ${n} ${n === 1 ? 'bottle' : 'bottles'}`,
    },
    faq: {
      h2: 'Questions farmers ask',
      sub: 'If your question is not here, ask it when we call to confirm your order.',
      items: [
        ['crops', 'Which crops can I use it on?', 'All crops: grains, pulses, vegetables, fruit and cash crops. The bottle says “for all crops”.'],
        ['dissolve', 'Does the capsule dissolve fully?', 'Yes, these are water-soluble powder capsules. Open the capsule, add only the powder and keep stirring.'],
        ['safe', 'Is KrishiJal safe?', 'The bottle says “100% safe and eco-friendly”. It comes under Schedule VI, Serial No. 9 of the Fertiliser Control Order, 1985.'],
        ['shelf', 'How long does a bottle keep?', 'Two years from the date it is made. The batch, the date it was made and the expiry date are printed on the back.'],
        ['acre', 'How many bottles will my field need?', 'That depends on how many tanks you spray. Put your numbers into “Work out your field” above.'],
      ],
    },
    form: {
      h2: 'Your KrishiJal order',
      sub: 'Fill in the form and we will call your number to confirm the order.',
      priceName: 'KrishiJal, 1 bottle of 30 capsules', priceNote: 'All taxes included', price: '₹1,200',
      alt: 'The KrishiJal bottle, which you can turn with a finger', turn: 'Turn the bottle',
      name: 'Your name', nameErr: 'Write your full name.',
      phone: 'Mobile number', phoneErr: 'Write a 10-digit mobile number.',
      village: 'Village or town', villageErr: 'Write the name of your village or town.',
      district: 'District and state', districtErr: 'Write the district and state, for example: Sikar, Rajasthan.',
      qty: 'How many bottles', qtyErr: 'Write how many bottles as a number, for example 2.',
      sent: 'Your KrishiJal order is in. We will call you soon to confirm it.',
      note: 'No money is taken before your order is confirmed.',
    },
    close: { h2: 'Start with healthy soil', line: '30 capsules, 30 tanks, ₹1,200.' },
    footer: {
      lede: 'Marketed by Zonest Naturals, Andheri East, Mumbai.',
      colA: 'About', colB: 'Bottle', colC: 'Language',
      links: { benefits: 'Four benefits', use: 'How to use', calc: 'Work out your field', bottle: 'Every side of the bottle', faq: 'Questions' },
      privacy: 'Privacy', terms: 'Terms', credits: 'Photographs via Wikimedia Commons',
    },
  },
};

/* ------------------------------------------------------------------ pictures (stand-ins, but the client's own) */
const ph = (id, w, h, subject, pos) => ({
  src: `assets/img/photo-${id}-960.webp`, w, h, subject, pos,
  set: `assets/img/photo-${id}-500.webp 500w, assets/img/photo-${id}-960.webp 960w`,
});
const P = {
  roots: ph('f196191404', 960, 1438, 'roots', '50% 55%'),
  water: ph('f112352863', 960, 637, 'paddy field with water', '42% 50%'),
  soil: ph('f193577959', 960, 640, 'seedling in soil', '46% 50%'),
  yield: ph('f81991219', 960, 640, 'wheat ears', '50% 50%'),
  glass: ph('f78702872', 960, 1707, 'water poured into a glass', '50% 58%'),
  spray: ph('f85657278', 960, 720, 'farmer spraying a field', '52% 50%'),
  field: ph('f110217752', 960, 641, 'vegetable field', '50% 50%'),
  sow: { src: 'assets/img/photo-f187187880-500.webp', w: 500, h: 333, subject: 'farmers sowing', pos: '50% 50%' },
};
const img = (p, alt, sizes, cls = '') => `<img${cls ? ` class="${cls}"` : ''} src="${p.src}" srcset="${p.set}" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${alt}" loading="lazy" decoding="async" data-source="stand-in" data-subject="${p.subject}" style="object-position: ${p.pos}">`;

const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const menuLine = { hi: ['पौधा आँधी-पानी में टिका रहे', 'सिंचाई का पानी काम आए', 'अगली फसल के लिए भी', 'नतीजा कटाई पर दिखे'], en: ['The plant stands firm', 'Each watering lasts', 'Good for next season too', 'It shows at harvest'] };
const stepLine = { hi: ['1 गिलास, 200–250 मिली', '15 लीटर का स्प्रेयर', 'सुबह या शाम'], en: ['1 glass, 200–250 ml', 'A 15-litre sprayer', 'Morning or evening'] };
const marquee = (t) => {
  const row = t.crops.map((c) => `<span>${c}</span>`).join(ico('crop', 'ico ico--sm'));
  return `${ico('crop', 'ico ico--sm')}${row}${ico('crop', 'ico ico--sm')}`;
};

/* ------------------------------------------------------------------ the page */
const page = (t) => `<!doctype html>
<html lang="${t.lang}" data-type="product" data-radius="soft" data-buttons="block" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="${t.title}">
<meta property="og:description" content="${t.desc}">
<meta property="og:image" content="share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.png" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="theme-color" content="#17221b">
<link rel="alternate" hreflang="${t.otherLang}" href="${t.other}">
<!-- <link rel="canonical" href="https://[the client's domain]/"> : add once the domain is known -->
<meta name="site-kind" content="other">
<meta name="page-type" content="product">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<!-- Devanagari first: Tiro Devanagari Hindi (headings, a serif like the logo's "Krishi") and Mukta (text), both
     with Latin for the English page -->
<link href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;500;600&family=Tiro+Devanagari+Hindi&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/client/bottle-front.webp">
<link rel="stylesheet" href="assets/system.css">
<link rel="stylesheet" href="assets/ui/cards.css">
<link rel="stylesheet" href="assets/motion/motion.css">
<link rel="stylesheet" href="assets/layout/layout.css">
<style>
:root {
  /* the brand's own colours: the label's cream and green, its dark studio green and gold */
  --p-bg: #f8f3e2; --p-surface: #efe6cb; --p-ink: #12301b; --p-muted: #566754;
  --p-accent: #1e5c2e; --p-accent-ink: #f8f3e2; --p-action: #1e5c2e; --p-action-ink: #f8f3e2;
  --p-inv-bg: #17221b; --p-inv-surface: #223024; --p-inv-ink: #f8f3e2; --p-inv-muted: #bcc4ad;
  --p-inv-accent: #f2b92b; --p-inv-accent-ink: #17221b; --p-inv-action: #f2b92b; --p-inv-action-ink: #17221b;
  --font-display: "Tiro Devanagari Hindi", Georgia, serif;
  --font-text: "Mukta", system-ui, sans-serif;
  --display-weight: 400; --display-tracking: 0em; --display-tracking-xl: 0em; --display-axes: normal;
}
</style>
<link rel="stylesheet" href="assets/client/site.css?v=${V}">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="assets/moments/moments.js">
<link rel="modulepreload" href="assets/moments/lib.js">
<link rel="modulepreload" href="assets/moments/word-highlight/moment.js">
</head>
<body>
<header class="nav nav--tone">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">${t.skip}</a>
    <a class="nav__logo" href="#top"><img src="assets/client/logo-210.webp" alt="${t.logoAlt}" width="210" height="101"></a>
    <nav class="nav__links" aria-label="${t.navAria}">
      <div class="nav__item">
        <a class="nav__link" href="#benefits">${t.nav.benefits} ${chev}</a>
        <div class="nav__menu">
          <div class="wrap grid">
            <div class="menu-col span-3">
              <p class="t-label">${t.mega.col1}</p>
${t.benefits.items.map(([id, , title], i) => `              <a href="#${id}">${title}<span>${menuLine[t.lang][i]}</span></a>`).join('\n')}
            </div>
            <div class="menu-col span-3">
              <p class="t-label">${t.mega.col2}</p>
${t.use.steps.map(([title], i) => `              <a href="#step-${i + 1}">${title}<span>${stepLine[t.lang][i]}</span></a>`).join('\n')}
            </div>
            <a class="menu-card span-3 start-10" href="#faq-crops">
              <div class="panel"><img class="frame__img" src="${P.sow.src}" width="${P.sow.w}" height="${P.sow.h}" alt="${t.mega.cardAlt}" style="object-position: ${P.sow.pos}" data-source="stand-in" data-subject="${P.sow.subject}"></div>
              <span class="t-card">${t.mega.cardTitle}</span>
              <span class="t-small muted">${t.mega.cardLine}</span>
            </a>
          </div>
        </div>
      </div>
      <div class="nav__item"><a class="nav__link" href="#bottle">${t.nav.bottle}</a></div>
      <div class="nav__item"><a class="nav__link" href="#use">${t.nav.use}</a></div>
      <div class="nav__item"><a class="nav__link" href="#calc">${t.nav.calc}</a></div>
      <div class="nav__item"><a class="nav__link" href="#faq">${t.nav.faq}</a></div>
    </nav>
    <div class="nav__actions">
      <a class="nav__link" href="${t.other}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.otherLabel}</a>
      <a class="btn btn--primary" href="#order">${t.order}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="${t.menu}">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>

<main id="top">
  <!-- CLIENT FILE hero: the bottle is cut out of KrishiJal_360_turntable.mp4 (assets/client/cut/c00-c79.webp, one frame
       every 4.5 degrees; bottle-front.webp the sharp front view). It spins once on load, then turns to follow the
       pointer (a drag on a phone). The field behind it is a stand-in photograph (mirrored) for the client's own. -->
  <section class="hero kj-hero" data-enter aria-labelledby="hero-h">
    <picture class="kj-hero__bg">
      <source media="(max-width: 1023px)" srcset="assets/client/hero-field-phone.webp" width="760" height="905">
      <img src="assets/client/hero-field-1440.webp" srcset="assets/client/hero-field-1440.webp 1440w, assets/client/hero-field-2400.webp 2400w" sizes="100vw" width="2400" height="1412" alt="" fetchpriority="high" data-source="stand-in" data-subject="wheat field at sunrise">
    </picture>
    <div class="kj-hero__shade" aria-hidden="true"></div>
    <p class="kj-hero__word" aria-hidden="true">${t.lang === 'hi' ? 'कृषिजल' : 'KrishiJal'}</p>
    <div class="wrap kj-hero__grid">
      <div class="kj-hero__text">
        <p class="eyebrow">${ico('leaf', 'ico ico--sm')}${t.hero.eyebrow}</p>
        <h1 id="hero-h">${t.hero.h1}</h1>
        <p class="kj-hero__lead">${t.hero.lead}</p>
        <div class="btn-row"><a class="btn btn--primary" href="#order">${t.order}${arrow}</a><a class="btn btn--secondary" href="#bottle">${t.hero.second}</a></div>
        <p class="kj-hero__trust">${ico('shield', 'ico ico--sm')}${t.hero.trust}</p>
      </div>
      <div class="kj-hero__stage" data-hero-bottle>
        <div class="kj-hero__glow" aria-hidden="true"></div>
        <div class="kj-hero__ring" aria-hidden="true"></div>
        <img class="kj-hero__bottle" src="assets/client/bottle-front.webp" width="560" height="1035" alt="${t.hero.alt}" draggable="false" data-source="client" data-subject="product">
        <div class="kj-hero__shadow" aria-hidden="true"></div>
        <ul class="kj-hero__chips" aria-label="${t.benefits.eyebrow}">
${t.hero.chips.map(([icon, text], i) => `          <li class="chip chip--${i + 1}">${ico(icon, 'ico ico--ring')}<span>${text}</span></li>`).join('\n')}
        </ul>
        <p class="kj-hero__drag" aria-hidden="true">${ico('rotate', 'ico ico--sm')}${t.hero.drag}</p>
      </div>
    </div>
    <dl class="wrap kj-hero__facts">
${t.hero.facts.map(([v, k]) => `      <div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n')}
    </dl>
    <div class="goldline" aria-hidden="true"></div>
  </section>

  <section class="section benefits" id="benefits" aria-labelledby="benefits-h">
    <div class="marquee" data-marquee>
      <div class="marquee__track">${marquee(t)}</div>
      <div class="marquee__track" aria-hidden="true">${marquee(t)}</div>
      <button class="marquee__pause" type="button" aria-pressed="false" aria-label="${t.pause}"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3" width="2.6" height="10" rx="1"/><rect x="9.4" y="3" width="2.6" height="10" rx="1"/></svg></button>
    </div>
    <div class="wrap">
      <div class="section-head section-head--row">
        <div>
          <p class="eyebrow">${ico('leaf', 'ico ico--sm')}${t.benefits.eyebrow}</p>
          <h2 id="benefits-h">${t.benefits.h2}</h2>
        </div>
        <p class="benefits__sub">${t.benefits.sub}</p>
      </div>
      <div class="grid benefit-grid">
${t.benefits.items.map(([id, icon, title, body, alt], i) => `        <article class="benefit span-3" id="${id}">
          <div class="benefit__media m-zoom">${img(P[id], alt, '(min-width: 1024px) 302px, (min-width: 640px) 45vw, 92vw')}</div>
          <div class="benefit__body">
            <span class="benefit__num">0${i + 1}</span>
            ${ico(icon, 'ico ico--ring')}
            <h3>${title}</h3>
            <p>${body}</p>
          </div>
        </article>`).join('\n')}
      </div>
    </div>
  </section>

  <!-- CLIENT FILE turntable: assets/client/cut/c00-c79.webp, the bottle cut out of every 3rd frame of KrishiJal_360_turntable.mp4.
       The bottle turns with the scroll: front (frame 0), the how-to panel (33), the price panel (50), front again. -->
  <section class="showcase ground-inverse" id="bottle" data-showcase aria-labelledby="bottle-h">
    <div class="showcase__stage">
      <div class="wrap showcase__grid">
        <div class="showcase__head">
          <h2 id="bottle-h">${t.show.h2}</h2>
          <p class="showcase__hint">${ico('rotate', 'ico ico--sm')}<span>${t.show.hint}</span></p>
        </div>
        <p class="showcase__big" aria-hidden="true" data-deg>0°</p>
        <div class="showcase__bottle">
          <div class="showcase__glow" aria-hidden="true"></div>
          <img class="showcase__img" src="assets/client/cut/c00.webp" width="480" height="887" alt="${t.show.alt}" data-source="client" data-subject="product">
          <div class="showcase__orbit" aria-hidden="true"></div>
        </div>
        <ol class="showcase__chapters">
${t.show.chapters.map((c, i) => `          <li class="chapter" data-chapter="${i}" data-frame="${[0, 33, 50][i]}">
            <p class="chapter__side"><span>0${i + 1}</span>${c.side}</p>
            <h3>${c.title}</h3>
            <ul class="chapter__list">
${c.items.map(([icon, text]) => `              <li>${ico(icon)}<span>${text}</span></li>`).join('\n')}
            </ul>
          </li>`).join('\n')}
          <li class="chapter chapter--end" data-chapter="3" data-frame="0">
            <h3>${t.show.endTitle}</h3>
            <p>${t.show.endLine}</p>
            <a class="btn btn--primary" href="#order">${t.order}${arrow}</a>
          </li>
        </ol>
        <div class="showcase__dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      </div>
    </div>
  </section>

  <section class="section use" id="use" aria-labelledby="use-h">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${ico('leaf', 'ico ico--sm')}${t.use.eyebrow}</p>
        <h2 id="use-h">${t.use.h2}</h2>
      </div>
      <ol class="grid steps">
${t.use.steps.map(([title, body, chip, alt], i) => `        <li class="step span-4" id="step-${i + 1}">
          <div class="step__media m-zoom">${img([P.glass, P.spray, P.field][i], alt, '(min-width: 1024px) 410px, 92vw')}<span class="step__num">${i + 1}</span></div>
          <div class="step__body">
            <p class="step__chip">${ico(['capsule', 'sprayer', 'sun'][i], 'ico ico--sm')}${chip}</p>
            <h3>${title}</h3>
            <p>${body}</p>
          </div>
        </li>`).join('\n')}
      </ol>
    </div>
  </section>

  <section class="section promise" id="promise" data-moment="word-highlight" aria-labelledby="promise-h">
    <img class="promise__bg" src="assets/img/photo-f188565768-960.webp" srcset="assets/img/photo-f188565768-960.webp 960w, assets/img/photo-f188565768-1440.webp 1440w" sizes="100vw" width="1440" height="960" alt="" loading="lazy" decoding="async" data-source="stand-in" data-subject="paddy harvest">
    <div class="wrap">
      <p class="eyebrow" id="promise-h">${ico('leaf', 'ico ico--sm')}${t.promise.label}</p>
      <p class="mo-wh__text">${t.promise.text}</p>
    </div>
  </section>

  <section class="section calc" id="calc" aria-labelledby="calc-h">
    <div class="wrap grid grid--top">
      <div class="span-5 calc__intro">
        <div class="section-head">
          <p class="eyebrow">${ico('rupee', 'ico ico--sm')}${t.calc.eyebrow}</p>
          <h2 id="calc-h">${t.calc.h2}</h2>
          <p>${t.calc.sub}</p>
        </div>
        <div class="calc__inputs" data-calc data-lang="${t.lang}">
          <div class="stepper">
            <label for="c-tanks-${t.lang}">${t.calc.tanks}<span>${t.calc.tanksHint}</span></label>
            <div class="stepper__ctl">
              <button type="button" data-step="-1" aria-label="${t.calc.less}: ${t.calc.tanks}">${ico('minus')}</button>
              <input id="c-tanks-${t.lang}" type="text" inputmode="numeric" value="10" data-tanks autocomplete="off">
              <button type="button" data-step="1" aria-label="${t.calc.more}: ${t.calc.tanks}">${ico('plus')}</button>
            </div>
          </div>
          <div class="stepper">
            <label for="c-sprays-${t.lang}">${t.calc.sprays}<span>${t.calc.spraysHint}</span></label>
            <div class="stepper__ctl">
              <button type="button" data-step="-1" aria-label="${t.calc.less}: ${t.calc.sprays}">${ico('minus')}</button>
              <input id="c-sprays-${t.lang}" type="text" inputmode="numeric" value="4" data-sprays autocomplete="off">
              <button type="button" data-step="1" aria-label="${t.calc.more}: ${t.calc.sprays}">${ico('plus')}</button>
            </div>
          </div>
        </div>
      </div>
      <div class="span-6 start-7 calc__result ground-inverse" aria-live="polite">
        <dl class="calc__nums">
          <div><dt>${t.calc.rTanks}</dt><dd data-out="tanks">40</dd></div>
          <div><dt>${t.calc.rBottles}</dt><dd data-out="bottles">2</dd></div>
          <div class="calc__cost"><dt>${t.calc.rCost}</dt><dd data-out="cost">₹2,400</dd></div>
        </dl>
        <p class="calc__spare" data-out="spare">${t.calc.spare(20)}</p>
        <p class="calc__rule">${ico('capsule', 'ico ico--sm')}${t.calc.perTank}</p>
        <a class="btn btn--primary calc__buy" href="#order" data-out="buy">${t.calc.buy(2)}${arrow}</a>
      </div>
    </div>
  </section>

  <section class="section ground-surface faq-section" id="faq" aria-labelledby="faq-h">
    <div class="wrap grid grid--top">
      <div class="span-5">
        <div class="section-head">
          <h2 id="faq-h">${t.faq.h2}</h2>
          <p>${t.faq.sub}</p>
        </div>
        <figure class="faq__photo m-zoom"><img src="assets/img/photo-f107739296-960.webp" srcset="assets/img/photo-f107739296-500.webp 500w, assets/img/photo-f107739296-960.webp 960w" sizes="(min-width: 1024px) 519px, 92vw" width="960" height="640" alt="${t.mega.faqAlt}" loading="lazy" decoding="async" data-source="stand-in" data-subject="farmer sowing"></figure>
      </div>
      <div class="faq span-6 start-7">
${t.faq.items.map(([id, q, a]) => `        <div class="faq__item" id="faq-${id}"><h3>${q}</h3><p>${a}</p></div>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="section order" id="order" aria-labelledby="order-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="order-h">${t.form.h2}</h2>
        <p>${t.form.sub}</p>
      </div>
      <div class="grid grid--top order-grid">
        <div class="order__card span-6">
          <div class="order__price"><div><p class="order__name">${t.form.priceName}</p><p class="t-small muted">${t.form.priceNote}</p></div><p class="order__amount">${t.form.price}</p></div>
          <!-- the order goes to the client's form service once data-endpoint holds its address; until then the
               mailto below is a stand-in (order@krishijal.example) and the page shows no "sent" line -->
          <form class="form" action="mailto:order@krishijal.example" method="post" enctype="text/plain" data-endpoint="" data-sent="${t.form.sent}" novalidate>
            <div class="field"><label for="f-name-${t.lang}">${t.form.name}</label>
              <input id="f-name-${t.lang}" name="name" type="text" autocomplete="name" required aria-describedby="f-name-${t.lang}-err">
              <p class="field__error" id="f-name-${t.lang}-err" hidden>${t.form.nameErr}</p></div>
            <div class="field"><label for="f-phone-${t.lang}">${t.form.phone}</label>
              <input id="f-phone-${t.lang}" name="phone" type="tel" autocomplete="tel" inputmode="numeric" pattern="[0-9 +-]{10,15}" required aria-describedby="f-phone-${t.lang}-err">
              <p class="field__error" id="f-phone-${t.lang}-err" hidden>${t.form.phoneErr}</p></div>
            <div class="field"><label for="f-village-${t.lang}">${t.form.village}</label>
              <input id="f-village-${t.lang}" name="village" type="text" autocomplete="address-level3" required aria-describedby="f-village-${t.lang}-err">
              <p class="field__error" id="f-village-${t.lang}-err" hidden>${t.form.villageErr}</p></div>
            <div class="field"><label for="f-district-${t.lang}">${t.form.district}</label>
              <input id="f-district-${t.lang}" name="district" type="text" autocomplete="address-level2" required aria-describedby="f-district-${t.lang}-err">
              <p class="field__error" id="f-district-${t.lang}-err" hidden>${t.form.districtErr}</p></div>
            <div class="field"><label for="f-qty-${t.lang}">${t.form.qty}</label>
              <input id="f-qty-${t.lang}" name="bottles" type="text" inputmode="numeric" pattern="[0-9]{1,3}" autocomplete="off" required value="1" data-qty aria-describedby="f-qty-${t.lang}-err">
              <p class="field__error" id="f-qty-${t.lang}-err" hidden>${t.form.qtyErr}</p></div>
            <div class="btn-row order__submit"><button class="btn btn--primary" type="submit">${t.order}</button></div>
            <p class="form__status" role="status" data-form-status></p>
            <p class="t-small muted">${t.form.note}</p>
          </form>
        </div>
        <div class="turn order__turn span-6 start-7 ground-inverse" data-turn data-frames="80" data-start="70">
          <img class="turn__img" src="assets/client/cut/c70.webp" width="480" height="887" alt="${t.form.alt}" draggable="false" loading="lazy" data-source="client" data-subject="product">
          <div class="turn__controls">
            <label class="turn__label" for="turn-range-${t.lang}">${ico('rotate', 'ico ico--sm')}${t.form.turn}</label>
            <input class="turn__range" id="turn-range-${t.lang}" type="range" min="0" max="79" step="1" value="70">
          </div>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
  <div class="goldline goldline--top" aria-hidden="true"></div>
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">${t.close.h2}</h2>
        <p class="t-small muted">${t.close.line}</p>
      </div>
      <a class="btn btn--primary btn--xl" href="#order">${t.order}${arrow}</a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo footer__logo" href="#top"><img src="assets/client/logo-420.webp" alt="${t.logoAlt}" width="420" height="202" loading="lazy"></a>
          <p class="footer__lede">${t.footer.lede}</p>
        </div>
        <div class="span-2 start-7 footer__col"><h3>${t.footer.colA}</h3><ul><li><a href="#benefits">${t.footer.links.benefits}</a></li><li><a href="#use">${t.footer.links.use}</a></li><li><a href="#calc">${t.footer.links.calc}</a></li></ul></div>
        <div class="span-2 footer__col"><h3>${t.footer.colB}</h3><ul><li><a href="#bottle">${t.footer.links.bottle}</a></li><li><a href="#faq">${t.footer.links.faq}</a></li></ul></div>
        <div class="span-2 footer__col"><h3>${t.footer.colC}</h3><ul><li><a href="${t.other}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.otherLabel}</a></li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 Zonest Naturals &nbsp; <a href="privacy.html">${t.footer.privacy}</a> &nbsp; <a href="terms.html">${t.footer.terms}</a></span>
        <div class="socials"></div>
        <a class="credits" href="credits.html">${t.footer.credits}</a>
      </div>
    </div>
  </div>
</footer>

<nav class="actionbar" aria-label="${t.order}">
  <a class="btn btn--primary" href="#order">${t.order}</a>
</nav>

<script id="calc-words" type="application/json">${JSON.stringify({
  spare: [t.calc.spare(0), t.calc.spare(1).replace('1', '{n}')],
  buy: t.lang === 'hi' ? ['{n} बोतल ऑर्डर करें', '{n} बोतल ऑर्डर करें'] : ['Order {n} bottle', 'Order {n} bottles'],
})}</script>
<script type="module" src="assets/system.js"></script>
<script type="module" src="assets/motion/motion.js"></script>
<script type="module" src="assets/layout/layout.js"></script>
<script type="module" src="assets/client/site.js?v=${V}"></script>
</body>
</html>
`;

const credits = fs.existsSync(path.join(root, 'src/credits-line.html')) ? fs.readFileSync(path.join(root, 'src/credits-line.html'), 'utf8').trim() : '';
for (const lang of ['hi', 'en']) {
  const html = page(T[lang]).replace('<!--CREDITS-->', credits);
  fs.writeFileSync(path.join(root, T[lang].file), html);
  console.log('wrote', T[lang].file, html.length, 'bytes');
}

writePages(root);
