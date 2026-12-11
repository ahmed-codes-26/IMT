# Islamabad Metal Traders — Website Design Spec (v3)

The site establishes the identity of Islamabad Metal Traders and presents its range in a view-only catalog. The opening material study and the copper story define the experience. This brief records the original design decisions. The [build guide](IMT-website-build-guide.md) describes the current site.


## 1. Project in one paragraph

Islamabad Metal Traders is a copper-led supplier of metal, electrical and industrial materials in G-8/1, Islamabad. The site introduces the business through warm, precise material photography and a story that moves from copper forms to an installed electrical application. Visitors can browse the range by material family or by job in a view-only catalog. The site is bilingual in English and Urdu with proper RTL.

Audience includes builders, electrical contractors, fabricators, solar installers and people sourcing replacement parts. Many may be browsing on a phone from a job site. Keep the catalog quick to use and concentrate richer motion in the opening and copper story.

## 2. Locked decisions

- Copper leads the imagery, narrative, and catalog.
- The catalog is view-only. Job-based browsing and formal product categories lead to the same product information.
- The opening and copper story carry the experience. Keep browsing and navigation calm.
- Support English and Urdu with RTL from the start.
- Use light, warm surfaces and copper highlights. Reserve burgundy for actions.
- Present G-8/1, Islamabad as a quiet detail in the brand presentation. The homepage ends with a compact footer.

Defer implementation until the design and preliminary assets are reviewed.

## 3. Business facts

| Item | Value |
| --- | --- |
| Name | Islamabad Metal Traders |
| Wordmark | ISLAMABAD in red above METAL TRADERS in black |
| Local identity | G-8/1, Islamabad |
| Address reference from business card | Shop 3, Plot 77, I&T Center, near Suparco Chowk, G-8/1, Islamabad |

Confirm the master logo and any exact product sizes, grades, or brands with the owner. Omit unverified specifications. The website can present the product range without showing prices or live stock.

## 4. Proposed tech stack

| Layer | Choice |
| --- | --- |
| Build | Vite + React, TypeScript preferred |
| Routing | React Router if separate catalog views warrant routing |
| Styling | Tailwind CSS v4 with CSS-first configuration |
| Scroll storytelling | GSAP and ScrollTrigger for the opening and copper progression |
| UI animation | CSS for simple interaction states. Consider Motion only where an interface transition needs it |
| i18n | react-i18next or a lightweight context. Set dir and lang on the root element |
| Fonts | Self-hosted fonts |
| Data | Local catalog and job data |
| Hosting | To be selected after design approval |

Give each animated element one animation owner. Treat the stack as a future implementation choice.

## 5. Design tokens (light theme)

White-dominant. Page background is a very slightly warm white so copper and brass look rich instead of orange-on-blue-white. Cards are pure white. Alternate sections use warm paper tones. **No section uses a black or near-black background.**

```css
@theme {
  /* surfaces */
  --color-base: #FCFAF6;         /* page background (warm white) */
  --color-surface: #FFFFFF;      /* catalog surfaces */
  --color-paper: #F3EDE3;        /* alternate sections */
  --color-paper-deep: #E8DFCF;   /* footer, wells, selected states */
  --color-line: #DDD3C2;         /* hairline rules, borders */

  /* text */
  --color-ink: #1D1A17;          /* primary text, headlines */
  --color-ink-soft: #4A433C;     /* secondary text (safe on paper) */
  --color-steel: #6C747B;        /* tertiary text, ONLY on white/base */

  /* metals */
  --color-copper: #B56A45;       /* decorative and large elements only */
  --color-copper-deep: #9A5632;  /* copper TEXT on light backgrounds */
  --color-copper-light: #D9915F; /* highlights in gradients */
  --color-brass: #C49B4D;        /* decorative accents only */
  --color-brass-deep: #8A6A22;   /* brass / Urdu headline TEXT on light */

  /* actions */
  --color-action: #8C1423;       /* burgundy: buttons ONLY */
  --color-action-hover: #A8182B;

}
```

Color rules:

