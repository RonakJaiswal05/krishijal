---
name: KrishiJal
description: The krishi kendra counter, a shop signboard, a price tag and a carbon-copy bill pad, for a Hindi-first farmer on a phone.
colors:
  signboard-green: "#0e4a2a"
  signboard-green-deep: "#0a3820"
  signboard-green-lit: "#1a6a3f"
  shop-wall: "#11502f"
  sun-yellow: "#ffd84c"
  sun-yellow-deep: "#f2c230"
  sun-yellow-hover: "#ffe175"
  price-tag-red: "#d7261e"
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
  counter-top: "#b07a45"
  counter-edge: "#c8925a"
  counter-wood: "#7d4b25"
  counter-wood-deep: "#5b3418"
  tag-string: "#5d4318"
typography:
  display:
    fontFamily: "Khand, Mukta, system-ui, sans-serif"
    fontSize: "clamp(50px, 14.5vw, 128px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.01em"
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

**Creative North Star: "The Krishi Kendra Counter"**

The site is the village agri-input shop seen from the customer's side of the counter. A painted signboard in deep green with a sun-yellow edge frames the top and bottom of every page; behind the counter is a flat green shop wall with a stock shelf of the same bottles; the bottle stands on a wooden counter top seen in perspective, with a red price tag tied on by a string; benefits hang from a shelf rail as yellow shelf-talker tags; and every number the farmer touches is written on yellow carbon-bill paper in blue ballpoint handwriting, with a red COD rubber stamp on the bill and a blue carbon copy under the order slip. The world is built from things a farmer has already handled at a real counter, so nothing needs explaining.

Density is low and loud: signboard-scale Devanagari headlines, one idea per screen, large tap targets, and the numbers (₹1,200, 30 capsules, 30 tanks, ₹40 a tank, 15 litres) set bigger than the words around them. Colour lives in the signboard, the tags and the stamps; the paper surfaces stay quiet so the handwritten totals read first. The page is premium by being confident and physical, not by being dark and glossy: it refuses the category default of a dark premium hero with a product standing in a field.

**Key Characteristics:**
- Signboard green and sun yellow carry the page; red is rare and means price, cash on delivery or an error.
- Grounds are flat painted colour; depth comes from objects (shelf, counter, tags, paper), never from light pools or glows.
- Bill paper holds the steps, the questions, the calculator and the order: ruled lines, a perforated torn top edge, soft long shadow.
- Quantities, totals and step numbers are handwriting (Kalam, carbon blue, tabular figures) and totals are re-"written" when they change.
- Every face covers Devanagari; Hindi is the primary page and English the second.
- Motion plays once to show how the product works, then responds only to touch.

## Colors

A painted-shop palette: one deep signboard green, one sun yellow lifted from the bottle's label pill, a red kept for price, stamp and error, and a carbon-blue ink, all over warm bill-paper yellows and counter wood.

