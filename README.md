# Islamabad Metal Traders

A bilingual English and Urdu website for a copper and electrical supplies shop in Islamabad. It includes a copper story, a view-only product catalog, shop directions, and a WhatsApp enquiry form.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

## Build a release

```sh
npm run build
npm run preview
```

The build runs TypeScript checks and writes the static site to `dist/`. Publish that output with your static host. Relative asset URLs support deployment under a repository path.

## Deploy on Render

After pushing the project to GitHub, open the Render Dashboard, choose **New → Static Site**, and connect the repository.

| Field | Value |
| --- | --- |
| Name | `islamabad-metal-traders` or another available name |
| Branch | `main` or the branch you pushed |
| Root Directory | Leave blank when `package.json` is at the repository root |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |
| Environment variable | `SKIP_INSTALL_DEPS=true` so the build command handles installation |

Select **Deploy Static Site**. Open the `onrender.com` URL after the build succeeds. Future pushes to the selected branch deploy automatically while auto-deploy is enabled. [Render Static Sites documentation](https://render.com/docs/static-sites)

## Project files

- `src/main.tsx` contains the site sections, bilingual interface copy, and interactions.
- `src/catalog.ts` contains the product data and catalog filters.
- `src/style.css` contains the styling, responsive layouts, and motion rules.
- `public/favicon.png` contains the browser-tab icon.
- [Image credits and maintenance](assets/README.md) covers the images in `assets/`.
- [Build guide](IMT-website-build-guide.md), [design brief](IMT-website-design-spec.md), and [brand analysis](<Islamabad Metal Traders - Business and Brand Analysis.md>) document the project.

The original ads, design-review images, and working files are preserved locally in `reference/`. Git excludes that directory, `node_modules/`, and the generated `dist/` output.
