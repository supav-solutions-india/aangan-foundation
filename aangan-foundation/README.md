# Aangan Foundation — NGO Website Demo

A responsive, interactive NGO website demo built for **SuPav Solutions** client presentations. Features an interactive 3D village hero, program detail pages, impact metrics, filterable events, volunteer and contact forms, a live-updating donation flow, gallery lightbox, news articles, FAQ, and sample transparency reports.

> **Demo Notice:** All people, programs, numbers, events, images, and reports are illustrative. The frontend does not send messages, register volunteers, or process payments.

---

## Live Preview

- **Live Demo:** https://supav-solutions-india.github.io/aangan-foundation/ *(automatically deployed via GitHub Pages on push to `main`)*

---

## Screenshots

### Home Page & Interactive Hero
![Home Page](docs/screenshots/home.png)

### Programs Overview
![Programs Page](docs/screenshots/programs.png)

### Impact & Outcomes
![Impact Page](docs/screenshots/impact.png)

### Donation Flow
![Donate Page](docs/screenshots/donate.png)

### Events & Volunteering
![Events Page](docs/screenshots/events.png)

---

## How to Use (Local Development)

### Prerequisites
- **Node.js** `>= 22.13`
- **pnpm** (`corepack enable` or `npm install -g pnpm`)

### 1. Clone & Install
```sh
git clone https://github.com/supav-solutions-india/aangan-foundation.git
cd aangan-foundation
pnpm install --frozen-lockfile
```

### 2. Run Development Server
```sh
pnpm dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

### 3. Typecheck, Build & Preview
```sh
pnpm typecheck
pnpm build
pnpm preview
```
The production bundle is output to `dist/`.

---

## What to Review in the Demo

- **Navigation & Pages:** Explore Home, About, Story/Mission, Team, four Program detail pages (`Education`, `Healthcare`, `Women Empowerment`, `Environment & Sustainability`), Impact, and Resources via the header or footer.
- **Events & Volunteering:** Filter events on `#/events` and click **“Volunteer for this event”** to open `#/volunteer` with that event pre-selected.
- **Interactive Forms:** Try the contact (`#/contact`) and volunteer (`#/volunteer`) forms with sample data. Required fields are validated and confirmations are shown in-page only.
- **Donation Flow:** On `#/donate`, switch between one-time and monthly giving, choose preset or custom amounts, and select program allocation—the summary updates immediately without requesting payment details.
- **Resources:** Open gallery photos in a keyboard-accessible dialog (`#/gallery`), read sample news articles (`#/news`), expand the FAQ (`#/faq`), and download sample reports (`#/transparency`).

---

## Documentation & Customization

- See **[docs/USAGE.md](docs/USAGE.md)** for a detailed guide on customizing content (`src/content.ts`), branding/colors (`src/index.css`), routes, and deploying to GitHub Pages, Vercel, Netlify, or Cloudflare Pages.

### Technology Stack
- **React 19** & **TypeScript 5.7**
- **Vite 8** & **Tailwind CSS v4**
- **Three.js** (`src/components/three/Village.ts` & `WorldScene.tsx`) for the 3D village scene
- **DM Sans** and **Manrope** via Google Fonts (with system fallbacks)

### Folder Structure
```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── docs/
│   ├── screenshots/               # App screenshots for documentation
│   └── USAGE.md                   # Customization & deployment guide
├── public/
│   ├── images/                    # Local WebP imagery
│   ├── _headers                   # Security headers (Netlify / Cloudflare Pages)
│   └── robots.txt
└── src/
    ├── components/
    │   ├── forms/                 # DemoForm, Donation
    │   ├── layout/                # Header, Footer, PageChrome
    │   ├── sections/              # Events, Gallery, MetricBand, ProgramCards, etc.
    │   └── three/                 # Three.js 3D Village & WorldScene
    ├── lib/                       # Config, icons, motion, primitives, theme, tilt
    ├── pages/                     # Home, RoutedPage, contentPages
    ├── App.tsx                    # Hash router shell
    ├── content.ts                 # All sample programs, impact, stories, events, FAQs
    └── index.css                  # Brand colors & typography tokens
```

---

## Security

- Production builds inject a strict Content Security Policy (`vite.config.ts`).
- `public/_headers` provides hosting security headers for Netlify and Cloudflare Pages.
- No secrets, trackers, or backend endpoints—forms send and store nothing.
- The site is marked `noindex` for demo use; remove `noindex` before a real production launch.