- Burgundy appears **only** on buttons and call-to-action elements. Never as decoration.
- On light backgrounds the original copper `#B56A45` and brass `#C49B4D` are too low-contrast for text. Use `copper-deep` and `brass-deep` for any text, and keep the lighter values for gradients, lines and large decorative shapes. Verify every text pair against WCAG AA.
- Use `steel` only on white or base. Use `ink` or `ink-soft` for normal text on paper surfaces. `brass-deep` on `paper` is about 4.33:1 and falls below 4.5:1 for normal text.
- Copper is a **light source**, not a flat fill. Use multi-stop metallic gradients with specular highlights, for example moving between `#8F4F30`, `#B56A45`, `#E3A878`, `#B56A45`, `#7A3F26`.
- Shadows are warm and soft (for example `0 12px 32px rgba(60, 40, 20, 0.12)`), never gray or black-blue.
- **Forbidden:** purple or blue gradients, glassmorphism, neon glows, pill-shaped everything, emoji icons, stock startup illustrations, pure-black backgrounds.

Shape and layout: sharp or very slightly rounded corners (2 to 4 px). Thin `line` rules. 12-column grid, generous spacing, strong hierarchy.

Signature detail: small **angled copper corner details / diagonal cuts** (from the shop's printed ads), used sparingly on section corners and dividers.

## 6. Typography

**Banned:** Inter, Roboto, Poppins, Montserrat, Space Grotesk, Bebas Neue, Oswald, Anton, and system-default fallbacks as a primary look.

| Role | Font | Notes |
| --- | --- | --- |
| English display | **Big Shoulders Display** | Condensed industrial gothic. Weights 700 to 900, UPPERCASE, tight tracking, large sizes only. Headlines in `ink`, with one key word allowed a copper metallic gradient. It is a display face and must not be used for small text. Optional: **Big Shoulders Stencil Display** as a rare "stamped on crate" accent. |
| English body / UI | **Archivo** | Regular and medium. A grotesque sans with a width axis. |
| Specs and quantities | **IBM Plex Mono** (or DM Mono) | For sizes like `12 mm × 3 m`, labels like `01 / ROD`, and catalog specifications. |
| Urdu (all text) | **Noto Nastaliq Urdu** | Nastaliq, right-to-left. Large glyphs by design. |
| Urdu headlines (optional) | **Gulzar** | Test against Noto Nastaliq on real strings, then choose. Headlines in `brass-deep` or `ink`. |

Type rules:

- Hero headline: Big Shoulders Display, roughly 80 to 140 px on desktop, scaled fluidly with `clamp()` on mobile.
- Urdu needs generous line height (about **2.0**) and extra vertical padding in buttons and cards so the script is never clipped.
- **Load Nastaliq fonts only when Urdu is active.** They are heavy files. Check actual sizes.
- Use `font-display: swap`, subset where possible, preload only the English display and body fonts.
- Latin measurements inside Urdu text (for example `12 mm`) stay in the mono font.
- **Never split Urdu text into individual letters for animation.** It breaks Nastaliq joining. Animate Urdu by word or whole line only.

## 7. Bilingual and RTL rules

- Toggle in the header: `EN | اردو`. Persist the choice.
- On toggle set `document.documentElement.dir` (`rtl` or `ltr`) and `lang` (`ur` or `en`).
- Use Tailwind **logical** utilities everywhere (`ms-`, `me-`, `ps-`, `pe-`, `text-start`, `border-s`, `start-0`). **Never** `ml-`, `pl-`, `left-`, `text-left` for layout.
- Mirror directional icons (arrows, chevrons). Do not mirror the logo, phone numbers or Latin spec text.
- Scroll-story direction (section 10) mirrors in RTL: the rod → strip → busbar progression runs right to left.
- Product names keep familiar shop terms in both languages (for example "Copper strip (patti)" / "کاپر پٹی").
- Start with a fully translated UI, category names and catalog browsing instructions. A full bilingual catalog is a later decision. Keep translation keys structured so items can be added gradually.

## 8. Catalog browsing

Visitors can browse by product family or start with a job and see the relevant products. Show each product with its name, recognizable image where available, familiar shop terms, typical application, and any verified specifications. Make it easy to return to the family or job view.

Where several jobs link to one product, use one catalog entry. Keep product browsing free of quantity inputs, action badges, inquiry forms, and request controls.

## 9. Catalog data model

Single `catalog.json` plus a `jobs.json`. Do not invent values.

```json
{
  "families": [
    { "id": "copper", "name": { "en": "Copper", "ur": "تانبا" }, "order": 1 },
    { "id": "earthing", "name": { "en": "Earthing & Lightning Protection", "ur": "ارتھنگ اور لائٹننگ پروٹیکشن" }, "order": 2 },
    { "id": "brass-fittings", "name": { "en": "Brass & Electrical Fittings", "ur": "پیتل اور الیکٹریکل فٹنگز" }, "order": 3 },
    { "id": "steel-hardware", "name": { "en": "Steel Wire & Hardware", "ur": "اسٹیل وائر اور ہارڈویئر" }, "order": 4 },
    { "id": "solar-mounting", "name": { "en": "Solar Mounting Accessories", "ur": "سولر ماؤنٹنگ ایکسیسریز" }, "order": 5 }
  ],
  "items": [
    {
      "id": "copper-strip",
      "family": "copper",
      "name": { "en": "Copper Strip (Patti)", "ur": "کاپر پٹی" },
      "aliases": ["patti", "copper tape"],
      "jobs": ["earthing-building", "lightning-protection", "panel-cable-work"],
      "verifiedSpecifications": [],
      "image": null
    }
  ]
}
```

Initial product list (from the shop's ads; sizes and grades unconfirmed):

- **Copper:** rods, plates, wire, strip (patti), rope, busbars
- **Earthing and lightning protection:** lightning arresters, arrester bases, earth test points, DB earth wire, earth connections, copper strip, strip saddles, strip joints, clamps
- **Brass and electrical fittings:** brass parts/fittings, brass glands, GI glands, PVC glands, lugs, bi-metallic lugs, insulators, heat shrink, shrouds, cable ties, HT tape, spiral pipe, GI flexible conduit, slotted duct, waterproof boxes, rope joints, PG joints, static discharge handles, indicator lights, tower lights
- **Steel wire and hardware:** steel wire, binding wire, nuts, bolts, clamps (C/ring, U), anchor bolts, Rawl bolts
- **Solar mounting:** mounting rails, clamps, fasteners, related mounting hardware

Give each entry a primary family and support multiple job tags. Cross-link overlapping applications such as copper strip in earthing.

**Jobs** (the main entry points on the homepage): `earthing-building`, `lightning-protection`, `mounting-solar`, `panel-cable-work`, `fixing-concrete`, `steel-binding-wire`.

---

## 10. Experience and Feel

This section is what separates the site from a plain brochure. The goal is an **engineered, tactile, light-filled workshop feeling**: precise, confident, a little theatrical around copper, and calm everywhere else.

### 10.1 Principles

1. **The material is the star.** Copper, brass and steel are photographed or rendered large, lit warmly, on a light stage. Everything else steps back.
2. **Motion explains, it does not just decorate.** The progression from rod and strip to a busbar in use shows the range of copper forms and applications. If an animation has no meaning, cut it.
3. **Precision, not bounce.** Snappy, measured easing, like machined parts sliding into place. No rubbery overshoot, no floaty drift.
4. **The shop is real.** Local details such as G-8/1 and Suparco Chowk appear as small, quiet "coordinates" in mono type throughout.
5. **Browsing feels direct.** The current family or job should be clear. Use responsive focus and selection states.

### 10.2 Atmosphere on a white canvas

- **Blueprint layer.** Faint engineering-drawing details on the light background: a very low-opacity grid (about 24 px, `ink` at 3 to 5% opacity), dimension lines and tick marks around product images (for example `Ø 12 mm`, `3 m`), small crosshair registration marks at section corners. Implement with CSS gradients or inline SVG. Never heavy images.
- **Studio lighting.** Product imagery sits on the light stage with a soft warm contact shadow and a copper-tinted glow bleeding onto the surface beneath. Hero and copper imagery use **transparent-background cutouts** (WebP/AVIF with alpha).
- **Paper grain.** An optional, tiny, static noise texture over `paper` sections at very low opacity for tactility. A single small tiled image, no animation.
- **Section rhythm.** Alternate `base` (white) and `paper` sections. Each section boundary may carry a small angled copper detail or a thin `line` with measurement ticks.
- **Local details.** Small mono labels like `G-8/1 · ISLAMABAD` style micro-details (use only confirmed facts, never invented coordinates), `01 / ROD`.

### 10.3 Moment inventory

Build these in priority order. Each has a desktop version and a required lighter fallback.

| # | Moment | Implementation | Desktop | Mobile / reduced-motion fallback |
| --- | --- | --- | --- | --- |
| 1 | **Opening scene** | GSAP timeline on load | Headline words rise from a mask, staggered. On the key word ("COPPER") a metallic sheen sweeps once across the text (animated gradient, `background-clip: text`). A hero copper rod or strip image slowly rotates/floats in; a **specular highlight follows the pointer** over it. | Static hero, one short fade-up. Sheen only once, no pointer tracking. |
| 2 | **Copper story** (the signature scroll moment) | GSAP ScrollTrigger, pinned, scrubbed | Pinned section: show a copper **rod**, cross-fade to a **strip (patti)**, then reveal a **busbar** inside an electrical panel. Use distinct subjects and captions so the progression reads as forms and applications without implying that the shop manufactures them. A copper line draws between stages (DrawSVG or stroke-dashoffset). Mono labels (`01 / ROD`, `02 / STRIP`, `03 / BUSBAR`) and captions fade in per stage. | Unpinned: three stacked stages with simple fade-up on enter. No scrub. |
| 3 | **Material ticker** | CSS animation | An optional slow horizontal strip of mono material names (ROD · PLATE · WIRE · PATTI · ROPE · BUSBAR · LUG · GLAND · CLAMP · ANCHOR BOLT), separated by small copper diamonds. Has a visible pause control. | Static, wrapped row. |
| 4 | **Job cards** | Motion hover + CSS | Card lifts with a warm shadow, a thin copper edge **sheen travels along the border** following the pointer, the mono product list slides in, an arrow nudges. | Tap state only: simple highlight. No pointer tracking. |
| 5 | **Section entrances** | GSAP ScrollTrigger (batch) | Headlines reveal by mask, angled copper details **wipe in** with `clip-path`, mono labels type in or fade. | Fade only, or none. |
| 6 | **Scroll progress** | CSS scroll-driven animation or GSAP | A thin copper line along the top, or a vertical "copper rod" on the page edge that fills as you scroll. | Hidden or static. |
| 7 | **Product card hover** | Motion + CSS | Copper product image gets a pointer-following specular highlight; dimension lines draw in around it. | None. |
| 8 | **Language switch** | Motion | Brief cross-fade with a slight directional slide, matching the new direction. | Instant swap. |

Prioritize the opening and copper story. Add other moments only where they help the page read or respond.

### 10.4 Motion language

- **Easing:** GSAP `power3.out` and `expo.out` for reveals, `power2.inOut` for transitions. Motion springs: stiffness about 300, damping about 30, **no visible overshoot**.
- **Durations:** micro-interactions 150 to 250 ms, reveals 600 to 900 ms, scroll-linked animations scrubbed (`scrub: 0.5` to `1`).
- **Stagger:** 40 to 80 ms between items.
- **Direction:** reveals move up and in, small distances (16 to 32 px). In RTL, horizontal movement mirrors.
- **Rest state matters.** After an animation, the layout must be fully static, readable and accessible. Keep the ticker static by default. If animated, provide a visible pause control and a static reduced-motion version.

### 10.5 Urdu and the experience

- Text animations for Urdu run **per word or per line only**, never per letter (see typography rules).
- Use extra mask height for Nastaliq reveals so ascenders and descenders are not clipped.
- Metallic gradient text on the key Urdu word is optional. Test legibility first. If it is hard to read, use solid `brass-deep`.

### 10.6 Imagery requirements

- Use standalone assets for the logo and products. The ad JPEGs are visual references.
- Generated product images illustrate advertised forms. The [asset guide](assets/README.md) identifies the website images and credits. Owner review masters are in the local `reference/assets/` archive.
- Prioritize copper rod, strip and busbar images at hero scale. The final copper story also needs an accurate view of a busbar in an electrical panel.
- Use a light, warm stage with contact shadows. Require static art for mobile and reduced-motion views.

### 10.7 Experience guardrails

- Rich motion lives in moments 1 and 2. Everything else is quick and light.
- Respect `prefers-reduced-motion` using `gsap.matchMedia()` and Motion's reduced-motion settings.
- **No scroll hijacking** and no smooth-scroll library on mobile. Avoid pinning on small screens.
- Animate only `transform` and `opacity` wherever possible. Avoid animating `box-shadow`, `filter` blur or large `clip-path` areas on mobile.
- Pointer-tracking effects apply to fine-pointer devices only (`@media (pointer: fine)`).
- Lazy-load GSAP and scroll-story code. The first paint must not wait for animation code.
- If a moment drops frames on a mid-range Android phone, simplify or remove it. A fast site beats a flashy one.

---

## 11. Homepage structure

1. **Compact header.** Logo, Catalog and language switch. Optional jump links can take visitors to the Copper Story or Browse by Job.
2. **Opening material study.** A recognizably copper rod or strip, subtle blueprint details, and the headline **COPPER AND ELECTRICAL SUPPLIES IN ISLAMABAD**. Use **Explore the Catalog** as the main action. Keep G-8/1, Islamabad as a small identity detail.
3. **Copper story.** Feature rod, strip and a busbar in use at a generous scale. Use an unobtrusive pinned progression on capable desktop devices and stacked artwork on mobile or reduced motion.
4. **Browse by job.** Give visitors who know the application a path to relevant items within the catalog.
5. **View-only catalog.** Show Copper first, followed by earthing and lightning protection, brass and electrical fittings, steel and hardware, and solar mounting.
6. **Compact footer.** Use the stacked logo, location identity and a catalog link if helpful.

## 12. Performance rules

- Target good Lighthouse mobile performance on a mid-range Android phone over 4G. Test on a real throttled profile, not just desktop.
- WebP/AVIF images with explicit dimensions, lazy-load below the fold, size hero images appropriately.
- Preload only the English display and body fonts. Load Nastaliq on demand.
- Code-split: GSAP and the scroll story load only where used.
- No layout shift: reserve space for images, fonts and the pinned section.

## 13. Accessibility

- Semantic landmarks, one `h1` per page, keyboard-operable catalog navigation and filters.
- Visible focus states (`copper-deep` outline on light backgrounds).
- Text contrast checked on every background (`base`, `surface`, `paper`, `paper-deep`).
- All icons have labels, decorative imagery has empty `alt`, blueprint-layer decoration is `aria-hidden`.
- Language and direction attributes updated on toggle.
- Animated content has a static equivalent. Pinned scroll story content must remain readable without animation.

## 14. Suggested future folder structure

The design review used this brief and the supplied advertising samples. The [build guide](IMT-website-build-guide.md) documents how those decisions carried into the implemented site.

## 15. Design review before implementation

1. Review the logo and solo product images against the advertisements and actual products.
2. Compose the opening, the three copper stages, and one catalog family in desktop and mobile layouts.
3. Check the same designs in English and Urdu. Confirm the static storytelling sequence and the path from job to product.
4. Confirm the product facts and imagery for publication. Begin implementation only after owner review and approval.

## 16. Do-not list (quick check)

- No black or near-black backgrounds. No pure-white-only flatness either: alternate `base` and `paper`.
- No Inter/Roboto/Poppins/Montserrat/Space Grotesk/Bebas/Oswald/Anton.
- No invented prices, sizes, grades, hours, coordinates or stock.
- No burgundy outside actions; no flat orange copper; no neon, glass or purple gradients.
- No copper or brass **text** in the light decorative values (use the `-deep` tokens).
- No `left`/`right` physical properties for layout (use logical ones).
- No GSAP and Motion on the same element.
- No per-letter animation on Urdu text.
- No loading Nastaliq fonts for English visitors.
- No animation that the page cannot do without (everything has a static fallback).
