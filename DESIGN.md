---
name: KrishiJal
description: A calm, bright product picture first, then the krishi kendra's own paper-and-signboard world (signboard, shelf-talker tags, carbon-copy bill pad), for a Hindi-first farmer on a phone.
colors:
  signboard-green: "#0e4a2a"
  signboard-green-deep: "#0a3820"
  signboard-green-lit: "#1a6a3f"
  sky: "#a9c9e6"
  field-ink: "#1d3d29"
  sun-yellow: "#ffd84c"
  sun-yellow-deep: "#f2c230"
  sun-yellow-hover: "#ffe175"
  price-red: "#d7261e"
  stamp-red: "#b01c14"
  error-red: "#a0170f"
  carbon-blue: "#1f3a93"
  carbon-copy: "#d9e2f5"
  bill-paper: "#fff1b8"
  bill-paper-lite: "#fff8d9"
  bill-rule: "#e6cf72"
  ink: "#13261a"
  ink-soft: "#3a4a3e"
  on-green: "#f3f7ef"
  on-green-soft: "#cfe0cd"
  white: "#ffffff"
  wood-top: "#b07a45"
  wood-edge: "#c8925a"
  wood: "#7d4b25"
  wood-deep: "#5b3418"
  tag-string: "#5d4318"
typography:
  display:
    fontFamily: "Khand, Mukta, system-ui, sans-serif"
    fontSize: "clamp(46px, 13vw, 60px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  band:
    fontFamily: "Khand, Mukta, system-ui, sans-serif"
    fontSize: "clamp(44px, 12vw, 132px)"
    fontWeight: 700
    lineHeight: 0.95
  headline:
    fontFamily: "Khand, Mukta, system-ui, sans-serif"
    fontSize: "clamp(40px, 10vw, 76px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Khand, Mukta, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.05
  body:
    fontFamily: "Mukta, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Mukta, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Mukta, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.3
  button:
    fontFamily: "Khand, Mukta, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.01em"
  hand:
    fontFamily: "Kalam, Mukta, cursive"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  hairline: "4px"
  paper: "6px"
  photo: "8px"
  control: "12px"
  card: "14px"
  pill: "999px"
spacing:
  gutter-phone: "20px"
  gutter-desktop: "40px"
  section-phone: "64px"
  section-desktop: "112px"
  head-gap-phone: "32px"
  head-gap-desktop: "48px"
  column-gap: "64px"
  tap-min: "44px"
components:
  button-green:
    backgroundColor: "{colors.signboard-green}"
    textColor: "{colors.sun-yellow}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "52px"
  button-hero:
    backgroundColor: "{colors.signboard-green}"
    textColor: "{colors.sun-yellow}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 22px 0 24px"
    height: "56px"
  button-green-hover:
    backgroundColor: "{colors.signboard-green-lit}"
    textColor: "{colors.sun-yellow}"
  button-sun:
    backgroundColor: "{colors.sun-yellow}"
    textColor: "{colors.signboard-green-deep}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "52px"
  button-sun-hover:
    backgroundColor: "{colors.sun-yellow-hover}"
    textColor: "{colors.signboard-green-deep}"
  trust-bar:
    backgroundColor: "{colors.signboard-green-deep}"
    textColor: "{colors.on-green}"
    typography: "{typography.label}"
    padding: "14px 0"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.on-green}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.sun-yellow}"
    textColor: "{colors.signboard-green-deep}"
  qty-button:
    backgroundColor: "{colors.bill-paper-lite}"
    textColor: "{colors.signboard-green}"
    rounded: "{rounded.pill}"
    size: "44px"
  qty-button-hover:
    backgroundColor: "{colors.signboard-green}"
    textColor: "{colors.sun-yellow}"
  field-input:
    backgroundColor: "transparent"
    textColor: "{colors.carbon-blue}"
    typography: "{typography.hand}"
    rounded: "0"
    padding: "0 2px"
    height: "46px"
  bill-slip:
    backgroundColor: "{colors.bill-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.paper}"
    padding: "26px 18px 22px"
  step-line:
    backgroundColor: "{colors.bill-paper}"
    textColor: "{colors.ink}"
    padding: "14px 0"
  carbon-sheet:
    backgroundColor: "{colors.carbon-copy}"
    rounded: "{rounded.paper}"
  shelf-tag:
    backgroundColor: "{colors.sun-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "8px 8px 16px"
  faq-item:
    backgroundColor: "{colors.bill-paper-lite}"
    textColor: "{colors.signboard-green-deep}"
    rounded: "{rounded.control}"
    padding: "12px 18px"
  cost-pill:
    backgroundColor: "{colors.signboard-green}"
    textColor: "{colors.on-green}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
