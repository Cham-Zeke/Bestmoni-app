<div align="center">

# 💸 bestmoni

### Send money smarter.

**bestmoni** shows your live local date & time, real-time international
exchange rates, and compares money-transfer providers side by side — so you
always find the cheapest way to send money abroad.

Bilingual (English 🇬🇧 / French 🇫🇷) · Light & dark mode · Zero money custody

[Features](#-features) · [Quick start](#-quick-start) · [Documentation](#-documentation) · [Tech stack](#-tech-stack) · [Roadmap](#-roadmap)

</div>

---

## 📖 Overview

bestmoni is a client-side web app that helps people sending remittances (for
example **USD → NGN** or **EUR → XAF**) instantly see:

1. **Their local day, date and live time** the moment they sign in.
2. The **live mid-market exchange rate** for any currency corridor.
3. A **ranked comparison** of major money-transfer providers — the cheapest 5
   shown as cards, the rest in a dropdown — with one click through to each
   provider's own site to complete the transfer.

bestmoni never holds funds or bank details: it's a comparison and discovery
tool. All transfers are completed on the provider's own licensed platform.

---

## 📸 Screenshots

| Dashboard (light) | Dashboard (dark) |
|:---:|:---:|
| ![Dashboard in light mode](docs/screenshots/dashboard-light.png) | ![Dashboard in dark mode](docs/screenshots/dashboard-dark.png) |

| French interface | Help panel (FAQ) |
|:---:|:---:|
| ![Dashboard in French](docs/screenshots/dashboard-french.png) | ![How can I help panel](docs/screenshots/help-panel.png) |

---

## ✨ Features

### Core
- **🕐 Live clock** — day, date, and second-ticking local time with your detected timezone.
- **💱 Live exchange rates** — pick any corridor, swap direction, auto-refresh every 60s + manual refresh.
- **📊 Provider comparison** — Sendwave, TapTap Send, Wise, Remitly, WorldRemit, Xoom, MoneyGram, Western Union. Ranked by what the recipient actually receives (accounts for fees **and** hidden exchange margins). Cheapest 5 as cards, rest in a dropdown.
- **↗ One-click to complete** — every provider card links out to finish the transfer.

### Signature features
1. **💰 Savings Calculator** — shows exactly how much more your recipient gets by choosing the best provider over the worst.
2. **🔔 Rate Alerts** — set a target rate; it lights up when the live rate reaches it (saved on your device).
3. **⭐ Favorite Corridors** — pin the currency pairs you use most for one-tap access.

### Experience
- **🌍 Bilingual** — full English / French interface with a one-tap toggle.
- **🌗 Light & dark mode** — remembers your choice.
- **💬 "How can I help?"** — floating help panel with a bilingual FAQ.
- **✉️ Contact form** — reaches the team at `info@bestmoni.com`.
- **🙂 Daily greeting** — a warm, time-aware greeting and a short inspirational quote that changes every day.

---

## 🚀 Quick start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5180)
npm run dev

# 3. Production build
npm run build

# 4. Preview the production build
npm run preview
```

> Requires Node.js 18+.

---

## 📚 Documentation

| Document | What's inside |
|---|---|
| **[Architecture](docs/ARCHITECTURE.md)** | System design, architecture & data-flow **diagrams**, module breakdown, extension points |
| **[Contributing](CONTRIBUTING.md)** | Dev setup, conventions, and step-by-step guides for adding a currency, provider, or translation |
| **[Security](SECURITY.md)** | Security posture, data handling, known limitations, and how to report a vulnerability |
| **[Deployment](DEPLOY.md)** | Step-by-step deploy to IONOS Web Hosting Plus (build → upload → domain → SSL) |

---

## 🧱 Tech stack

- **React 18** + **TypeScript** (strict mode)
- **Vite 5** for dev server and bundling
- **Context API** for auth + i18n state (no external state library)
- **localStorage** for session, favorites, alerts, theme and language
- Live rates from the free **[open.er-api.com](https://www.exchangerate-api.com/)** endpoint (swappable for Xe's licensed API)
- Zero UI framework — hand-written CSS with design tokens for theming

---

## 🗂 Project structure

```
bestmoni/
├── docs/
│   └── ARCHITECTURE.md      # architecture + diagrams
├── public/                  # favicon, .htaccess (HTTPS/SPA/caching)
├── src/
│   ├── components/          # UI building blocks
│   ├── context/             # AuthContext, LanguageContext
│   ├── data/                # currencies + provider config
│   ├── hooks/               # useClock, useExchangeRate
│   ├── i18n/                # translations, quotes, FAQ
│   ├── pages/               # Dashboard
│   ├── services/            # exchange rates + comparison engine
│   ├── types/               # shared TypeScript types
│   ├── utils/               # formatting + storage helpers
│   ├── App.tsx
│   └── main.tsx
├── CONTRIBUTING.md
├── SECURITY.md
├── DEPLOY.md
├── LICENSE
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 📊 About the data

- **Exchange rates** are live from the free, no-key [open.er-api.com](https://www.exchangerate-api.com/) endpoint. For production-grade accuracy (e.g. **Xe's licensed API**), replace the body of `fetchRate` in `src/services/exchangeRates.ts` — the rest of the app only depends on the returned shape.
- **Transfer fees & margins** in `src/data/providers.ts` are realistic **estimates**. The named services don't publish free public pricing APIs. To go live, feed real quotes into `src/services/transferProviders.ts`; the comparison engine already consumes the same shape.

> ⚠️ Always confirm the final quote on each provider's own site before sending money.

---

## 🗺 Roadmap

- [ ] Real, live provider fee quotes (replace estimates)
- [ ] Affiliate link attribution & click tracking
- [ ] Backend to secure API keys and power rate-alert emails
- [ ] Historical rate charts & "best time to send" insight
- [ ] More currencies and payout-method filters

---

## 📄 License

Released under the [MIT License](LICENSE).

<div align="center">
Made with care · bestmoni
</div>