### Primary
- **Signboard Green** (#0e4a2a): the page ground. The shelf and order sections, the primary order button, quantity-button borders, headlines on paper, pad and bill title rules, the calculator's arithmetic line.
- **Signboard Green Deep** (#0a3820): the signboard itself. Header, footer, the fixed phone order bar, the turntable section, the promise band behind the photograph, and text on sun-yellow surfaces.
- **Signboard Green Lit** (#1a6a3f): hover state of green buttons and the scrollbar thumb.
- **Shop Wall** (#11502f): the flat back wall of the hero, one step lighter than the page ground so the counter scene reads as its own room; the perforation colour of the hero bill strip.

### Secondary
- **Sun Yellow** (#ffd84c): the label's pill colour. Text on the green button, the sun button, the 5px signboard edges, shelf-talker tags, selected chips, focus rings on green grounds, headline accents on green.
- **Sun Yellow Hover** (#ffe175): hover state of the sun button.
- **Sun Yellow Deep** (#f2c230): the yellow half of a lit capsule slot in the calculator.

### Tertiary
- **Price-Tag Red** (#d7261e): the MRP tag in the counter scene and the price at the end of the calculator's arithmetic line.
- **Stamp Red** (#b01c14): the COD rubber stamp, darkened from the tag red so its small type holds contrast on paper.
- **Error Red** (#a0170f): invalid-field underlines, field error messages and failed order status text.
- **Carbon Blue** (#1f3a93): ballpoint ink. Handwritten quantities, totals, step numbers and typed-in order fields; the text caret; focus rings on paper surfaces; the faint rules of the carbon copy.
- **Carbon Copy** (#d9e2f5): the blue carbon sheet that sits offset and tilted behind the order slip.

### Neutral
- **Bill Paper** (#fff1b8): the hero bill strip, the steps slip, the FAQ section ground, the calculator pad and the order bill.
- **Bill Paper Lite** (#fff8d9): the ground of the dose and calculator sections, label-facts panel, FAQ items, quantity-button fill.
- **Bill Rule** (#e6cf72): ruled lines on the bill (every 42px on the strip and pad, 56px on the order bill), dividers between step lines, dashed underlines, FAQ borders.
- **Ink** (#13261a): body text on paper.
- **Ink Soft** (#3a4a3e): secondary text, sublabels, field labels and field underlines at rest.
- **On Green** (#f3f7ef) and **On Green Soft** (#cfe0cd): primary and secondary text on green grounds.
- **Counter Top** (#b07a45), **Counter Edge** (#c8925a), **Counter Wood** (#7d4b25) and **Counter Wood Deep** (#5b3418): the wood of the shop. Top is the lit surface (counter top in perspective, shelf rail); edge is the highlight lip on the counter front and turntable disc; wood is the counter front, stock-shelf plank and disc; deep is the plank thickness and the counter's foot.
- **Tag String** (#5d4318): the 2px string each shelf tag hangs from.

### Named Rules
**The Price-and-Cash Red Rule.** Red appears on prices, the COD stamp and error states, nowhere else. If a red element is neither a price, a payment promise nor an error, it is wrong.

**The Ballpoint Rule.** Carbon blue is ink, not a UI colour: it marks only what the farmer writes or what the bill calculates (quantities, totals, step numbers, typed fields), the carbon copy, and focus on paper.

**The Flat Wall Rule.** Grounds are flat painted colour. No radial light pools, spotlights or glows behind the product; the scene gets depth from the shelf, the counter and the shadows objects cast.

## Typography

**Display Font:** Khand (with Mukta, system-ui)
**Body Font:** Mukta (with system-ui)
**Handwriting Font:** Kalam (with Mukta, cursive)

**Character:** Khand is the condensed painted lettering of a shop signboard; Mukta is the plain, even Hindi a farmer reads on a phone; Kalam is the shopkeeper's ballpoint on the bill. All three are loaded only in the weights used (Khand 600/700, Mukta 400/600/700, Kalam 700).

### Hierarchy
- **Display** (Khand 700, clamp(50px, 14.5vw, 128px) on phone, clamp(64px, 7.4vw, 108px) on one line at 900px+, line-height 0.95): the hero line "1 कैप्सूल = 1 टंकी" in white with a sun-yellow half, and the promise band line (clamp(44px, 12vw, 132px), max 12ch, sun yellow).
- **Headline** (Khand 700, clamp(40px, 10vw, 76px), 0.98, balanced wrap): section heads, green on paper, sun yellow on green.
- **Title** (Khand 700, 23–32px, 1.02–1.05): step, tag, pad and bill titles; also big flow numbers (26px phone, 40px desktop), price figures (28–52px) and the calculator's arithmetic line (34px phone, stacked at 64px desktop).
- **Body** (Mukta 400, 17px, 1.6; section intros 18px phone / 20px desktop at 1.5): running text, max 36ch in heads, 52–62ch in long answers.
- **Label** (Mukta 600, 15px, 1.3): field labels, sum labels, sublabels, legal.
- **Button** (Khand 700, 22px, 1; 26px on tall buttons): every call to action.
- **Hand** (Kalam 700, tabular figures, carbon blue, 24–68px): quantities, totals, step numbers (40px phone, 56px desktop), typed field values.

### Named Rules
**The Numbers Are Bigger Rule.** A price, a count or a total is always set larger than the words describing it: the total in hand at 30–68px beside a 15–17px label, and the bottle's arithmetic (1 bottle = 30 capsules = 30 tanks = ₹1,200) at signboard scale beside the pad.

**The No Kicker Rule.** A section head is a headline and at most one plain sentence. No small labels or eyebrows above it.

## Layout

Phone first at 360–412px, one breakpoint at 900px. Content sits in a single wrap of min(100% − 2 × gutter, 1180px) with a 20px gutter on phone and 40px from 900px. Sections stack as full-bleed bands that alternate ground (shop wall, paper-lite, green signboard, deep green, bill paper), with 64px block padding on phone and 112px on desktop. Section heads sit 32px (phone) / 48px (desktop) above their content.

At 900px the page opens into two columns with a 64px column gap: the hero puts headline and bill strip left and the bottle on the counter right (1.08fr / .92fr, 40px gap); the calculator, FAQ, order and turntable sections pair a head column with a working column (about .8–.9fr / 1.1–1.2fr). The four shelf tags go from two columns to four; the three steps stay one slip, capped at 900px, with each line a number / photo / text row (30px / 88px / 1fr on phone, 48px / 150px / 1fr on desktop).

On phone a fixed order bar (price left, order button right) rides the bottom edge and hides when the order form is in view; the footer reserves room for it. Tap targets are at least 44px; primary buttons 52px, tall ones 60px.

## Elevation & Depth

Depth is physical, not interface chrome: objects sit on a counter or hang on a rail and cast soft, downward shadows. Paper sheets and hanging tags use a diffuse shadow with a strong negative spread so they lift at the bottom edge only; the bottle gets a drop-shadow filter and a dark elliptical floor shadow; the carbon copy sits 8px right and 12px down, tilted 1.2°, under the order slip. Wood has thickness: the stock-shelf plank and the shelf rail draw their front lip as a 0-blur band of deep wood directly below, and the counter front carries a 3px edge highlight. Grounds are flat; there are no light pools and no glow effects.

### Shadow Vocabulary
- **Paper lift** (`box-shadow: 0 1px 0 rgb(0 0 0 / .05), 0 18px 34px -20px rgb(0 0 0 / .55)`): bill strip, steps slip, calculator pad, order bill.
- **Carbon under** (`box-shadow: 0 18px 30px -20px rgb(0 0 0 / .6)`): the carbon copy behind the order slip.
- **Hanging tag** (`box-shadow: 0 16px 24px -18px rgb(0 0 0 / .8)`): shelf-talker tags.
- **Plank** (`box-shadow: 0 6px 0 -2px #5b3418, 0 16px 14px -10px rgb(0 0 0 / .5)`): the stock shelf's thickness and its shadow on the wall; the shelf rail uses `0 3px 0 #5b3418, 0 8px 10px -4px rgb(0 0 0 / .5)`.
- **Button press** (`box-shadow: 0 3px 6px -1px rgb(0 0 0 / .35), 0 14px 22px -12px rgb(10 56 32 / .8)`): green button at rest, collapsing to `0 1px 3px rgb(0 0 0 / .35)` while pressed.
- **Bottle on counter** (`filter: drop-shadow(0 16px 12px rgb(0 0 0 / .45))`; `0 22px 20px / .5` on the turntable): the cut-out bottle.

### Named Rules
**The Lit Counter Rule.** Shadows fall straight down and are soft. A shadow that falls sideways breaks the room; a hard-edged band is allowed only as the visible thickness of wood (plank, rail), directly below it, never under a card, button or sheet.

## Shapes

Corners are gently rounded and stay small: 4px for focus rings and the tag's square end, 6px for paper sheets and the carbon copy, 8px for photos inside slips and tags, 12px for buttons, panels and FAQ items, 14px for shelf tags, full pills for chips, the cost badge and round quantity buttons. Signature silhouettes come from real objects: the price tag's clipped arrow end with a punched string hole; the counter top as a trapezoid in perspective (inset 5% each side on phone, 3% on desktop); the perforated, torn top edge of every bill sheet (a 14px repeat of 4px half-circles in the colour behind it); shelf tags hung by a 2px string from a wooden rail with a punched hole and a slight resting tilt; a circular double-ruled rubber stamp at −14°; capsule slots as small rounded bars. Borders are functional: the 5px sun-yellow signboard edge, 2px green rules under bill titles, 1.5px rule lines between steps, 2px underlines on fields, dashed rule lines on the paper.

## Components

### Buttons
Painted, chunky and unmistakable; the label is a short Hindi verb at signboard weight with a line arrow that nudges right on hover.
- **Shape:** gently rounded (12px), 52px tall, 24px side padding; full width inside bills; 60px / 26px type for the tall variant.
- **Green (primary on paper):** signboard green ground, sun yellow text, button-press shadow.
- **Sun (primary on green):** sun yellow ground, deep green text, a slightly darker press shadow.
- **Hover / Focus / Active:** green lifts to lit green, sun to sun-yellow hover; the arrow moves 3px; pressing drops the button 2px and collapses the shadow; focus is a 3px sun ring (carbon blue on paper) offset 3px.

### Chips
- **Style:** 44px pills with a 2px half-opacity sun border and on-green text, on the turntable.
- **State:** hover firms the border to full sun; selected (aria-pressed) fills sun with deep green text.

### Cards / Containers
- **Bill sheet:** bill paper, 6px corners, ruled lines, perforated top edge, paper-lift shadow, a 2px green title rule with the sheet name left and a date or note right. The surface for every form and calculation.
- **Steps slip:** one unruled bill sheet holding the three steps as lines divided by 1.5px bill-rule borders: a handwritten carbon-blue number, a square 8px-cornered photo (4:3 on desktop), a Khand title in green and one sentence.
- **Shelf tag:** sun yellow, 14px corners, 4:3 photo, line icon, title and one sentence; hangs on a string and straightens to 0° on hover or focus.
- **Panels:** label facts and FAQ items on bill-paper-lite with 12px corners and bill-rule dividers or 1.5px borders; the FAQ sits on a bill-paper ground.

### Inputs / Fields
- **Style:** no box. A 2px ink-soft underline on transparent paper, 46px tall, the value typed in Kalam 700 at 24px in carbon blue, label above in Mukta 600 15px.
- **Focus:** the underline turns carbon blue and doubles with a 2px blue shadow line.
- **Error:** the underline turns error red and an error-red message sits 6px below.
- **Quantity stepper:** round 44px − and + buttons (2px green ring on paper-lite, filling green with sun icon on hover, scaling to .92 on press) around a handwritten number.

### Navigation
- **Signboard header:** deep green with a 5px sun-yellow bottom edge, the logo (40px phone, 50px desktop), a language switch and a compact order button. From 900px a text nav in Mukta 600 17px appears, on-green with a 2px sun underline that wipes in on hover.
- **Footer:** the same signboard at the bottom, logo 72–96px, link rows with 10px vertical padding.
- **Phone order bar:** fixed deep-green bar with a 3px sun top edge, price in Khand sun yellow, slides away (280ms) when hidden.

### The Bill Pad (signature)
The field calculator and order slip. Beside the pad, the bottle's arithmetic is set at signboard scale in green, ending on the price in red. Tapping + or typing a number rewrites the total in carbon-blue handwriting (a 420ms left-to-right reveal), and a row of 30 capsule slots (15 a row on phone, 30 on desktop) lights one slot per tank in half green, half sun yellow. The order slip sits on its carbon copy; the COD stamp is multiplied into the paper.

### The Counter Scene (signature)
The hero: a flat shop wall with a darkened stock shelf of bottles on a wooden plank, the cut-out bottle large on a wooden counter top in perspective with an elliptical floor shadow, and the red price tag tied on with a string that swings once on load (1.8s). The bottle turns by drag; the turntable section repeats the bottle on a wooden disc with a range slider and view chips.

## Do's and Don'ts

### Do:
- **Do** keep red to prices, the COD stamp (#b01c14) and error states (#a0170f).
- **Do** write every quantity, total, step number and typed order value in Kalam 700, carbon blue, tabular figures, and re-write totals with the 420ms reveal when they change.
- **Do** put every form, calculation and list of steps on a bill sheet: bill paper, perforated top edge, paper-lift shadow, and set the perforation colour to the ground behind it.
- **Do** frame the page with the signboard: deep green with a 5px sun-yellow edge at header and footer.
- **Do** keep tap targets at 44px or more and primary buttons at 52px, and keep price, COD and the order button within a thumb's reach on phone (the fixed order bar).
- **Do** use the one easing, cubic-bezier(.16, 1, .3, 1), with 140–280ms for state changes; let demonstrative motion (tag swing, dose flow, tank fill) play once and stop, and switch it all off under reduced motion.
- **Do** draw icons as 24px line SVGs (1.9 stroke, round caps and joins; 2.4–2.6 inside buttons).

### Don't:
- **Don't** build a dark premium hero with the product standing in a field.
- **Don't** light the scene with radial spotlights, tube-light glows or gradient pools; the wall stays flat.
- **Don't** use hard offset shadows under cards, buttons or sheets, or sideways light; the only hard-edged band is the thickness of wood.
- **Don't** put small labels or eyebrows above section headlines.
- **Don't** use a face without Devanagari coverage, or set Hindi in a Latin fallback.
- **Don't** loop ambient animation; after the first play, motion answers only to touch and drag.
- **Don't** use carbon blue for decoration, links or buttons.