---




# Design System: KrishiJal

## Overview

**Creative North Star: "A Clear Morning, Then the Krishi Kendra"**

The page opens on one calm, bright picture: a sunlit field re-lit as a clear morning and thrown out of focus, the cut-out bottle standing sharp on it with a soft contact shadow, and the words sitting in the open sky with no panel behind them. One outcome headline, one lead line, one offer line with the numbers, one green order button and a small cash-on-delivery line. The bottle turns once on load and can be dragged. Under the picture a deep-green band carries the makers' marks, and from there the page becomes the village agri-input shop's own world: a painted signboard in deep green at the top and bottom, benefits hanging from a wooden shelf rail as yellow shelf-talker tags, the bottle on a wooden turntable to turn and read, and every number the farmer touches written on yellow carbon-bill paper in blue ballpoint handwriting, with a red COD rubber stamp on the bill and a blue carbon copy under the order slip. The world is built from things a farmer has already handled at a real krishi kendra, so nothing needs explaining.

Density is low and loud: signboard-scale Devanagari headlines, one idea per screen, large tap targets, and the numbers (₹1,200, 30 capsules, 30 tanks, ₹40 a tank, 15 litres) set bigger than the words around them. Colour lives in the signboard, the tags and the stamps; the paper surfaces stay quiet so the handwritten totals read first. The page is premium by being bright, confident and physical, not by being dark and glossy: the opening picture is a clear morning, never a dark premium hero.

**Key Characteristics:**
- The first screen is one bright photograph, one promise and one button; everything after it is the paper-and-signboard world.
- Signboard green and sun yellow carry the page; red is rare and means price, cash on delivery or an error.
- Below the opening picture, grounds are flat painted colour; depth comes from objects (rail, tags, disc, paper), never from light pools or glows.
- Bill paper holds the steps, the questions, the calculator and the order: ruled lines, a perforated torn top edge, soft long shadow.
- Quantities, totals and step numbers are handwriting (Kalam, carbon blue, tabular figures) and totals are re-"written" when they change.
- Every face covers Devanagari; Hindi is the primary page and English the second.
- Motion plays once to show how the product works, then responds only to touch.

## Colors

A painted-shop palette: one deep signboard green, one sun yellow lifted from the bottle's label pill, a red kept for price, stamp and error, and a carbon-blue ink, over warm bill-paper yellows and a little wood; the opening picture adds a clear-morning sky blue and a dark field green for the words written on it.

