# Ihoon Isaac — Tech & Web Development Portfolio

A fast, zero-dependency **HTML5, CSS3, and Vanilla ES Modules** developer portfolio showcasing Ihoon Isaac's web applications, frontend engineering, C#/.NET OOP projects, and Python CLI utilities.

> **Companion Portfolio:** Looking for executive support, CRM systems, and AI operations work? Visit the [Executive VA Portfolio](https://isaac-executive-portfolio.vercel.app) (`Executive_VA` repo).

## Stack Decision

Built with **semantic HTML5, custom CSS, and ES Modules** intentionally:
- **Zero dependencies & zero vulnerabilities** — no fragile build chain to maintain.
- **Instant deployment** — works out of the box on GitHub Pages, Vercel, or Netlify.
- **Performance first** — compressed WebP assets (`~620 KB` total), lazy loading, and accessible native APIs (`<dialog>`).

## Features

- **Interactive Case Studies** — Category filtering (`All`, `Web Apps`, `Frontend`, `C# / OOP`, `Python`), Grid/List toggle, and accessible `<dialog>` modals with problem/solution breakdowns, engineering fixes, metrics, and Previous/Next navigation.
- **Interactive CLI Inspector (`isaac@dev`)** — Quick-scan terminal widget supporting `repos`, `stack`, `edu`, `contact`, `va`, `help`, and `clear`.
- **Portfolio Switcher** — Clean bridge between Tech/Web Dev and Executive VA portfolios.
- **SEO & Accessibility** — Open Graph/Twitter metadata, `Person` JSON-LD schema, `sitemap.xml`, `robots.txt`, skip link, keyboard focus outlines, and `prefers-reduced-motion`.
- **One-Click Email Copy** — Copies `Isaacihoon@gmail.com` with accessible toast feedback.

## Featured Projects

1. **PICA Employee Portal** — React + Vite voucher & approvals app
2. **GraceBridge Giving** — Next.js 16 + Stripe multi-currency (`USD`/`NGN`) donation portal (`Donation-Site`)
3. **Abuja Chamber of Commerce** — Responsive directory & discovery site (`wdd231`)
4. **Abuja Restaurant Guide** — ES-module food discovery app (`wdd231/final-project`)
5. **C# OOP Engineering Suite** — 17 .NET 10 applications (`cse210-projects`)
6. **Python Utilities & CLI Suite** — 7 refactored Python 3 tools
7. **Dynamic Web & Temples Gallery** — DOM filtering & forms (`wdd131`)
8. **White Water Rafting Site** — Multi-page static site (`wdd130`)

## Run Locally

Because the site uses ES Modules, serve it over HTTP rather than opening `file://`:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Deploy

- **GitHub Pages:** Push to `main` → **Settings → Pages → Deploy from branch (`main` / `/ (root)`)**.
- **Vercel / Netlify:** Import the repo directly with no build command and output directory `.`.
