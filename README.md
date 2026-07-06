# bestmoni 💸

**Send money smarter.** bestmoni shows your live local date & time, real-time
international exchange rates, and compares money-transfer providers side by side
so you always find the cheapest way to send cash abroad.

Built with React + TypeScript + Vite.

---

## ✨ Features

### Core
- **Live clock** — day, date, and a second-ticking local time shown the moment you sign in, plus your detected timezone.
- **Live exchange rates** — pick any corridor (e.g. `USD → NGN`) and see the real mid-market rate, auto-refreshed every 60s with a manual refresh button.
- **Provider comparison** — compares MoneyGram, TapTap Send, Sendwave, WorldRemit, Wise, Remitly, Xoom and Western Union. The **cheapest 5** are shown as cards; the rest live in a dropdown.
- **One-click to complete** — click any provider card to open their site in a new tab and finish the transfer.

### 3 bonus "brilliant" features
1. **💰 Savings Calculator** — shows exactly how much more your recipient gets by picking the best provider over the worst, for your amount.
2. **🔔 Rate Alerts** — set a target rate for a corridor; the alert lights up when the live rate reaches it. Saved on your device.
3. **⭐ Favorite Corridors** — pin the currency pairs you use most and jump back with one tap.

Plus **light / dark mode** that remembers your choice.

---

## 🚀 Getting started

```bash
cd bestmoni
npm install
npm run dev
```

Then open the URL Vite prints (default http://localhost:5180).

### Build for production
```bash
npm run build
npm run preview
```

---

## 📊 About the data

- **Exchange rates** are live from the free, no-key [open.er-api.com](https://www.exchangerate-api.com/docs/free) endpoint. To use **Xe's licensed API** (or any paid provider) for production-grade accuracy, replace the body of `fetchRate` in `src/services/exchangeRates.ts` — nothing else needs to change, the app only depends on the returned shape.
- **Transfer fees & margins** are realistic **estimates** defined in `src/data/providers.ts`. The named services don't publish free public pricing APIs. To go live, feed real quotes into `src/services/transferProviders.ts`; the comparison engine already consumes the same shape.

> Always confirm the final quote on each provider's own site before sending money.

---

## 🗂 Project structure

```
bestmoni/
├── public/                 # static assets (favicon)
├── src/
│   ├── components/         # UI building blocks
│   ├── context/            # AuthContext (client-side session)
│   ├── data/               # currencies + provider config
│   ├── hooks/              # useClock, useExchangeRate
│   ├── pages/              # Dashboard
│   ├── services/           # exchange rates + comparison engine
│   ├── types/              # shared TypeScript types
│   ├── utils/              # formatting + localStorage helpers
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 📦 Push to GitHub

```bash
cd bestmoni
git init
git add .
git commit -m "Initial commit: bestmoni"
git branch -M main
git remote add origin https://github.com/<you>/bestmoni.git
git push -u origin main
```

## License
MIT