### Primary
- **Signboard Green** (#0e4a2a): the page ground. The shelf and order sections, the green order buttons (the hero's one button among them), the COD truck icon in the hero, quantity-button borders, headlines on paper, pad and bill title rules, the calculator's arithmetic line.
- **Signboard Green Deep** (#0a3820): the signboard itself. Header, trust bar, footer, the fixed phone order bar, the turntable section, the promise band behind its photograph, the hero headline and offer figures on the sky, and text on sun-yellow surfaces.
- **Signboard Green Lit** (#1a6a3f): hover state of green buttons and the scrollbar thumb.

### Secondary
- **Sun Yellow** (#ffd84c): the label's pill colour. Text on the green button, the sun button in the phone order bar, the 5px footer edge and 3px order-bar edge, the trust-bar icons, shelf-talker tags, selected chips, focus rings on green grounds, headline accents on green.
- **Sun Yellow Hover** (#ffe175): hover state of the sun button.
- **Sun Yellow Deep** (#f2c230): the yellow half of a lit capsule slot in the calculator.

### Tertiary
- **Price Red** (#d7261e): the price at the end of the calculator's arithmetic line (the last figure of "1 bottle = 30 capsules = 30 tanks = ₹1,200"), and nowhere else.
- **Stamp Red** (#b01c14): the COD rubber stamp, darkened from the price red so its small type holds contrast on paper.
- **Error Red** (#a0170f): invalid-field underlines, field error messages and failed order status text.
- **Carbon Blue** (#1f3a93): ballpoint ink. Handwritten quantities, totals, step numbers and typed-in order fields; the text caret; focus rings on paper surfaces; the faint rules of the carbon copy; the dashed preview note on the order slip.
- **Carbon Copy** (#d9e2f5): the blue carbon sheet that sits offset and tilted behind the order slip.

### Neutral
- **Sky** (#a9c9e6): the hero's ground before the field photograph loads, matched to the photograph's clear sky so the words never sit on an empty box.
- **Field Ink** (#1d3d29): secondary text written on the sky: the hero's lead line, offer line and cash-on-delivery line.
- **Bill Paper** (#fff1b8): the steps slip, the FAQ section ground, the calculator pad and the order bill.
- **Bill Paper Lite** (#fff8d9): the ground of the dose and calculator sections, label-facts panel, FAQ items, quantity-button fill.
- **Bill Rule** (#e6cf72): ruled lines on the bill (every 42px on the pad, 56px on the order bill), dividers between step lines, dashed underlines, FAQ borders.
- **Ink** (#13261a): body text on paper.
- **Ink Soft** (#3a4a3e): secondary text, sublabels, field labels and field underlines at rest.
- **On Green** (#f3f7ef) and **On Green Soft** (#cfe0cd): primary and secondary text on green grounds.
- **White** (#ffffff): the round white discs behind the dose drawings, the promise band's base text colour, and (at 14%) the footer's legal divider.
- **Wood Top** (#b07a45), **Wood Deep** (#5b3418), **Wood** (#7d4b25) and **Wood Edge** (#c8925a): the shop's wood, in two places only. Top is the lit face of the shelf rail the tags hang from, deep is the rail's 3px thickness below it; wood is the turntable disc and edge its 3px rim.
- **Tag String** (#5d4318): the 2px string each shelf tag hangs from.

### Named Rules
**The Price-and-Cash Red Rule.** Red appears on prices, the COD stamp and error states, nowhere else. If a red element is neither a price, a payment promise nor an error, it is wrong.

**The Ballpoint Rule.** Carbon blue is ink, not a UI colour: it marks only what the farmer writes or what the bill calculates (quantities, totals, step numbers, typed fields), the carbon copy, and focus on paper.

**The Flat Wall Rule.** Grounds are flat painted colour. No radial light pools, spotlights or glows behind the product; the world gets depth from the rail, the tags, the disc and the shadows objects cast. The exceptions are photographs used as a ground: the opening field picture (soft, bright, out of focus, the words in its sky with no panel) and the promise band's harvest photograph under its deep-green scrim. A soft elliptical contact shadow under a bottle is a shadow, not a light pool, and is allowed.

## Typography

**Display Font:** Khand (with Mukta, system-ui)
**Body Font:** Mukta (with system-ui)
**Handwriting Font:** Kalam (with Mukta, cursive)

**Character:** Khand is the condensed painted lettering of a shop signboard; Mukta is the plain, even Hindi a farmer reads on a phone; Kalam is the shopkeeper's ballpoint on the bill. All three are loaded only in the weights used (Khand 600/700, Mukta 400/600/700, Kalam 700).

### Hierarchy
- **Display** (Khand 600, clamp(46px, 13vw, 60px) on phone, clamp(60px, min(6.6vw, 11svh), 96px) from 900px, line-height 1.02 / 1, −0.01em, balanced wrap): the hero's outcome headline, "जड़ें मज़बूत, फसल भरपूर" / "Strong roots. A full harvest.", in deep green on the sky. One per page.
- **Band** (Khand 700, clamp(44px, 12vw, 132px), 0.95, max 12ch, sun yellow): the promise band line printed on every bottle.
- **Headline** (Khand 700, clamp(40px, 10vw, 76px), 0.98, balanced wrap): section heads, green on paper, sun yellow on green.
- **Title** (Khand 700, 23–32px, 1.02–1.05): step, tag, pad and bill titles; also big flow numbers (26px phone, 40px desktop), price figures (28–52px) and the calculator's arithmetic line (34px phone, stacked at 64px desktop).
- **Lead** (Mukta 400, 18px phone / 21px desktop, 1.45–1.5): the hero's lead and offer lines in field ink, the offer's ₹ figures bold in deep green with tabular figures; section intros use the same size in ink soft.
- **Body** (Mukta 400, 17px, 1.6): running text, max 36ch in heads, 52–62ch in long answers.
- **Label** (Mukta 600, 15px, 1.3; 16px on desktop trust bar and hero COD line): field labels, sum labels, sublabels, trust-bar marks, the hero COD line, legal.
- **Button** (Khand 700, 22px, 1; 24px on the hero button on phone, 26px on tall buttons and the hero button from 900px): every call to action.
- **Hand** (Kalam 700, tabular figures, carbon blue, 24–68px): quantities, totals, step numbers (40px phone, 56px desktop), typed field values.

### Named Rules
**The Numbers Are Bigger Rule.** A price, a count or a total is always set larger than the words describing it: the total in hand at 30–68px beside a 15–17px label, and the bottle's arithmetic (1 bottle = 30 capsules = 30 tanks = ₹1,200) at signboard scale beside the pad. On the first screen, where the headline carries the outcome, the offer's figures are bolded and darkened instead.

**The No Kicker Rule.** A section head is a headline and at most one plain sentence. No small labels or eyebrows above it, the hero's headline included.

## Layout

Phone first at 360–412px, one breakpoint at 900px (plus a centring step for the hero copy from 700px to 899px). Content sits in a single wrap of min(100% − 2 × gutter, 1180px) with a 20px gutter on phone and 40px from 900px. After the hero and its trust bar, sections stack as full-bleed bands that alternate ground (paper-lite, green signboard, deep green, paper-lite, photograph, bill paper, green), with 64px block padding on phone and 112px on desktop. Section heads sit 32px (phone) / 48px (desktop) above their content.

The hero fills the first screen below the header. On phone the copy sits at the top of the sky (28px from the header) and the bottle stage takes the rest, the bottle as tall as the stage allows (up to 520px); the order button is full width. From 900px the hero splits into copy left and bottle right (1.05fr / .95fr, 48px gap), the copy set clamp(40px, 10svh, 120px) down from the header and the button at its own width (at least 280px). The trust bar directly under it is a single centred row of three marks that wraps on narrow phones.

At 900px the page opens into two columns with a 64px column gap: the calculator, FAQ, order and turntable sections pair a head column with a working column (about .8–.9fr / 1.1–1.2fr). The four shelf tags go from two columns to four; the three steps stay one slip, capped at 900px, with each line a number / photo / text row (30px / 88px / 1fr on phone, 48px / 150px / 1fr on desktop).

On phone a fixed order bar (price left, order button right) appears once the hero has scrolled away and hides when the order form is in view; the footer reserves room for it. Tap targets are at least 44px; primary buttons 52px, the hero button 56px (60px from 900px), tall ones 60px.

## Elevation & Depth

Depth is physical, not interface chrome: objects stand on the ground or hang on a rail and cast soft, downward shadows. Paper sheets and hanging tags use a diffuse shadow with a strong negative spread so they lift at the bottom edge only; each cut-out bottle gets a drop-shadow filter, and the hero bottle also a dark elliptical contact shadow on the field; the carbon copy sits 8px right and 12px down, tilted 1.2°, under the order slip. Wood has thickness: the shelf rail draws its front lip as a 0-blur band of deep wood directly below, and the turntable disc carries a 3px edge rim and an inset shade. Below the opening picture grounds are flat; there are no light pools and no glow effects.

### Shadow Vocabulary
- **Paper lift** (`box-shadow: 0 1px 0 rgb(0 0 0 / .05), 0 18px 34px -20px rgb(0 0 0 / .55)`): steps slip, calculator pad, order bill.
- **Carbon under** (`box-shadow: 0 18px 30px -20px rgb(0 0 0 / .6)`): the carbon copy behind the order slip.
- **Hanging tag** (`box-shadow: 0 16px 24px -18px rgb(0 0 0 / .8)`): shelf-talker tags.
- **Rail** (`box-shadow: 0 3px 0 #5b3418, 0 8px 10px -4px rgb(0 0 0 / .5)`): the shelf rail's wood thickness and its shadow.
- **Button press** (`box-shadow: 0 3px 6px -1px rgb(0 0 0 / .35), 0 14px 22px -12px rgb(10 56 32 / .8)`): green button at rest, collapsing to `0 1px 3px rgb(0 0 0 / .35)` while pressed.
- **Bottle on the field** (`filter: drop-shadow(0 20px 16px rgb(8 28 10 / .3))` with a contact shadow `radial-gradient(closest-side, rgb(8 28 10 / .7), rgb(8 28 10 / 0))` in a 210 × 26px ellipse, 340 × 40px from 900px): the hero bottle.
- **Bottle on the turntable** (`filter: drop-shadow(0 22px 20px rgb(0 0 0 / .5))`) over the **disc** (`box-shadow: inset 0 -6px 10px rgb(0 0 0 / .35), 0 10px 18px -10px rgb(0 0 0 / .7)`).

### Named Rules
**The Sun Overhead Rule.** Shadows fall straight down and are soft. A shadow that falls sideways breaks the world; a hard-edged band is allowed only as the visible thickness of wood (the shelf rail), directly below it, never under a card, button or sheet.

## Shapes

Corners are gently rounded and stay small: 4px for focus rings, 6px for paper sheets and the carbon copy, 8px for photos inside slips and tags, 12px for buttons, panels and FAQ items, 14px for shelf tags, full pills for chips, the cost badge and round quantity buttons. Signature silhouettes come from real objects: the perforated, torn top edge of every bill sheet (a 14px repeat of 4px half-circles in the colour behind it); shelf tags hung by a 2px string from a wooden rail with a punched hole and a slight resting tilt; the turntable as a flat 5:1 wooden ellipse; a circular double-ruled rubber stamp at −14°; capsule slots as small rounded bars. Borders are functional: the 5px sun-yellow footer edge and 3px order-bar edge, 2px green rules under bill titles, 1.5px rule lines between steps, 2px underlines on fields, dashed rule lines on the paper.

## Components

### Buttons
Painted, chunky and unmistakable; the label is a short Hindi verb at signboard weight with a line arrow that nudges right on hover.
- **Shape:** gently rounded (12px), 52px tall, 24px left / 22px right padding; full width inside bills; 60px / 26px type for the tall variant.
- **Green (primary on paper and on the sky):** signboard green ground, sun yellow text, button-press shadow. The hero carries exactly one, 56px / 24px on phone (full width), 60px / 26px from 900px.
- **Sun (primary on green):** sun yellow ground, deep green text, a slightly darker press shadow; used in the phone order bar.
- **Hover / Focus / Active:** green lifts to lit green, sun to sun-yellow hover; the arrow moves 3px; pressing drops the button 2px and collapses the shadow; focus is a 3px sun ring (carbon blue on paper) offset 3px.

### Chips
- **Style:** 44px pills with a 2px half-opacity sun border and on-green text, on the turntable.
- **State:** hover firms the border to full sun; selected (aria-pressed) fills sun with deep green text.

### Cards / Containers
- **Bill sheet:** bill paper, 6px corners, ruled lines, perforated top edge, paper-lift shadow, a 2px green title rule with the sheet name left and a date or note right. The surface for every form and calculation.
- **Steps slip:** one unruled bill sheet holding the three steps as lines divided by 1.5px bill-rule borders: a handwritten carbon-blue number, a square 8px-cornered photo (4:3 on desktop), a Khand title in green and one sentence.
- **Shelf tag:** sun yellow, 14px corners, 4:3 photo, line icon, title and one sentence; hangs on a string and straightens to 0° on hover or focus.
- **Panels:** label facts and FAQ items on bill-paper-lite with 12px corners and bill-rule dividers or 1.5px borders; the FAQ sits on a bill-paper ground.
- **Trust bar:** a deep-green band directly under the hero, 14px (18px desktop) block padding, the three makers' marks (WHO-GMP plant, ISO 9001:2015, Make in India) in Mukta 600 on-green, each led by a 20px sun-yellow line icon (a shield, then checks).

### Inputs / Fields
- **Style:** no box. A 2px ink-soft underline on transparent paper, 46px tall, the value typed in Kalam 700 at 24px in carbon blue, label above in Mukta 600 15px.
- **Focus:** the underline turns carbon blue and doubles with a 2px blue shadow line.
- **Error:** the underline turns error red and an error-red message sits 6px below.
- **Quantity stepper:** round 44px − and + buttons (2px green ring on paper-lite, filling green with sun icon on hover, scaling to .92 on press) around a handwritten number.

### Navigation
- **Signboard header:** a plain deep-green band, 64px tall (78px desktop), the logo (40px phone, 50px desktop) and a language switch; no order button, so the hero's one button is the only one on the first screen. From 900px a text nav in Mukta 600 17px appears, on-green with a 2px sun underline that wipes in on hover.
- **Footer:** the same signboard at the bottom with a 5px sun-yellow top edge, logo 72–96px, link rows with 10px vertical padding.
- **Phone order bar:** fixed deep-green bar with a 3px sun top edge, price in Khand sun yellow and a sun button, slides away (280ms) when hidden.

### The Clear Morning (signature)
The hero: the field photograph (`hero-field-phone.webp` below 700px, `hero-field-1600.webp` above; a stand-in, credited) covering the band at 50% 30%, on a sky-blue fallback ground; the outcome headline, lead, offer and COD line written straight on the sky in deep green and field ink; the cut-out bottle in sharp focus on the field with its drop-shadow and elliptical contact shadow. The bottle turns one full revolution on load (2s, ease-out, once the first frames are in) and turns by drag, settling back to the front label in 700ms when let go; under reduced motion it stays still at the front.

### The Bill Pad (signature)
The field calculator and order slip. Beside the pad, the bottle's arithmetic is set at signboard scale in green, ending on the price in red. Tapping + or typing a number rewrites the total in carbon-blue handwriting (a 420ms left-to-right reveal), and a row of 30 capsule slots (15 a row on phone, 30 on desktop) lights one slot per tank in half green, half sun yellow. The order slip sits on its carbon copy; the COD stamp is multiplied into the paper.

### The Turntable
The bottle again on a wooden disc on deep green, with a range slider and view chips to turn it and read the label, beside the label-facts panel.

## Do's and Don'ts

### Do:
- **Do** open on one bright, calm picture with one promise and one order button; keep the words on the clear sky with no panel behind them.
- **Do** keep red to prices, the COD stamp (#b01c14) and error states (#a0170f).
- **Do** write every quantity, total, step number and typed order value in Kalam 700, carbon blue, tabular figures, and re-write totals with the 420ms reveal when they change.
- **Do** put every form, calculation and list of steps on a bill sheet: bill paper, perforated top edge, paper-lift shadow, and set the perforation colour to the ground behind it.
- **Do** frame the page with the signboard: deep green at header and footer, the footer with its 5px sun-yellow top edge.
- **Do** keep tap targets at 44px or more and primary buttons at 52px, and keep price, COD and the order button within a thumb's reach on phone (the fixed order bar).
- **Do** use the one easing, cubic-bezier(.16, 1, .3, 1), with 140–280ms for state changes; let demonstrative motion (the hero bottle's turn, dose flow, tank fill) play once and stop, and switch it all off under reduced motion.
- **Do** draw icons as 24px line SVGs (1.9 stroke, round caps and joins; 2.4–2.7 inside buttons and small marks).

### Don't:
- **Don't** darken the opening picture into a dark premium hero, or put a panel, card or scrim behind the hero's words.
- **Don't** add a second order button to the first screen.
- **Don't** light flat grounds with radial spotlights, tube-light glows or gradient pools.
- **Don't** use hard offset shadows under cards, buttons or sheets, or sideways light; the only hard-edged band is the thickness of wood.
- **Don't** put small labels or eyebrows above section headlines or the hero headline.
- **Don't** use a face without Devanagari coverage, or set Hindi in a Latin fallback.
- **Don't** loop ambient animation; after the first play, motion answers only to touch and drag.
- **Don't** use carbon blue for decoration, links or buttons.
