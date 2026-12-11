# Islamabad Metal Traders website

## Design and implementation guide

Islamabad Metal Traders is a bilingual, single-page website for a copper-led supplier in G-8/1, Islamabad. The home page introduces the business through a close-up of copper stock, follows copper from rod and strip to its use as a busbar, and closes the story with three installation photos. Visitors can then read about the shop, explore the catalog, find the shop’s location, and prepare a WhatsApp enquiry.

The catalog is view-only. Its 46 product entries describe the forms and uses advertised by the shop. The site is implemented in the local workspace as a React application and can be built into static files. This guide describes the implementation in the workspace, including decisions that evolved after the original design brief.

[Local setup](README.md#run-locally) · [Business and brand analysis](<Islamabad Metal Traders - Business and Brand Analysis.md>) · [Design spec](IMT-website-design-spec.md) · [Image credits and maintenance](assets/README.md)

## 1. How the site came together

| Stage | Decision and result |
| --- | --- |
| **Research the business** | Reviewed 27 image samples covering the general campaign, copper series, earthing, electrical fittings, steel and fasteners, solar mounting, and the business card. The ads established copper as the lead product and showed that customers recognize both material names and the jobs they are used for. |
| **Set the scope** | The initial draft proposed a Quote List. Owner feedback shifted the site to business identity and a view-only catalog. The copper story became the central experience and product browsing became the main action. |
| **Prepare imagery** | The logo was recreated from the card and copper and category cutouts were made first. Additional ad-referenced cutouts filled out all 46 products. Two editorial images were added for the opening copper stock and the busbar panel scene. |
| **Build the page** | Implemented a light, responsive React site with English and Urdu, a scroll-driven desktop copper story, a mobile story with stacked artwork, and a catalog with two ways to browse. |
| **Refine browsing and motion** | Added product previews, then directional image slides, keyboard controls, and swipes. Laptop filters became a sticky, expanded list and the phone version became a themed dropdown. The catalog returned to full-page scrolling after testing a shorter internal scroll area. |
| **Add the physical shop** | Added the shop profile, the exact Google Maps listing, a directions action, a compact visit-information block, and a short WhatsApp enquiry form. |

The design borrows the business card’s red and black wordmark and the advertisements’ emphasis on surfaces and material forms. The website uses a warmer, lighter setting so the copper photography and the product shapes carry the visual weight.

## 2. Page structure and navigation

| Section | Anchor | What visitors see and do |
| --- | --- | --- |
| **Header** | Page top | The logo links home. The main links are **Copper**, **Catalog**, **Find us**, and **Contact**. English and Urdu are available in the header on laptops and inside the **Menu** drawer on phones. |
| **Hero** | `#top` | The location line reads G-8/1 Islamabad. The main heading is **Copper & electrical supplies**, with copper emphasized in color. A short supporting line names the product families. **Explore the catalog** jumps to the catalog. The opening photo shows rods and flat copper stock. |
| **Copper story** | `#copper-story` | **From raw copper to the job** connects a rod, a flat strip or patti, and copper busbars inside a distribution panel. **Copper in practice** follows with credited photos of a motor control panel, rooftop lightning protection, and a water supply line. The photos sit in one row on desktop and stack on mobile. |
| **About the shop** | `#about-shop` | One short paragraph introduces the business and its copper specialty. A responsive photo area points to a dated storefront reference while awaiting a current photo. This section sits between the Copper story and the catalog. |
| **Product catalog** | `#catalog` | Visitors browse by material or job. Each product tile opens a larger illustration and a short description in a preview. |
| **Where to find us** | `#location` | The street address, **Get Directions**, tap-to-call phone number, two email links, and **Before you visit** sit beside a Google Maps embed. On phones the details come first and the map follows. |
| **Contact** | `#contact` | Visitors enter what they need and can add their name. **Send on WhatsApp** opens a prefilled chat. **Copy message** copies the same text. The boxed form sits beside the address on desktop and stacks on mobile. |
| **Footer** | End of page | The logo links back to the top. The location line repeats G-8/1, Islamabad on the deeper paper background. |

The page uses native fragment links instead of a routing layer. On first load, React scrolls to a valid fragment after the content mounts, so sharing a section URL works with the client-rendered page. Scroll padding is based on the header height, with a one-pixel offset to keep section starts flush against the header. Motion-enabled visitors get smooth scrolling for in-page navigation. The skip link targets the main content.

## 3. Visual system

### Color palette

| CSS token | Value | Role |
| --- | --- | --- |
| `--color-base` | `#FCFAF6` | Warm white page, header, and dialog backgrounds |
| `--color-surface` | `#FFFFFF` | Inputs, filter controls, the page scrollbar track, and other light surfaces |
| `--color-paper` | `#F3EDE3` | Copper story, catalog image wells, preview stage, photo placeholder, and location band |
| `--color-paper-deep` | `#E8DFCF` | Footer |
| `--color-line` | `#DDD3C2` | Grid dividers, rules, and fine borders |
| `--color-ink` | `#1D1A17` | Headings and primary text |
| `--color-ink-soft` | `#4A433C` | Descriptions, captions, and supporting details |
| `--color-copper` | `#B56A45` | Fine rules, visual connections in the story, and understated accents |
| `--color-copper-deep` | `#8F4B2B` | Headline accent, current filters, focus indicators, arrows, and scroll thumb |
| `--color-action` | `#8C1423` | Primary action background, with `#A8182B` on hover |

The logo brings its own red, black, and metallic gold. The interface keeps burgundy centered on the main actions. Warm white, paper, copper rules, and square or nearly square corners tie the sections together. The product grid uses fine shared dividers and no gutters between tiles. The hero photo ends in a straight-edged rectangle. The copper story uses a plain paper background and a fine connecting line in its stacked layout.

### Typography

| Family | Where it appears |
| --- | --- |
| **Big Shoulders Display** | English display headings at weight 800. Most major headings are uppercase, closely spaced vertically, with fluid `clamp()` sizing. The English hero scales from a 4rem minimum to an 8rem cap on the default desktop rule. The mobile rule uses a separate scale. |
| **Archivo** | English body, controls, catalog descriptions, and product names. The initial page imports the Latin 400 and 600 weights. The body fallback is Arial, then generic sans serif. |
| **IBM Plex Mono** | The hero’s location line, desktop copper stage labels, and the footer coordinates line. The site imports Latin weight 500. |
| **Noto Nastaliq Urdu** | Urdu text, loaded on demand from Fontsource when Urdu is selected. Urdu headings use separate sizes and generous line spacing. Segments such as the email address and phone number can stay left-to-right with `bdi`. |

The typography gives the headlines their industrial character while keeping names such as **Copper strip (patti)** and **Bi-metallic lugs** readable in the catalog. Public copy stays brief. Location and product text use plain language instead of dense sales copy.

### Layout and responsive rules

- The shared content wrapper caps its width at `80rem`. Its outer gutters are about `1.75rem` per side on desktop and `1rem` per side on mobile, subject to the wrapper’s cap.
- At `800px` and above, the header shows direct navigation, the catalog has a sticky filter sidebar, and the hero, About, location, and contact sections use side-by-side layouts. The desktop copper story uses a sticky image stage when motion is enabled.
- At `799px` and below, navigation moves into the drawer, the hero and information sections stack, and the catalog uses a compact dropdown below its mode buttons. The mobile copper story uses three full-width, sequential illustrations.
- The catalog has three columns by default and two columns at `530px` and below. All results occupy their natural height in the main page scroll. The laptop filter panel stays alongside a long result list without a separate product scroller.
- The page scrollbar is styled as a thin, straight copper thumb on a white track. The WebKit rule uses a six-pixel width and hides the arrow buttons. Other browsers can use the standard thin scrollbar properties. Forced colors receive system colors where supported.

## 4. Motion and interaction

Motion explains progression, helps users understand changes, or softens the appearance and dismissal of an overlay. The current implementation uses CSS, media queries, and browser scroll and pointer events.

| Interaction | Current behavior |
| --- | --- |
| **Hero copy** | Location, headline, supporting copy, and catalog link rise and fade in with short delays. The base animation lasts 680ms. The heading, description, and link are staggered by 90ms, 160ms, and 230ms. |
| **Hero image** | The image loads at high fetch priority. Its load event starts an 880ms straight-edged reveal and a 1.12s settle. The image starts slightly enlarged and horizontally offset, then comes to rest at its normal scale. Both the reveal direction and the initial horizontal offset are mirrored for Urdu. |
| **Desktop copper story** | One pinned-looking stage uses CSS sticky positioning and three layered images. A passive scroll listener schedules work with `requestAnimationFrame`. As text stages pass a point around 55% down the viewport, a continuous progress value blends adjacent images by changing opacity and adding up to nine pixels of vertical drift. The rod and strip use `object-fit: contain` to stay fully visible on laptops. The panel image fills its frame. The selected stage label has an active copper rule and can be clicked to jump to its step. |
| **Mobile and reduced-motion copper story** | The same copy and images appear in a normal reading sequence. A thin copper rule connects the stages. Each illustration stays with its description, and the page scrolls normally. |
| **Navigation underline** | A one-pixel copper line grows from zero to the text width over 320ms on hover or visible keyboard focus. It grows from the reading-direction start edge. |
| **Header while scrolling** | A brief scroll keeps the header visible. After about 240ms of sustained scrolling, the header fades and lifts slightly over 480ms. Once scrolling settles for about 160ms, it returns over 350ms. Focused navigation stays reachable. A navigation click briefly holds the header visible while the section comes into view. |
| **Mobile navigation drawer** | A native modal dialog opens from the inline-end side in about 240ms and closes in about 420ms. The backdrop fades with it. It opens from the right in English and the left in Urdu. The Close button, Escape, and backdrop dismissal use the same closing path. Opening a section link waits for the drawer to close before scrolling. |
| **Catalog filters** | Switching mode fades the available list in. On phones, the dropdown opens and closes through a short height and opacity transition, with a rotating copper chevron. Selection, outside interaction, or Escape closes it. The product grid fades and rises slightly over 230ms when the results change. |
| **Product preview opening and closing** | The dialog appears with a 300ms fade, rise, and slight scale. The backdrop has a separate fade. Close, outside tap, and Escape fade and settle the preview out over 260ms, then restore focus to the tile that opened it. Dismissal starts from the current transform and opacity, so a quick close can interrupt the opening motion. |
| **Product image navigation** | The horizontal image track moves over 320ms in the direction of the action. The description sits above the stage in a fixed region. Overlapping title and description cells reserve room for the longest text in the current result set so the picture and controls stay in place when the active item changes. |
| **Location and contact entrances** | The address details, map frame, and contact form use a short fade and lift on entry when the browser supports CSS view timelines. The content is visible in browsers without that feature. |

`prefers-reduced-motion` disables decorative hero, grid, slide, and reveal motion, switches the copper story to its static reading sequence, and gives the dialogs an immediate close path. Very short exit animations cover a preference change during a close that was already in progress.

## 5. Catalog content and behavior

### Product families

There are **46 unique catalog entries**. Copper strip is one entry that also appears in the earthing material view and relevant job views.

| Family | Count | Products |
| --- | ---: | --- |
| **Copper** | 6 | Rods, plates, wire, strip or patti, rope, and busbars |
| **Earthing and lightning protection** | 8 | Lightning arresters, arrester bases, earth test points, DB earth wire, earth connections, strip saddles, strip joints, and earthing clamps |
| **Brass and electrical fittings** | 20 | Brass cable glands, bi-metallic lugs, brass fittings, GI glands, PVC glands, cable lugs, insulators, heat shrink, shrouds, cable ties, HT tape, spiral pipe, GI flexible conduit, slotted duct, waterproof boxes, rope joints, PG joints, static discharge handles, indicator lights, and tower lights |
| **Steel wire and hardware** | 8 | Steel wire, anchor bolts, binding wire, nuts and bolts, C-clamps and ring clamps, U-clamps, Rawl bolts, and metal fixings |
| **Solar mounting** | 4 | Mounting rails, mounting clamps, mounting fasteners, and other mounting hardware |

**By job** offers six views, including **Earthing a building**, **Lightning protection**, **Mounting solar panels**, **Panel & cable work**, **Fixing to concrete**, and **Steel & binding wire**. Each job references entries from the same product list. Product order follows the catalog order, and each selected job shows the matching entries in that order.

### Filters and previews

- **By material** and **By job** are always visible at the top of the filter panel. The default material is Copper and the default job is Earthing a building. Each mode remembers its last selection during the session in React state. Laptop options are expanded into a list. Phone options are presented in a themed dropdown that displays the current selection.
- Changing a filter updates the result title and grid. If the result region is already above the header, the page returns to the start of the new results.
- Each tile is a button with an illustration and product name. Clicking or keyboard-activating the tile opens a native dialog. Every product has a localized name and a short description.
- **Previous** and **Next** browse within the current filter and stop at its ends. The position reads, for example, **2 of 8**. Arrow keys and horizontal swipes over the image can also change the product. Urdu reverses the physical direction of the track and keyboard navigation.
- The swipe handler checks for at least 45px of horizontal travel and compares it with the vertical movement, so a diagonal or vertical gesture is less likely to change products. The preview image area allows vertical touch movement and pinch zoom.
- Title, description, position, and buttons remain outside the moving image track. The image area can shrink on shorter screens to make room for the text and controls. The catalog says the images are illustrative. Product records describe general uses, with no pricing, availability, or ordering workflow attached.

## 6. Images and business information

### Asset pipeline

- The 27 supplied ads and business-card photos are preserved locally in `reference/Samples/`. The [business and brand analysis](<Islamabad Metal Traders - Business and Brand Analysis.md>) records the research. Original image files, prompts, and review sheets are in the local `reference/assets/` archive.
- ImageGen made the logo draft, product cutouts, and the two copper editorial scenes using the ads as references. The logo recreates the existing mark. Product and panel scenes illustrate advertised forms or applications.
- [Web assets](assets/web/) contains the optimized logo, 46 product images, three sizes of the opening copper photo, and the busbar panel scene. Product image filenames match entries’ IDs in `src/catalog.ts`.
- [Copper in practice photos](assets/copper-practice/) contains the three real application photos. The source, author, license, and any file changes are documented in the [asset guide](assets/README.md#copper-in-practice-photographs).
- The header logo and hero load early. The hero uses `fetchPriority="high"`, and `srcset` lets the browser choose among widths of 720, 1,080, and 1,536 pixels. Story, practice, and catalog images load lazily. The product preview eagerly loads the current and adjacent slides. The map and optional storefront photo load lazily.
- The storefront area loads a real local image if an `assets/storefront.webp`, `.jpg`, `.jpeg`, `.png`, or `.avif` file is present at build time. Use one file with that base name. The frame is 2:1 on desktop and 3:2 on phones, with the image set to cover. A landscape photo with the sign and entrance away from the edges suits both crops.

### About, map, and visit details

- **About the shop** introduces the supplier in one sentence. Its photo slot currently links to a 2021 storefront photo on the shop’s Google Maps listing. That visitor photo is an external reference. The local photo slot awaits a current storefront image.
- **Where to find us** uses the printed address **Shop 3, Plot 77, I&T Center, near Suparco Chowk, G-8/1, Islamabad**. The interactive iframe embeds the matching business listing, and **Get Directions** points to the same coordinates, `33.6882261, 73.0493968`. The Google Maps embed and directions constants sit together in `src/main.tsx`. [Google Maps listing](https://www.google.com/maps?cid=17846017324628910733)
- **Before you visit** names **Suparco Chowk** as the landmark. **Opening hours** and **Pickup details** display **To be confirmed**.
- The location and contact sections both show **0321-9508974** as a tap-to-call link with an international dial string. The location block also lists both shop email addresses as links that open the visitor’s email app. The mobile location block puts the address and full-width directions action before the map.

### WhatsApp contact

The required enquiry accepts up to 1,000 characters. Whitespace-only submissions trigger an inline message and return focus to the textarea. The message builder adds the greeting and signature in the current language, preserves line breaks in the enquiry, and includes the optional name when supplied. The send action opens a WhatsApp chat with the URL-encoded message, and the visitor sends it from WhatsApp. The form retains the visitor’s text after opening the chat. **Copy message** uses the same builder and announces success. If browser clipboard access is unavailable, the form presents and selects the complete formatted message for manual copying.

## 7. Languages and accessibility

- English is the default. The language switch sets the page’s `lang`, `dir`, and document title. The chosen language is saved under `imt-language` in local storage, with a fallback when storage is unavailable.
- Localized values are stored as English and Urdu pairs. Navigation, headings, form messages, product families, job names, product descriptions, and relevant photo descriptions have translations. The language toggle and layout use native direction where possible and logical CSS for borders, padding, and insets.
- The header, navigation, main content, and footer use semantic elements. Sections are named by their headings, product grids use lists, filters expose their selected state, and the location uses definition lists.
- Native dialogs provide modal focus management. The product preview has an accessible title and description and announces the product name and position as visitors browse. The mobile picker uses an expanded state and marks its hidden options inert. Active copper steps use `aria-current="step"`.
- Keyboard users have a skip link, visible copper focus outlines, Escape dismissal, and arrow-key browsing in product previews. The hero, copper story, storefront slot, and map each have descriptive text or accessible labels where applicable.

## 8. Project files and local workflow

| File or folder | Responsibility |
| --- | --- |
| [index.html](index.html) | Page shell, initial title and description, mobile viewport, theme color, and React entry point |
| [src/main.tsx](src/main.tsx) | Sections, English and Urdu page copy, layout markup, filter and preview state, scroll effects, map and directions, and WhatsApp message handling |
| [src/catalog.ts](src/catalog.ts) | Families, jobs, product IDs and descriptions, the localization helper, and WebP lookup |
| [src/style.css](src/style.css) | Tailwind import, CSS theme tokens, typography, layouts, breakpoints, motion, and reduced-motion rules |
| [vite.config.ts](vite.config.ts) | React and Tailwind Vite plugins, relative build URLs, and a watcher exclusion for local reference files |
| [tsconfig.json](tsconfig.json) | Strict TypeScript checking for the source, using an ES2022 target and bundler module resolution |
| [package.json](package.json) and [package-lock.json](package-lock.json) | Project scripts and locked dependencies |
| [assets](assets/) | Optimized website imagery and licenses |
| `reference/` | Local archive of source ads, image masters, and review sheets, excluded from Git |
| `dist/` | Generated static website after a production build |

The project uses React 19 with TypeScript, Vite 7 for development and static builds, and Tailwind CSS 4 with a CSS-first theme. Styling is largely written as component CSS in one file. Fonts are self-hosted through Fontsource. The current build uses native browser capabilities for scrolling, transitions, dialogs, and the clipboard. The Google Maps iframe is the external service used directly by the page.

Run these commands from the project folder to install the locked dependencies and start the local development server.

```powershell
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

Use these commands to build and inspect the production output.

```powershell
npm run build
npm run preview -- --host 127.0.0.1 --port 5173
```

Use one server at a time on port 5173. The build first runs `tsc --noEmit`, then bundles the application and referenced assets into `dist/`. The build uses relative asset URLs so the static site works under a repository path. This workspace has used Node 24.21.0 and npm 11.19.0.

### Editing guide

| Change | Where to make it |
| --- | --- |
| Edit a product’s name or description | Update both language strings in `src/catalog.ts`. Keep the product ID stable so its image and job associations continue working. |
| Add a product image | Add a WebP in `assets/web/` that matches the product ID. Keep its master in `reference/assets/`, and record any public credits in the asset guide. |
| Edit a job view | Update the job’s product ID list in `src/catalog.ts`. |
| Replace the storefront placeholder | Add a single `assets/storefront.webp` or one of the other supported extensions and rebuild. |
| Change the map or directions | Update `shopMapEmbed` and `shopDirections` together only if the shop’s destination changes. |
| Update shop contacts or visit details | Update the contact constants in `src/main.tsx`. Replace the opening-hours and pickup placeholders in `Location` in both languages once confirmed. |
| Adjust motion or theme | Edit `src/style.css`. The copper story’s scroll interpolation, the header’s scroll state, and preview gestures are in `src/main.tsx`. |

## 9. Current review state

The local site has been built successfully and reviewed in the browser through its iterations. Checks covered desktop and mobile filters, the copper reveal and story progression, product preview controls and swipe direction, Urdu layout, the exact map pin, the mobile location layout, and the Before you visit block. Before launch, add a current storefront photo, confirm opening hours and pickup details, and have a fluent Urdu speaker review the new contact copy.
