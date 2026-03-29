# Abun.com — Landing Page

A stunning, production-grade React landing page for **abun.com** — AI Content Writer & SEO Toolkit.

## 🎨 Design Highlights

- **Dark sleek aesthetic** — deep navy background with green/cyan/purple accent system
- **Syne + DM Sans** — distinctive display/body font pairing
- **Micro-animations** — floating cards, shimmer effects, scroll-triggered reveals
- **Marquee testimonials** — infinite scroll, dual rows, pause on hover
- **Interactive pricing toggle** — monthly/annual billing switch
- **Content sample tabs** — Preview / SEO Score / Outline viewer
- **Responsive** — fully mobile-optimized

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 🚀 Deployment to Vercel

### Method 1: Automatic (Recommended)
1. Push code to GitHub: `git push origin main`
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"
6. Vercel automatically detects Vite and deploys

### Method 2: Vercel CLI
```bash
npm install -g vercel
vercel
```

### ✅ CSS Fixes Applied
- ✅ Google Fonts imports added to `src/index.css`
- ✅ Font preconnect links in `index.html`
- ✅ Vite auto CSS code splitting enabled
- ✅ `vercel.json` configured for SPA routing
- ✅ All component CSS files properly imported

### 🔧 Troubleshooting CSS Not Visible on Vercel

**Problem**: CSS styles don't appear after deployment

**Solutions Applied**:
1. **Font Imports** - Added `@import url()` for Google Fonts to index.css
2. **HTML Preconnect** - Font preconnect links optimize font loading
3. **Build Config** - Vite configured for proper CSS bundling
4. **SPA Routing** - vercel.json rewrites all routes to index.html


## 📁 Project Structure

```
abun-landing/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css          ← Global design system & CSS variables
    └── components/
        ├── Navbar.*       ← Sticky nav with blur-on-scroll
        ├── Hero.*         ← Animated dashboard mockup + stats
        ├── Features.*     ← 6-feature grid with scroll animations
        ├── HowItWorks.*   ← 4-step process
        ├── ContentSample.*← Tabbed article preview + SEO panel
        ├── Integrations.* ← Hub-spoke platform visual
        ├── Pricing.*      ← 4-tier cards with billing toggle
        ├── Testimonials.* ← Dual infinite marquee + rating bar
        ├── CTA.*          ← Final conversion section
        └── Footer.*       ← Links, newsletter, socials
```

## 🎨 Design System

CSS variables defined in `src/index.css`:
- `--c-bg` / `--c-surface` — Dark backgrounds
- `--c-accent` — Primary green (#4ade80)
- `--c-accent2` — Cyan (#22d3ee)
- `--c-accent3` — Purple (#a78bfa)
- `--font-display` — Syne (headings)
- `--font-body` — DM Sans (body text)

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 900px
- Mobile: 600px

Built with Vite + React 18.
