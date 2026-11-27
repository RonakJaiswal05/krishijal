// Small pages: credits, privacy, terms (Hindi first, English under it). Called by build.mjs.
// The privacy and terms texts are drafts written from what the page and the label say: the client's lawyer
// should read them before launch.
import fs from 'node:fs';
import path from 'node:path';

const credits = [
  ['Dreamy Pixel', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0', 'Sunset-over-the-wheat-field-featured.jpg', 'adapted: mirrored and cropped'],
  ['Shixart1985', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0', 'Person_holding_a_rooted_plant_with_soil_outdoors_in_a_garden_on_a_cloudy_day.jpg', ''],
  ['Sastognuti', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'Paddy-field_India.jpg', ''],
  ['Ksheera Piraati', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0', 'Young_seedling_of_tomato_emerging_from_soil_-_India.jpg', ''],
  ['Jagseer S Sidhu', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'Green_Wheat_Fields_in_Punjab.jpg', ''],
  ['Ahamed Rafid', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'Farmer_01.jpg', ''],
  ['ADARSHluck', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'Cabbage_and_mustard_field_in_Koaksar_Village,_Lahul_and_Spiti_dist.,_HP,_India._D35_7647_01.jpg', ''],
  ['Nanditha Gogate, WELL Labs', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'Farmer_manually_harvesting_rice_in_Raichur,_Karnataka.jpg', 'adapted: resized'],
  ['Phadke09', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'Farmer_sowing_rice_in_Western_Ghat_Maharashtra.jpg', ''],
  ['श्रेष्ठ भूपेन्द्र', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'Water_at_glass.jpg', ''],
  ['Vraj Acharya, WELL Labs', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'Women_Farmers_Sowing_in_Karnataka,_India.jpg', ''],
];

const shell = (title, body) => `<!doctype html>
<html lang="hi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title} · कृषिजल</title>
<meta name="robots" content="noindex">
<link rel="icon" href="favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;500&family=Tiro+Devanagari+Hindi&display=swap" rel="stylesheet">
<style>
  :root { --cream: #f8f3e2; --ink: #12301b; --muted: #566754; --dark: #17221b; --gold: #f2b92b; }
  * { box-sizing: border-box; } html, body { margin: 0; }
  body { background: var(--cream); color: var(--ink); font: 400 17px/1.65 "Mukta", system-ui, sans-serif; }
  header { background: var(--dark); border-bottom: 5px solid var(--gold); }
  header a { display: inline-block; padding: 14px 24px; } header img { height: 44px; width: auto; display: block; }
  main { width: min(100% - 48px, 760px); margin: 48px auto 96px; }
  h1, h2 { font: 400 40px/1.25 "Tiro Devanagari Hindi", Georgia, serif; margin: 0 0 16px; }
  h2 { font-size: 28px; margin-top: 8px; }
  a { color: #1e5c2e; } li { margin-bottom: 10px; overflow-wrap: anywhere; } .muted { color: var(--muted); font-size: 15px; }
  hr { border: 0; border-top: 1px solid rgb(18 48 27 / .15); margin: 48px 0; }
</style>
</head>
<body>
<header><a href="index.html"><img src="assets/client/logo-210.webp" alt="कृषिजल (KrishiJal)" width="210" height="101"></a></header>
<main>
${body}
<hr>
<p class="muted"><a href="index.html">कृषिजल, हिंदी</a> · <a href="en.html" lang="en">KrishiJal, English</a></p>
</main>
</body>
</html>
`;

const commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file).replace(/%2C/g, ',')}`;

export function writePages(root) {
  fs.writeFileSync(path.join(root, 'credits.html'), shell('फ़ोटो', `<h1>फ़ोटो साभार</h1>
<p>बोतल की तस्वीरें कृषिजल की अपनी हैं। बाकी फ़ोटो Wikimedia Commons से हैं, नीचे लिखे लाइसेंस के तहत।</p>
<div lang="en">
<h2>Photographs</h2>
<p>The bottle is KrishiJal's own. The other photographs come from Wikimedia Commons under these licences:</p>
<ul>
${credits.map(([who, lic, url, file, note]) => `  <li>${who}, <a href="${url}">${lic}</a>, <a href="${commons(file)}">${file.replace(/_/g, ' ').replace(/\.jpg$/, '')}</a>${note ? ` (${note})` : ''}</li>`).join('\n')}
</ul>
</div>`));

  fs.writeFileSync(path.join(root, 'privacy.html'), shell('गोपनीयता', `<h1>गोपनीयता</h1>
<p>ऑर्डर फ़ॉर्म में हम आपका नाम, मोबाइल नंबर, गाँव या शहर, ज़िला और राज्य, और बोतलों की गिनती लेते हैं।</p>
<p>यह जानकारी सिर्फ़ आपको फ़ोन करके ऑर्डर पक्का करने और बोतल पहुँचाने के लिए है। हम इसे बेचते नहीं हैं।</p>
<p>इस वेबसाइट पर कोई विज्ञापन या ट्रैकिंग कुकी नहीं है।</p>
<p>अपनी जानकारी हटवानी हो तो ऑर्डर वाले फ़ोन पर बता दें। कृषिजल की मार्केटिंग ज़ोनेस्ट नैचुरल्स, अंधेरी ईस्ट, मुंबई करती है।</p>
<hr>
<div lang="en">
<h2>Privacy</h2>
<p>The order form asks for your name, mobile number, village or town, district and state, and how many bottles you want.</p>
<p>We use these details only to call you, confirm the order and deliver it. We do not sell them.</p>
<p>This website shows no ads and sets no tracking cookies.</p>
<p>To have your details removed, tell us on the call about your order. KrishiJal is marketed by Zonest Naturals, Andheri East, Mumbai.</p>
</div>`));

  fs.writeFileSync(path.join(root, 'terms.html'), shell('शर्तें', `<h1>शर्तें</h1>
<p>कृषिजल की एक बोतल में 30 पानी में घुलने वाले कैप्सूल हैं। एमआरपी ₹1,200 है, सभी टैक्स सहित।</p>
<p>हर ऑर्डर फ़ोन पर पक्का होता है। ऑर्डर पक्का होने से पहले कोई पैसा नहीं लिया जाता।</p>
<p>इस्तेमाल बोतल पर छपे तरीके से करें: 1 कैप्सूल 1 गिलास (200–250 मिली) पानी में घोलें, 15 लीटर की टंकी में मिलाकर छिड़कें, हर 15–20 दिन में, सुबह या शाम।</p>
<p>कृषिजल उर्वरक नियंत्रण आदेश 1985 की अनुसूची VI, क्रम 9 के तहत आता है। निर्माता: यूनाइटेड न्यूट्रास्यूटिकल्स प्रा. लि., डेराबस्सी, मोहाली (पंजाब)। मार्केटिंग: ज़ोनेस्ट नैचुरल्स, अंधेरी ईस्ट, मुंबई।</p>
<hr>
<div lang="en">
<h2>Terms</h2>
<p>A bottle of KrishiJal holds 30 water-soluble capsules. The MRP is ₹1,200, all taxes included.</p>
<p>Every order is confirmed on the phone. No money is taken before your order is confirmed.</p>
<p>Use it as printed on the bottle: 1 capsule in 1 glass (200–250 ml) of water, mixed into a 15-litre tank and sprayed every 15–20 days, in the morning or the evening.</p>
<p>KrishiJal comes under Schedule VI, Serial No. 9 of the Fertiliser Control Order, 1985. Made by United Nutraceuticals Pvt Ltd, Derabassi, Mohali (Punjab). Marketed by Zonest Naturals, Andheri East, Mumbai.</p>
</div>`));
  console.log('wrote credits.html, privacy.html, terms.html');
}
