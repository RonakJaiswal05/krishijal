// KrishiJal site: one template, two languages. The page is the krishi kendra counter: the bottle on the shop
// counter with its price tag, the order written up like the shopkeeper's carbon-copy bill.
// Run from the site folder:  node src/build.mjs
// Writes index.html (Hindi, the main page), en.html (English) and the small pages. Edit the words in T below,
// never in the built files: they are overwritten on every build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writePages } from './pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const V = Date.now().toString(36); // a new version tag on every build, so browsers never keep an old copy
// the client's order form service (Formspree, Google Apps Script...): empty = preview, the slip sends nothing
const ORDER_ENDPOINT = '';

/* ------------------------------------------------------------------ line icons, one stroke family */
const I = {
  roots: '<path d="M12 3v9"/><path d="M12 8C10 5.4 7.2 5 5.6 5.6 5.8 8.2 8.4 9.6 12 9"/><path d="M12 8c2-2.6 4.8-3 6.4-2.4-.2 2.6-2.8 4-6.4 3.4"/><path d="M3.5 13h17"/><path d="M12 13v7M12 16l-3.4 4M12 16l3.4 4M9.4 17.4 6.6 18M14.6 17.4l2.8.6"/>',
  drop: '<path d="M12 3.2c3.6 4.3 6.2 7.6 6.2 10.6a6.2 6.2 0 0 1-12.4 0c0-3 2.6-6.3 6.2-10.6z"/><path d="M9 14.4a3.1 3.1 0 0 0 3 2.8"/>',
  sprout: '<path d="M12 20v-7.5"/><path d="M12 12.5C12 9.3 9.7 7 6.2 7c0 3.2 2.3 5.5 5.8 5.5z"/><path d="M12 10.6c0-2.8 2.1-4.9 5.2-4.9 0 2.8-2.1 4.9-5.2 4.9z"/><path d="M3 20h18"/>',
  wheat: '<path d="M12 21V7"/><path d="M12 8C10.3 7.6 9.3 6.1 9.3 4.2c1.7.4 2.7 1.9 2.7 3.8zm0 0c1.7-.4 2.7-1.9 2.7-3.8-1.7.4-2.7 1.9-2.7 3.8z"/><path d="M12 13c-2-.3-3.5-1.9-3.7-4 2 .3 3.5 1.9 3.7 4zm0 0c2-.3 3.5-1.9 3.7-4-2 .3-3.5 1.9-3.7 4z"/><path d="M12 18c-2-.3-3.5-1.9-3.7-4 2 .3 3.5 1.9 3.7 4zm0 0c2-.3 3.5-1.9 3.7-4-2 .3-3.5 1.9-3.7 4z"/>',
  rotate: '<path d="M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.8 3.4v3.9h-3.9"/><path d="M20 12a8 8 0 0 1-14.3 4.9"/><path d="M5.2 20.6v-3.9h3.9"/>',
  minus: '<path d="M6 12h12"/>',
  plus: '<path d="M12 6v12M6 12h12"/>',
  arrow: '<path d="M5 12h13M13 6l6 6-6 6"/>',
  check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
  phone: '<path d="M6.6 3.5h2.6l1.4 4.1-2 1.4a12 12 0 0 0 6.4 6.4l1.4-2 4.1 1.4v2.6A1.9 1.9 0 0 1 18.6 19 15.6 15.6 0 0 1 5 5.4a1.9 1.9 0 0 1 1.6-1.9z"/>',
  truck: '<path d="M2.5 6.5h11v9h-11z"/><path d="M13.5 9.5h4l3 3v3h-7"/><circle cx="6.5" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>',
  shield: '<path d="M12 3l7 3v5.2c0 4.5-3 8.3-7 9.8-4-1.5-7-5.3-7-9.8V6z"/><path d="M8.7 12.2l2.3 2.3 4.4-4.6"/>',
};
const ico = (k, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;

// the three things the dose is made of, drawn for the page: a capsule, a glass of water, a 15-litre sprayer
const ART = {
  capsule: `<svg class="art art--capsule" viewBox="0 0 120 120" aria-hidden="true">
      <g transform="rotate(-35 60 60)"><rect x="18" y="44" width="84" height="32" rx="16" fill="#fff8d9" stroke="#0e4a2a" stroke-width="4"/>
      <path d="M60 44h26a16 16 0 0 1 0 32H60z" fill="#ffd84c" stroke="#0e4a2a" stroke-width="4"/>
      <path d="M30 54c4-3 10-4 16-4" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".9"/></g>
      <g class="art__dust" fill="#8a5a2b"><circle cx="78" cy="92" r="3"/><circle cx="88" cy="100" r="2.4"/><circle cx="70" cy="102" r="2"/></g></svg>`,
  glass: `<svg class="art art--glass" viewBox="0 0 120 120" aria-hidden="true">
      <path d="M30 18h60l-7 86a6 6 0 0 1-6 5H43a6 6 0 0 1-6-5z" fill="#eaf6f2" stroke="#0e4a2a" stroke-width="4" stroke-linejoin="round"/>
      <path class="art__water" d="M35 50h50l-4.6 53a3 3 0 0 1-3 2.6H42.6a3 3 0 0 1-3-2.6z" fill="#9fd3c7"/>
      <path class="art__swirl" d="M44 66c8-6 22-6 32 0M42 82c10 6 24 6 34 0" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M40 30h8" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`,
  tank: `<svg class="art art--tank" viewBox="0 0 120 120" aria-hidden="true">
      <rect x="26" y="26" width="56" height="80" rx="10" fill="#1d7a46" stroke="#0e4a2a" stroke-width="4"/>
      <rect x="40" y="14" width="22" height="14" rx="3" fill="#ffd84c" stroke="#0e4a2a" stroke-width="4"/>
      <path class="art__level" d="M30 56h48v40a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z" fill="#46a36a"/>
      <path d="M82 46h12l10-10" stroke="#0e4a2a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M104 36l6-4M105 40l7 1M102 32l1-7" stroke="#9fd3c7" stroke-width="3" stroke-linecap="round"/>
      <text x="54" y="84" text-anchor="middle" font-family="Khand, sans-serif" font-weight="700" font-size="22" fill="#fff8d9">15L</text></svg>`,
};

/* ------------------------------------------------------------------ words */
const T = {
  hi: {
    lang: 'hi', file: 'index.html', other: 'en.html', otherLabel: 'English', otherLang: 'en',
    title: 'कृषिजल: 1 कैप्सूल से 15 लीटर की टंकी, ह्यूमिक और फुल्विक एसिड',
    desc: 'कृषिजल ह्यूमिक और फुल्विक एसिड पाउडर कैप्सूल: 30 कैप्सूल ₹1,200 में, डिलीवरी पर भुगतान। एक कैप्सूल से 15 लीटर की टंकी।',
    skip: 'सीधे जानकारी पर जाएं', logoAlt: 'कृषिजल', navAria: 'पेज के हिस्से',
    nav: [['#fayde', 'फायदे'], ['#tarika', 'तरीका'], ['#botal', 'बोतल'], ['#hisab', 'हिसाब'], ['#sawal', 'सवाल']],
    order: 'ऑर्डर करें',
    hero: {
      h1: '1 कैप्सूल = <span>1 टंकी</span>',
      sub: 'कृषिजल ह्यूमिक और फुल्विक एसिड का पाउडर कैप्सूल है। एक कैप्सूल घोलकर 15 लीटर की पूरी टंकी छिड़कें।',
      item: '<span translate="no">कृषिजल</span> बोतल', itemNote: '30 कैप्सूल', total: 'कुल', less: 'एक बोतल कम', more: 'एक बोतल ज़्यादा', qtyLabel: 'बोतलें',
      stamp: ['डिलीवरी', 'पर', 'भुगतान'],
      tagTop: 'MRP', tagNote: 'सभी टैक्स सहित', tagPer: '₹40 प्रति टंकी',
      line: ['जड़ें मज़बूत', 'उपज ज़्यादा', 'मिट्टी की सेहत'],
      cod: 'पैसे बोतल मिलने पर · ऑर्डर फ़ोन पर पक्का',
      trust: ['WHO-GMP प्लांट में बना', 'ISO 9001:2015', 'मेक इन इंडिया'],
      alt: 'कृषिजल की बोतल दुकान के काउंटर पर, हरा-सुनहरा लेबल', drag: 'बोतल को उंगली से घुमाएं',
    },
    dose: {
      h2: 'छिड़काव का तरीका',
      sub: 'नाप पहले से तय है: न तराज़ू, न चम्मच।',
      flow: [['capsule', '1 कैप्सूल', 'खोलकर पाउडर निकालें'], ['glass', '1 गिलास पानी', '200–250 मिली में घोलें'], ['tank', '15 लीटर', 'टंकी भरकर छिड़कें']],
      cost: ['हर टंकी का खर्च', '₹40'],
      steps: [
        ['घोलें', 'कैप्सूल खोलकर पाउडर 1 गिलास (200–250 मिली) साफ़ पानी में डालें और पूरा घुलने तक हिलाएं।', 'स्टील के गिलास में डाला जा रहा साफ़ पानी'],
        ['मिलाएं और छिड़कें', 'घोल 15 लीटर के स्प्रेयर में डालें, टंकी पानी से भरें और पूरी फसल पर बराबर छिड़कें।', 'मक्के के खेत में पीठ पर स्प्रेयर से छिड़काव करता किसान'],
        ['हर 15–20 दिन दोहराएं', 'सुबह या शाम को छिड़कें, जब धूप तेज़ न हो।', 'पहाड़ी गाँव में गोभी और सरसों का खेत'],
      ],
    },
    benefits: {
      h2: 'फसल को चार फायदे',
      sub: 'चारों फायदे कृषिजल की बोतल पर छपे हैं।',
      items: [
        ['roots', 'roots', 'मज़बूत जड़ें', 'पौधा आँधी-पानी में टिका रहता है और मिट्टी से खुराक ले पाता है।', 'हाथ में मिट्टी समेत उखड़ा पौधा, घनी जड़ें'],
        ['water', 'drop', 'बेहतर जल धारण', 'मिट्टी पानी देर तक रोकती है, सिंचाई का पानी जड़ों के पास काम आता है।', 'पानी भरा धान का खेत'],
        ['soil', 'sprout', 'मिट्टी की सेहत', 'मिट्टी की सेहत सुधरती है, और अगली फसल भी इसी मिट्टी में होती है।', 'लाल मिट्टी से निकलता टमाटर का पौधा'],
        ['yield', 'wheat', 'अधिक उपज', 'जड़, पानी और मिट्टी ठीक हों, तो नतीजा कटाई पर दिखता है।', 'गेहूं की भरी हुई बालियाँ'],
      ],
      crops: 'सभी फसलों के लिए: गेहूं, धान, मक्का, कपास, गन्ना, सोयाबीन, दालें, सब्ज़ियाँ और फल।',
    },
    bottle: {
      h2: 'बोतल घुमाकर पढ़ें',
      sub: 'लेबल पर लिखी हर बात, दुकान जाए बिना।',
      views: [['0', 'सामने'], ['33', 'इस्तेमाल का तरीका'], ['50', 'कीमत और बैच']],
      turn: 'बोतल घुमाएं',
      alt: 'कृषिजल की बोतल, जिसे घुमाकर हर तरफ़ से पढ़ा जा सकता है',
      facts: [
        ['मात्रा', '30 कैप्सूल, पानी में घुलने वाले'],
        ['बनाने वाले', 'यूनाइटेड न्यूट्रास्यूटिकल्स प्रा. लि., WHO-GMP प्लांट, डेराबस्सी, मोहाली (पंजाब)'],
        ['मार्केटिंग', 'ज़ोनेस्ट नैचुरल्स, अंधेरी ईस्ट, मुंबई'],
        ['भरोसा', 'ISO 9001:2015 प्रमाणित कंपनी · मेक इन इंडिया'],
        ['बैच', 'KJ01102026 · बना अक्टूबर 2026 · इस्तेमाल अक्टूबर 2028 तक'],
      ],
    },
    calc: {
      h2: 'आपके खेत का हिसाब',
      sub: 'एक कैप्सूल से एक टंकी। अपनी गिनती लिखें, बोतलें और खर्च अपने आप आ जाएगा।',
      bill: 'हिसाब की पर्ची',
      tanks: 'एक छिड़काव में टंकी', sprays: 'पूरी फसल में छिड़काव', sprayHint: 'हर 15–20 दिन पर एक',
      less: 'कम करें', more: 'बढ़ाएं',
      rTanks: 'कुल टंकी', rBottles: 'बोतलें', rCost: 'कुल खर्च',
      spare: ['एक भी कैप्सूल नहीं बचेगा', '{n} कैप्सूल बचेंगे'],
      row: '1 बोतल = 30 कैप्सूल = 30 टंकी = ₹1,200',
      eq: ['1 बोतल', '= 30 कैप्सूल', '= 30 टंकी', '= ₹1,200'],
      buy: ['{n} बोतल ऑर्डर करें', '{n} बोतल ऑर्डर करें'],
      more_bottles: '+{n} बोतल और',
    },
    promise: { line: 'स्वस्थ मिट्टी, बेहतर फसल, खुशहाल किसान', note: 'कृषिजल की हर बोतल पर लिखा है।' },
    faq: {
      h2: 'किसानों के सवाल',
      items: [
        ['crops', 'किन फसलों में डाल सकते हैं?', 'सभी फसलों में: अनाज, दालें, सब्ज़ियाँ, फल और नकदी फसलें। बोतल पर लिखा है “सभी फसलों के लिए उपयोगी”।'],
        ['pay', 'पैसे कब देने हैं?', 'बोतल आपके हाथ में आने पर। ऑर्डर पक्का होने से पहले कोई पैसा नहीं लिया जाता।'],
        ['dissolve', 'क्या कैप्सूल पूरा घुल जाता है?', 'हाँ, ये पानी में घुलने वाले पाउडर कैप्सूल हैं। कैप्सूल खोलकर सिर्फ़ पाउडर डालें और हिलाते रहें।'],
        ['safe', 'क्या कृषिजल सुरक्षित है?', 'बोतल पर “100% सुरक्षित और पर्यावरण के अनुकूल” लिखा है। यह उर्वरक नियंत्रण आदेश 1985 की अनुसूची VI, क्रम 9 के तहत आता है।'],
        ['shelf', 'बोतल कितने समय तक ठीक रहती है?', 'बनने की तारीख से 2 साल। बोतल के पीछे बैच, बनने की तारीख और आखिरी तारीख छपी है।'],
        ['acre', 'मेरे खेत में कितनी बोतलें लगेंगी?', 'यह आपकी टंकियों की गिनती पर है। ऊपर “आपके खेत का हिसाब” में अपनी गिनती डालकर देख लें।'],
      ],
    },
    form: {
      h2: 'ऑर्डर की पर्ची',
      sub: 'पर्ची भरें। हम फ़ोन करके ऑर्डर पक्का करेंगे, और पैसे बोतल मिलने पर।',
      billHead: 'कृषिजल', billNo: 'ऑर्डर पर्ची',
      name: 'आपका नाम', nameErr: 'अपना पूरा नाम लिखें।',
      phone: 'मोबाइल नंबर', phoneErr: '10 अंकों का मोबाइल नंबर लिखें।',
      village: 'गाँव या शहर', villageErr: 'अपने गाँव या शहर का नाम लिखें।',
      district: 'ज़िला और राज्य', districtErr: 'ज़िला और राज्य लिखें, जैसे: सीकर, राजस्थान।',
      qty: 'बोतलें', total: 'कुल रकम',
      sending: 'भेजा जा रहा है…', sent: 'आपका ऑर्डर मिल गया। हम जल्द फ़ोन करके ऑर्डर पक्का करेंगे।', failed: 'ऑर्डर नहीं जा सका। फिर से कोशिश करें।',
      errors: (n) => `${n} जगह ठीक करनी है।`,
      note: 'ऑर्डर पक्का होने से पहले कोई पैसा नहीं लिया जाता।',
      preview: 'यह पेज अभी प्रीव्यू है: इस पर्ची से ऑर्डर अभी नहीं जाता।',
      previewNote: 'प्रीव्यू: ऑर्डर लेना जल्द शुरू होगा।',
    },
    bar: ['₹1,200', 'डिलीवरी पर भुगतान'],
    footer: {
      lede: 'कृषिजल, ज़ोनेस्ट नैचुरल्स द्वारा मार्केट किया गया। अंधेरी ईस्ट, मुंबई।',
      maker: 'निर्माता: यूनाइटेड न्यूट्रास्यूटिकल्स प्रा. लि., डेराबस्सी, मोहाली (पंजाब)।',
      privacy: 'गोपनीयता', terms: 'शर्तें', credits: 'फ़ोटो साभार',
    },
  },

  en: {
    lang: 'en', file: 'en.html', other: 'index.html', otherLabel: 'हिंदी', otherLang: 'hi',
    title: 'KrishiJal: 1 capsule makes a 15-litre tank of humic and fulvic acid',
    desc: 'KrishiJal humic and fulvic acid powder capsules: 30 capsules for ₹1,200, cash on delivery. One capsule makes a 15-litre spray tank.',
    skip: 'Skip to content', logoAlt: 'KrishiJal', navAria: 'Page sections',
    nav: [['#fayde', 'Benefits'], ['#tarika', 'Method'], ['#botal', 'Bottle'], ['#hisab', 'Calculator'], ['#sawal', 'Questions']],
    order: 'Order now',
    hero: {
      h1: '1 capsule = <span>1 tank</span>',
      sub: 'KrishiJal is humic and fulvic acid in powder capsules. Dissolve one capsule and spray a full 15-litre tank.',
      item: '<span translate="no">KrishiJal</span> bottle', itemNote: '30 capsules', total: 'Total', less: 'One bottle fewer', more: 'One bottle more', qtyLabel: 'Bottles',
      stamp: ['Cash', 'on', 'delivery'],
      tagTop: 'MRP', tagNote: 'all taxes included', tagPer: '₹40 per tank',
      line: ['Stronger roots', 'More yield', 'Healthier soil'],
      cod: 'Pay when the bottle arrives · confirmed on the phone',
      trust: ['Made in a WHO-GMP plant', 'ISO 9001:2015', 'Make in India'],
      alt: 'The KrishiJal bottle on a shop counter, green and gold label', drag: 'Turn the bottle with a finger',
    },
    dose: {
      h2: 'How to spray it',
      sub: 'The dose is already measured: no scale, no spoon.',
      flow: [['capsule', '1 capsule', 'open it, tip out the powder'], ['glass', '1 glass of water', 'dissolve in 200–250 ml'], ['tank', '15 litres', 'fill the tank and spray']],
      cost: ['Cost per tank', '₹40'],
      steps: [
        ['Dissolve', 'Open the capsule, tip the powder into 1 glass (200–250 ml) of clean water and stir until it has dissolved.', 'Clean water being poured into a steel glass'],
        ['Mix and spray', 'Pour the solution into a 15-litre sprayer, top the tank up with water and spray the whole crop evenly.', 'A farmer spraying a maize field with a backpack sprayer'],
        ['Repeat every 15–20 days', 'Spray in the morning or the evening, when the sun is not strong.', 'A cabbage and mustard field in a hill village'],
      ],
    },
    benefits: {
      h2: 'Four benefits for your crop',
      sub: 'All four are printed on the KrishiJal bottle.',
      items: [
        ['roots', 'roots', 'Strong roots', 'The plant stands through wind and rain and can draw food from the soil.', 'A hand holding an uprooted plant with dense roots'],
        ['water', 'drop', 'Better water retention', 'The soil holds water longer, so each watering stays near the roots.', 'A flooded paddy field'],
        ['soil', 'sprout', 'Healthier soil', 'The soil gets healthier, and next season’s crop grows in the same soil.', 'A tomato seedling coming up through red soil'],
        ['yield', 'wheat', 'More yield', 'When roots, water and soil are right, it shows at harvest.', 'Full ears of wheat'],
      ],
      crops: 'For all crops: wheat, paddy, maize, cotton, sugarcane, soybean, pulses, vegetables and fruit.',
    },
    bottle: {
      h2: 'Turn the bottle and read it',
      sub: 'Everything on the label, without going to the shop.',
      views: [['0', 'Front'], ['33', 'How to use'], ['50', 'Price and batch']],
      turn: 'Turn the bottle',
      alt: 'The KrishiJal bottle, which you can turn to read every side',
      facts: [
        ['Contents', '30 water-soluble capsules'],
        ['Made by', 'United Nutraceuticals Pvt Ltd, a WHO-GMP plant in Derabassi, Mohali (Punjab)'],
        ['Marketed by', 'Zonest Naturals, Andheri East, Mumbai'],
        ['Certified', 'ISO 9001:2015 certified company · Make in India'],
        ['Batch', 'KJ01102026 · made October 2026 · use by October 2028'],
      ],
    },
    calc: {
      h2: 'Work out your field',
      sub: 'One capsule makes one tank. Enter your numbers and the bottles and cost appear below.',
      bill: 'Calculation slip',
      tanks: 'Tanks for one spray', sprays: 'Sprays in the season', sprayHint: 'one every 15–20 days',
      less: 'Fewer', more: 'More',
      rTanks: 'Tanks in all', rBottles: 'Bottles', rCost: 'Total cost',
      spare: ['No capsules left over', '{n} capsules left over'],
      row: '1 bottle = 30 capsules = 30 tanks = ₹1,200',
      eq: ['1 bottle', '= 30 capsules', '= 30 tanks', '= ₹1,200'],
      buy: ['Order {n} bottle', 'Order {n} bottles'],
      more_bottles: '+{n} more bottles',
    },
    promise: { line: 'Healthy soil, better crop, happy farmer', note: 'Printed on every bottle of KrishiJal.' },
    faq: {
      h2: 'Questions farmers ask',
      items: [
        ['crops', 'Which crops can I use it on?', 'All crops: grains, pulses, vegetables, fruit and cash crops. The bottle says “for all crops”.'],
        ['pay', 'When do I pay?', 'When the bottle is in your hands. No money is taken before your order is confirmed.'],
        ['dissolve', 'Does the capsule dissolve fully?', 'Yes, these are water-soluble powder capsules. Open the capsule, add only the powder and keep stirring.'],
        ['safe', 'Is KrishiJal safe?', 'The bottle says “100% safe and eco-friendly”. It comes under Schedule VI, Serial No. 9 of the Fertiliser Control Order, 1985.'],
        ['shelf', 'How long does a bottle keep?', 'Two years from the date it is made. The batch, the date made and the expiry date are printed on the back.'],
        ['acre', 'How many bottles will my field need?', 'That depends on how many tanks you spray. Put your numbers into “Work out your field” above.'],
      ],
    },
    form: {
      h2: 'Your order slip',
      sub: 'Fill in the slip. We call you to confirm, and you pay when the bottle arrives.',
      billHead: 'KrishiJal', billNo: 'Order slip',
      name: 'Your name', nameErr: 'Write your full name.',
      phone: 'Mobile number', phoneErr: 'Write a 10-digit mobile number.',
      village: 'Village or town', villageErr: 'Write the name of your village or town.',
      district: 'District and state', districtErr: 'Write the district and state, for example: Sikar, Rajasthan.',
      qty: 'Bottles', total: 'Amount',
      sending: 'Sending…', sent: 'Your order is in. We will call you soon to confirm it.', failed: 'The order could not be sent. Please try again.',
      errors: (n) => `${n} ${n === 1 ? 'field needs' : 'fields need'} fixing.`,
      note: 'No money is taken before your order is confirmed.',
      preview: 'This page is a preview: the slip does not send orders yet.',
      previewNote: 'Preview: ordering opens soon.',
    },
    bar: ['₹1,200', 'Cash on delivery'],
    footer: {
      lede: 'KrishiJal, marketed by Zonest Naturals, Andheri East, Mumbai.',
      maker: 'Made by United Nutraceuticals Pvt Ltd, Derabassi, Mohali (Punjab).',
      privacy: 'Privacy', terms: 'Terms', credits: 'Photo credits',
    },
  },
};

/* ------------------------------------------------------------------ pictures: stand-ins, but the bottle */
const ph = (id, subject, pos = '50% 50%') => ({ id, subject, pos });
const P = {
  roots: ph('f196191404', 'roots', '50% 55%'), water: ph('f112352863', 'paddy field with water', '40% 50%'),
  soil: ph('f193577959', 'seedling in soil', '46% 50%'), yield: ph('f81991219', 'wheat ears'),
  glass: ph('f78702872', 'water poured into a glass', '50% 55%'), spray: ph('f85657278', 'farmer spraying a field', '54% 50%'),
  field: ph('f110217752', 'vegetable field'),
};
const img = (p, alt, sizes, w = 960, h = 640, cls = '') => `<img${cls ? ` class="${cls}"` : ''} src="assets/img/photo-${p.id}-960.webp" srcset="assets/img/photo-${p.id}-500.webp 500w, assets/img/photo-${p.id}-960.webp 960w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async" style="object-position:${p.pos}" data-source="stand-in" data-subject="${p.subject}">`;
const DIMS = { f196191404: [960, 1438], f112352863: [960, 637], f193577959: [960, 640], f81991219: [960, 640], f78702872: [960, 1707], f85657278: [960, 720], f110217752: [960, 641] };
const pimg = (key, alt, sizes, cls) => img(P[key], alt, sizes, DIMS[P[key].id][0], DIMS[P[key].id][1], cls);

const field = (t, id, name, type, auto, extra = '') => `<div class="field">
            <label for="f-${id}-${t.lang}">${t.form[id]}</label>
            <input id="f-${id}-${t.lang}" name="${name}" type="${type}" autocomplete="${auto}" required aria-describedby="f-${id}-${t.lang}-err"${extra}>
            <p class="field__err" id="f-${id}-${t.lang}-err" hidden>${t.form[id + 'Err']}</p>
          </div>`;

/* ------------------------------------------------------------------ the page */
const page = (t) => `<!doctype html>
<html lang="${t.lang}">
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
<meta name="theme-color" content="#0e4a2a">
<link rel="icon" href="favicon.png" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="alternate" hreflang="${t.otherLang}" href="${t.other}">
<!-- <link rel="canonical" href="https://[the client's domain]/"> : add once the domain is known -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Khand:wght@600;700&family=Kalam:wght@700&family=Mukta:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/client/bottle-front.webp">
<link rel="stylesheet" href="assets/client/site.css?v=${V}">
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>

<header class="sign">
  <div class="wrap sign__in">
    <a class="sign__logo" href="#main"><img src="assets/client/logo-210.webp" alt="${t.logoAlt}" width="210" height="101"></a>
    <nav class="sign__nav" aria-label="${t.navAria}">
${t.nav.map(([href, label]) => `      <a href="${href}">${label}</a>`).join('\n')}
    </nav>
    <a class="sign__lang" href="${t.other}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.otherLabel}</a>
    <a class="btn btn--sun sign__order" href="#order">${t.order}</a>
  </div>
</header>

<main id="main">
  <!-- the hero is the krishi kendra's shop front: the painted fascia board, the rolled-up shutter, the stocked
       shelves and the counter with the bottle (cut out of the client's 360° film, assets/client/cut/c00-c79.webp) -->
  <section class="shopfront" aria-labelledby="hero-h">
    <div class="fascia">
      <div class="wrap fascia__board">
        <span class="fascia__bolt" aria-hidden="true"></span><span class="fascia__bolt" aria-hidden="true"></span>
        <h1 id="hero-h">${t.hero.h1}</h1>
        <p class="fascia__line">${t.hero.line.map((x) => `<span>${ico('check')}${x}</span>`).join('')}</p>
        <p class="fascia__sub">${t.hero.sub}</p>
      </div>
    </div>
    <div class="shutter" aria-hidden="true"></div>
    <div class="shop">
      <div class="shop__stock" aria-hidden="true">
        <div class="shop__shelf">${[0, 76, 4, 0, 78, 2, 0, 74, 6, 0, 4, 78, 0, 2, 76, 0].map((f) => `<img src="assets/client/cut/c${String(f).padStart(2, '0')}.webp" alt="" width="480" height="883" loading="lazy">`).join('')}</div>
        <div class="shop__shelf shop__shelf--low">${[2, 0, 78, 4, 0, 76, 0, 6, 0, 78, 0, 4, 2, 0, 74, 0].map((f) => `<img src="assets/client/cut/c${String(f).padStart(2, '0')}.webp" alt="" width="480" height="883" loading="lazy">`).join('')}</div>
      </div>
      <div class="wrap shop__grid">
        <div class="shop__stage" data-hero-bottle>
          <img class="shop__bottle" src="assets/client/bottle-front.webp" width="560" height="1030" alt="${t.hero.alt}" draggable="false" fetchpriority="high">
          <div class="pricetag" aria-hidden="true"><span class="pricetag__hole"></span><small>${t.hero.tagTop}</small><strong>₹1,200</strong><small>${t.hero.tagPer}</small></div>
          <p class="shop__drag" aria-hidden="true">${ico('rotate')}${t.hero.drag}</p>
        </div>
        <div class="shop__counter" aria-hidden="true"><span class="shop__counter-top"></span></div>
        <div class="shop__copy">
          <form class="slip slip--strip" action="#order" data-quick-order>
            <div class="slip__row">
              <span class="slip__item"><span>${t.hero.item}</span><small>${t.hero.itemNote} · ${t.hero.tagNote}</small></span>
              <div class="qty" role="group" aria-label="${t.hero.qtyLabel}">
                <button type="button" class="qty__btn" data-qty-step="-1" aria-label="${t.hero.less}">${ico('minus')}</button>
                <output class="qty__n hand" data-qty-out aria-live="polite">1</output>
                <button type="button" class="qty__btn" data-qty-step="1" aria-label="${t.hero.more}">${ico('plus')}</button>
              </div>
            </div>
            <div class="slip__row slip__row--total"><span>${t.hero.total}</span><strong class="hand" data-total>₹1,200</strong></div>
            <span class="stamp" aria-label="${t.hero.stamp.join(' ')}"><span>${t.hero.stamp.join('</span><span>')}</span></span>
            <button class="btn btn--green btn--wide" type="submit">${t.order}${ico('arrow')}</button>
            <p class="slip__cod">${t.hero.cod}</p>
          </form>
          <ul class="shop__trust">${t.hero.trust.map((x, i) => `<li>${ico(['shield', 'check', 'check'][i])}${x}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  </section>

  <section class="dose" id="tarika" aria-labelledby="dose-h">
    <div class="wrap">
      <div class="head">
        <h2 id="dose-h">${t.dose.h2}</h2>
        <p>${t.dose.sub}</p>
      </div>
      <ol class="flow" data-flow>
${t.dose.flow.map(([art, big, small], i) => `        <li class="flow__step">
          <div class="flow__art">${ART[art]}</div>
          <p class="flow__big">${big}</p>
          <p class="flow__small">${small}</p>
        </li>`).join('\n')}
      </ol>
      <p class="flow__cost">${t.dose.cost[0]} <strong>${t.dose.cost[1]}</strong></p>
      <ol class="steps">
${t.dose.steps.map(([title, body, alt], i) => `        <li class="step">
          <span class="step__n hand" aria-hidden="true">${i + 1}</span>
          <div class="step__photo">${pimg(['glass', 'spray', 'field'][i], alt, '(min-width: 900px) 200px, 96px')}</div>
          <div class="step__text"><h3>${title}</h3><p>${body}</p></div>
        </li>`).join('\n')}
      </ol>
    </div>
  </section>

  <section class="shelf" id="fayde" aria-labelledby="fayde-h">
    <div class="wrap">
      <div class="head head--light">
        <h2 id="fayde-h">${t.benefits.h2}</h2>
        <p>${t.benefits.sub}</p>
      </div>
      <ul class="tags">
${t.benefits.items.map(([id, icon, title, body, alt], i) => `        <li class="tag" id="${id}" style="--r:${['-2deg', '1.6deg', '-1.2deg', '2.2deg'][i]}">
          <span class="tag__hole" aria-hidden="true"></span>
          <div class="tag__photo">${pimg(id, alt, '(min-width: 900px) 280px, 45vw')}</div>
          <div class="tag__text">${ico(icon)}<h3>${title}</h3><p>${body}</p></div>
        </li>`).join('\n')}
      </ul>
      <p class="shelf__crops">${t.benefits.crops}</p>
    </div>
  </section>

  <section class="turntable" id="botal" aria-labelledby="botal-h">
    <div class="wrap turntable__grid">
      <div class="head head--light">
        <h2 id="botal-h">${t.bottle.h2}</h2>
        <p>${t.bottle.sub}</p>
      </div>
      <div class="turn" data-turn data-start="0">
        <div class="turn__stage">
          <img class="turn__img" src="assets/client/cut/c00.webp" width="480" height="883" alt="${t.bottle.alt}" draggable="false" loading="lazy">
          <div class="turn__disc" aria-hidden="true"></div>
        </div>
        <div class="turn__controls">
          <label class="turn__label" for="turn-${t.lang}">${ico('rotate')}${t.bottle.turn}</label>
          <input class="turn__range" id="turn-${t.lang}" type="range" min="0" max="79" step="1" value="0">
          <div class="turn__views">
${t.bottle.views.map(([f, label]) => `            <button type="button" class="chip" data-turn-to="${f}">${label}</button>`).join('\n')}
          </div>
        </div>
      </div>
      <dl class="label-facts">
${t.bottle.facts.map(([k, v]) => `        <div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n')}
      </dl>
    </div>
  </section>

  <section class="calc" id="hisab" aria-labelledby="hisab-h">
    <div class="wrap calc__grid">
      <div class="head">
        <h2 id="hisab-h">${t.calc.h2}</h2>
        <p>${t.calc.sub}</p>
        <p class="sum-line" aria-label="${t.calc.row}">${t.calc.eq.map((x) => `<span>${x}</span>`).join('')}</p>
      </div>
      <div class="pad" data-calc>
        <p class="pad__title"><span>${t.form.billHead}</span><span>${t.calc.bill}</span></p>
        <div class="pad__line">
          <label for="c-tanks-${t.lang}">${t.calc.tanks}</label>
          <div class="qty qty--big">
            <button type="button" class="qty__btn" data-step="-1" aria-label="${t.calc.less}: ${t.calc.tanks}">${ico('minus')}</button>
            <input class="qty__in hand" id="c-tanks-${t.lang}" type="text" inputmode="numeric" value="10" data-tanks autocomplete="off">
            <button type="button" class="qty__btn" data-step="1" aria-label="${t.calc.more}: ${t.calc.tanks}">${ico('plus')}</button>
          </div>
        </div>
        <div class="pad__line">
          <label for="c-sprays-${t.lang}">${t.calc.sprays}<small>${t.calc.sprayHint}</small></label>
          <div class="qty qty--big">
            <button type="button" class="qty__btn" data-step="-1" aria-label="${t.calc.less}: ${t.calc.sprays}">${ico('minus')}</button>
            <input class="qty__in hand" id="c-sprays-${t.lang}" type="text" inputmode="numeric" value="4" data-sprays autocomplete="off">
            <button type="button" class="qty__btn" data-step="1" aria-label="${t.calc.more}: ${t.calc.sprays}">${ico('plus')}</button>
          </div>
        </div>
        <div class="capsules" data-capsules aria-hidden="true">${[0, 1].map((r) => `<div class="capsules__bottle">${Array.from({ length: 30 }, (_, c) => `<span class="cap${r * 30 + c < 40 ? ' is-lit' : ''}"></span>`).join('')}</div>`).join('')}</div>
        <dl class="pad__sum" aria-live="polite">
          <div><dt>${t.calc.rTanks}</dt><dd class="hand" data-out="tanks">40</dd></div>
          <div><dt>${t.calc.rBottles}</dt><dd class="hand" data-out="bottles">2</dd></div>
          <div class="pad__cost"><dt>${t.calc.rCost}</dt><dd class="hand" data-out="cost">₹2,400</dd></div>
        </dl>
        <p class="pad__spare" data-out="spare">${t.calc.spare[1].replace('{n}', '20')}</p>
        <a class="btn btn--green btn--wide" href="#order" data-out="buy"><span>${t.calc.buy[1].replace('{n}', '2')}</span>${ico('arrow')}</a>
      </div>
    </div>
  </section>

  <section class="promise" aria-label="${t.promise.line}">
    <img class="promise__bg" src="assets/img/photo-f188565768-960.webp" srcset="assets/img/photo-f188565768-960.webp 960w, assets/img/photo-f188565768-1440.webp 1440w" sizes="100vw" width="1440" height="960" alt="" loading="lazy" decoding="async" data-source="stand-in" data-subject="paddy harvest">
    <div class="wrap">
      <p class="promise__line">${t.promise.line}</p>
      <p class="promise__note">${t.promise.note}</p>
    </div>
  </section>

  <section class="faq" id="sawal" aria-labelledby="sawal-h">
    <div class="wrap faq__grid">
      <div class="head"><h2 id="sawal-h">${t.faq.h2}</h2></div>
      <div class="faq__list">
${t.faq.items.map(([id, q, a], i) => `        <details class="faq__item" id="faq-${id}"${i === 0 ? ' open' : ''}><summary>${q}${ico('plus', 'ico faq__icon')}</summary><p>${a}</p></details>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="order" id="order" aria-labelledby="order-h">
    <div class="wrap order__grid">
      <div class="head">
        <h2 id="order-h">${t.form.h2}</h2>
        <p>${t.form.sub}</p>
        <ul class="order__promises">
          <li>${ico('truck')}${t.bar[1]}</li>
          <li>${ico('phone')}${t.lang === 'hi' ? 'फ़ोन पर ऑर्डर पक्का' : 'Confirmed on the phone'}</li>
          <li>${ico('shield')}${t.lang === 'hi' ? 'WHO-GMP प्लांट में बना' : 'Made in a WHO-GMP plant'}</li>
        </ul>
      </div>
      <!-- ORDER_ENDPOINT (top of this file) holds the client's form service; while it is empty the slip says it is a
           preview and sends nothing -->
      <div class="order__sheets">
      <span class="slip__carbon" aria-hidden="true"></span>
      <form class="slip slip--bill" action="${ORDER_ENDPOINT || '#order'}" method="post" data-endpoint="${ORDER_ENDPOINT}" data-order novalidate
            data-msg-preview="${t.form.preview}"
            data-msg-sending="${t.form.sending}" data-msg-sent="${t.form.sent}" data-msg-failed="${t.form.failed}" data-msg-errors="${t.form.errors(9).replace('9', '{n}')}">
        <p class="slip__head"><span>${t.form.billHead}</span><span>${t.form.billNo}</span></p>
        ${field(t, 'name', 'name', 'text', 'name')}
        ${field(t, 'phone', 'phone', 'tel', 'tel', ' inputmode="numeric" maxlength="14"')}
        ${field(t, 'village', 'village', 'text', 'address-level3')}
        ${field(t, 'district', 'district', 'text', 'address-level2')}
        <div class="slip__row slip__row--qty">
          <label for="f-qty-${t.lang}">${t.form.qty}</label>
          <div class="qty">
            <button type="button" class="qty__btn" data-qty-step="-1" aria-label="${t.hero.less}">${ico('minus')}</button>
            <input class="qty__in hand" id="f-qty-${t.lang}" name="bottles" type="text" inputmode="numeric" value="1" data-qty-in autocomplete="off">
            <button type="button" class="qty__btn" data-qty-step="1" aria-label="${t.hero.more}">${ico('plus')}</button>
          </div>
        </div>
        <div class="slip__row slip__row--total"><span>${t.form.total}</span><strong class="hand" data-total>₹1,200</strong></div>
        <span class="stamp stamp--big" aria-label="${t.hero.stamp.join(' ')}"><span>${t.hero.stamp.join('</span><span>')}</span></span>
        <button class="btn btn--green btn--wide btn--tall" type="submit">${t.order}${ico('arrow')}</button>
        <p class="slip__status" role="status" data-status></p>
        <p class="slip__note">${t.form.note}</p>
        ${ORDER_ENDPOINT ? '' : `<p class="slip__preview">${t.form.previewNote}</p>`}
      </form>
      </div>
    </div>
  </section>
</main>

<footer class="foot">
  <div class="wrap foot__grid">
    <div>
      <a class="foot__logo" href="#main"><img src="assets/client/logo-420.webp" alt="${t.logoAlt}" width="420" height="202" loading="lazy"></a>
      <p>${t.footer.lede}</p>
      <p>${t.footer.maker}</p>
    </div>
    <nav class="foot__nav" aria-label="${t.navAria}">
${t.nav.map(([href, label]) => `      <a href="${href}">${label}</a>`).join('\n')}
      <a href="${t.other}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.otherLabel}</a>
    </nav>
  </div>
  <div class="wrap foot__legal">
    <span>© 2026 Zonest Naturals</span>
    <a href="privacy.html">${t.footer.privacy}</a>
    <a href="terms.html">${t.footer.terms}</a>
    <a href="credits.html">${t.footer.credits}</a>
  </div>
</footer>

<div class="bar" data-bar hidden>
  <p class="bar__price"><strong>${t.bar[0]}</strong><span>${t.bar[1]}</span></p>
  <a class="btn btn--sun" href="#order">${t.order}${ico('arrow')}</a>
</div>

<script id="words" type="application/json">${JSON.stringify({ spare: t.calc.spare, buy: t.calc.buy, more: t.calc.more_bottles })}</script>
<script type="module" src="assets/client/site.js?v=${V}"></script>
</body>
</html>
`;

for (const lang of ['hi', 'en']) {
  const html = page(T[lang]);
  fs.writeFileSync(path.join(root, T[lang].file), html);
  console.log('wrote', T[lang].file, html.length, 'bytes');
}
writePages(root);
