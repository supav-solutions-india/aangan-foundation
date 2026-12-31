# Usage, Customization & Deployment Guide

This guide explains how to customize the **Aangan Foundation** demo for a client presentation or adapt it for a production NGO rollout.

---

## 1. Customizing Content

All illustrative data lives in [`src/content.ts`](../src/content.ts):
- **Programs:** Edit the `programs` array (title, intro, detail, actions, metric, unit, image).
- **Impact Metrics:** Update the metric band values and program outcomes.
- **Events & Stories:** Modify `events` and `articles` to reflect real or client-specific initiatives.
- **Team, FAQ & Reports:** Update the corresponding exports in `src/content.ts`.

### Updating Images
- Replace the `.webp` files in `public/images/` (`hero.webp`, `education.webp`, `healthcare.webp`, `empowerment.webp`, `environment.webp`, `world.webp`, `world-depth.webp`).
- Keep filenames the same or update references in `src/content.ts` and `src/pages/RoutedPage.tsx`.

---

## 2. Customizing Brand & Theme

- **Colors & Typography:** Edit [`src/index.css`](../src/index.css) to change the primary forest/lime palette, fonts, and CSS custom properties.
- **Brand Name:** Update `brand` in [`src/lib/primitives.tsx`](../src/lib/primitives.tsx).
- **Shared Button & Heading Styles:** See [`src/lib/theme.ts`](../src/lib/theme.ts).

---

## 3. Routing

Navigation uses hash URLs (`#/programs`, `#/donate`, `#/volunteer`, `#/events`, etc.) handled in [`src/App.tsx`](../src/App.tsx) and [`src/pages/RoutedPage.tsx`](../src/pages/RoutedPage.tsx).
Because hash routing is used alongside `base: './'` in `vite.config.ts`, the built `dist/` folder works on any static host without server-side URL rewrite rules.

---

## 4. Deployment

### GitHub Pages (Included)
The repository includes [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml):
1. Push changes to `main`.
2. In GitHub repo **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The workflow automatically runs `pnpm install --frozen-lockfile`, `pnpm build`, and deploys `dist/`.

### Other Static Hosts (Vercel, Netlify, Cloudflare Pages)
- **Build command:** `pnpm build`
- **Output directory:** `dist`
- **Node version:** `22`

---

## 5. Production Rollout Checklist

Before using this template for a live NGO:
1. Replace all fictional content, metrics, and sample reports in `src/content.ts`.
2. Approve legal policies (`#/privacy`, `#/terms`) and image usage rights.
3. Connect `DemoForm.tsx` and `Donation.tsx` to reviewed backend endpoints and a payment processor.
4. Remove the `noindex` meta tag in `index.html` and update `public/robots.txt`.
