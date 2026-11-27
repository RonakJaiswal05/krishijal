# KrishiJal (कृषिजल) website

A Hindi-first, phone-first landing page for KrishiJal humic and fulvic acid powder capsules, with an English version.
It is plain HTML, CSS and JavaScript, with no framework and no build server, so any static host can serve it.
Preview: https://ronakjaiswal05.github.io/krishijal/

- `index.html` is the Hindi page (the main page).
- `en.html` is the English page.
- `privacy.html`, `terms.html` and `credits.html` are small bilingual pages.

## The design

The first screen is calm; below it, the page is built like the agri-input shop farmers already buy from (signboard green, bill paper, shelf tags, blue "handwriting").

1. **The first screen.** One picture, one promise, one button. The bottle in sharp focus with a sunlit field soft behind it, the headline "जड़ें मज़बूत, फसल भरपूर", one line on what it is, one line with the numbers (₹1,200 for 30 capsules, ₹40 a tank), the order button and "डिलीवरी पर भुगतान". The bottle turns once on load and can be dragged. The field is a stand-in photograph, re-lit and blurred (`assets/client/hero-field-*.webp`); swap in the client's own photograph when there is one. The maker marks (WHO-GMP, ISO, Make in India) sit in a band just under it.
2. **How to spray it.** Capsule → glass of water → 15-litre tank, drawn, with the dose flowing along once. Then ₹40 a tank and three photo steps.
3. **Four benefits.** The label's claims as shelf-talker tags hanging from a shelf.
4. **Turn the bottle and read it.** Drag, the slider or three buttons (front, how to use, price and batch), with the label facts.
5. **Work out your field.** A calculation slip: tanks per spray × sprays gives tanks, bottles and ₹. A row of 30 capsule slots per bottle lights one per tank. Its button fills the bottle count into the order slip.
6. **The brand line.** स्वस्थ मिट्टी, बेहतर फसल, खुशहाल किसान.
7. **Questions.**
8. **The order slip.** A carbon-copy bill: what the farmer types appears in blue handwriting, and the total updates with the count.

On phones a bar with ₹1,200 · cash on delivery and the order button stays at the bottom after the first screen. It hides over the order slip.

## Editing words

All words for both languages live in `src/build.mjs`, in the object `T` (`T.hi` Hindi, `T.en` English). Edit them there, then rebuild:

```
node src/build.mjs
```

This rewrites `index.html`, `en.html` and the small pages; never edit the built HTML by hand. Every build stamps a new version on `site.css` and `site.js`, so visitors never get a stale copy.

## Files

| Path | What it is |
| --- | --- |
| `src/build.mjs` | the page template and every word (hi + en) |
| `src/pages.mjs` | privacy, terms and credits |
| `assets/client/site.css` | the whole design (no framework, no kit) |
| `assets/client/site.js` | the turning bottles, the bill counts, the calculator, the order slip checks, the phone order bar |
| `assets/client/cut/c00–c79.webp` | 80 frames of the bottle cut out of `KrishiJal_360_turntable.mp4`, 4.5° apart (phones load every second one) |
| `assets/client/bottle-front.webp` | the sharp front view of the bottle |
| `assets/client/logo-*.webp` | the client's logo (made for dark grounds) |
| `assets/img/` | stand-in photographs from Wikimedia Commons, credited in `credits.html` |
| `PRODUCT.md` | the product facts the design is built on |

## Preview locally

```
python -m http.server 5180
```

Then open http://localhost:5180. Use a server, because opening the file directly with `file://` blocks the scripts.

## Publishing the preview

GitHub Pages serves the `gh-pages` branch. To update the preview after a change:

```
git push origin main:gh-pages
```

## Before launch: what the client must supply

- **Where orders go.** The order slip currently has no live destination. Its `action` is a stand-in `mailto:order@krishijal.example`. Put a form service URL (Formspree, Google Apps Script, etc.) in `data-endpoint` on the order form in `src/build.mjs`, or give us a WhatsApp number to send orders there instead. Once the Shopify store exists, this becomes Shopify checkout with cash on delivery.
- **A phone or WhatsApp number**, if they want a call button.
- **Dose per acre.** With that figure, the calculator can ask for acres instead of tanks.
- **Real photographs** of farmers using KrishiJal, the capsule opened into water, the sprayer, and crops. Every photo in `assets/img/` is a licensed stand-in.
- **The domain.** Then add `<link rel="canonical">` (commented in the template's `<head>`).
- **A legal read** of `privacy.html` and `terms.html`, which are drafts written from the label and the form.
- **Confirm the order flow.** The page promises a confirmation call and payment when the bottle arrives.
