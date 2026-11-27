# KrishiJal (कृषिजल) website

A static, Hindi-first website for KrishiJal humic and fulvic acid powder capsules, with an English version.
There is no framework and no build server. It is plain HTML, CSS and JavaScript, so any static host can serve it.

- `index.html` is the Hindi page (the main page).
- `en.html` is the English page.
- `privacy.html`, `terms.html` and `credits.html` are small bilingual pages.

## Page structure

1. **Hero.** The bottle is cut out of the client's 360° turntable film. It stands in a sunrise wheat field and makes one full turn on load. After that it follows the mouse; on a phone you drag it.
2. **Crop strip and four benefits.** These are the four claims printed on the label, each with a photograph.
3. **Bottle from every side.** A pinned section: the bottle turns 360° as you scroll and stops on the front, the how-to panel and the price/batch panel.
4. **Three steps.** The label's method, with photographs.
5. **Brand line.** "स्वस्थ मिट्टी, बेहतर फसल, खुशहाल किसान" lights up word by word as you scroll.
6. **Field calculator.** Tanks per spray × sprays per season gives tanks, bottles and ₹ total. Its button fills the bottle count into the order form.
7. **Questions.**
8. **Order form.** It sits beside a bottle you can turn by hand.
9. **Footer.**

## Editing words

All the words for both languages live in `src/build.mjs`, in the object `T`: `T.hi` is Hindi and `T.en` is English.
Edit them there, then rebuild:

```
node src/build.mjs
```

This rewrites `index.html`, `en.html`, `privacy.html`, `terms.html` and `credits.html`. Never edit the built HTML files by hand; the next build overwrites them.
Each build also stamps a new version on `site.css` and `site.js`, so visitors never get a stale copy.

## Files

| Path | What it is |
| --- | --- |
| `src/build.mjs` | the page template and every word (hi + en) |
| `src/pages.mjs` | the privacy, terms and credits pages |
| `assets/client/site.css` | the site's own design (brand colours, hero, showcase, calculator...) |
| `assets/client/site.js` | the turning bottles, the calculator, the crop strip's pause button |
| `assets/client/cut/c00–c79.webp` | 80 frames of the bottle cut out of `KrishiJal_360_turntable.mp4` (4.5° apart; phones load every second one) |
| `assets/client/bottle-front.webp` | the sharp front view used when the hero bottle is at rest |
| `assets/client/hero-field-*.webp` | the hero's wheat-field backdrop |
| `assets/client/logo-*.webp` | the client's logo (white "Krishi", gold "Jal": made for dark grounds) |
| `assets/img/` | stand-in photographs from Wikimedia Commons (credited in `credits.html`) |
| `assets/system.css`, `system.js`, `motion/`, `layout/`, `ui/`, `moments/` | the base design system (grid, buttons, form handling, hover motion, the word-by-word line) |

## Preview locally

```
python -m http.server 5180
```

Then open http://localhost:5180. Use a server: opening the file directly with `file://` blocks the scripts.

## Before launch: what the client must supply

- **Where orders go.** The order form currently has no live destination. Its `action` is a stand-in `mailto:order@krishijal.example`.
  Either put a form service URL (Formspree, Google Apps Script, etc.) in `data-endpoint` on the `<form>` in `src/build.mjs`, or give us a WhatsApp business number and we will send orders to WhatsApp instead.
- **A phone or WhatsApp number**, if they want a call or WhatsApp button. The site shows none until one is given.
- **Dosage per acre.** The label gives 1 capsule per 15-litre tank, but not how many tanks an acre needs. With that figure, the calculator can ask for acres instead of tanks.
- **Real photographs** to replace the stand-ins: farmers using KrishiJal, the capsule being opened into water, the sprayer, crops before and after. Every photograph in `assets/img/` and `hero-field-*.webp` is a licensed stand-in.
- **The domain.** Then add `<link rel="canonical">` (commented in the template's `<head>`).
- **A legal read** of `privacy.html` and `terms.html`. They are drafts written only from what the label and the form say.
- **Confirm the order flow.** The page promises "we will call your number to confirm the order" and "no money is taken before your order is confirmed".

## Hosting

Upload the folder as it is to any static host: Netlify, Vercel, Cloudflare Pages, GitHub Pages or plain shared hosting.
The `src/` folder, `README.md` and `.gitignore` are not needed on the server.
