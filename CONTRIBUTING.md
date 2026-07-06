# Contributing to bestmoni

Thanks for your interest in improving bestmoni! This guide covers how to get set
up, the conventions we follow, and practical recipes for the most common
changes.

---

## Getting started

**Prerequisites:** Node.js 18+ and npm.

```bash
git clone https://github.com/Cham-Zeke/Bestmoni-app.git
cd Bestmoni-app
npm install
npm run dev      # http://localhost:5180
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check (`tsc`) and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

Always run `npm run build` before opening a pull request — it runs the
TypeScript compiler and will catch type errors the dev server may not surface.

---

## Project conventions

- **TypeScript, strict mode.** No `any` unless truly unavoidable; prefer precise types in `src/types`.
- **Functional components + hooks.** No class components.
- **One component per file**, named exports, PascalCase filenames for components.
- **No hard-coded user-facing strings.** Every visible string goes through `t('key')` so both languages stay in sync (see below).
- **Styling** lives in `src/index.css` using the existing CSS design tokens (`--brand`, `--bg`, `--text`, …). Reuse tokens so light/dark mode keeps working.
- **Keep the UI dumb, services smart.** Business logic (rates, comparison) belongs in `src/services`, not components.

---

## Commit & branch style

- Branch off `main`: `feature/short-description` or `fix/short-description`.
- Write clear, imperative commit messages: `Add XAF currency`, `Fix rate refresh loop`.
- Keep PRs focused and small where possible. Describe **what** changed and **why**, and note anything you couldn't test.

---

## Recipes

### ➕ Add a currency

Edit `src/data/currencies.ts` and add an entry:

```ts
{ code: 'GHS', name: 'Ghanaian Cedi', flag: '🇬🇭' },
```

The `code` must be one the rates API returns. Nothing else is required — it
appears automatically in both currency dropdowns.

### ➕ Add a transfer provider

Edit `src/data/providers.ts`:

```ts
{
  id: 'newprovider',
  name: 'New Provider',
  badge: '✨',
  url: 'https://www.newprovider.com/',
  feeType: 'flat',          // or 'percent'
  feeValue: 1.5,
  exchangeMargin: 0.015,    // 1.5% worse than mid-market
  deliveryKey: 'minutes',   // 'minutes' | 'hours' | 'minutesHours'
  tagline: 'Fast and simple.',
  taglineFr: 'Rapide et simple.',
},
```

The comparison engine picks it up automatically and ranks it with the rest.

### 🌍 Add or edit a translation

Every user-facing string has a key in **both** language blocks of
`src/i18n/translations.ts`:

```ts
en: { 'myfeature.title': 'My feature' },
fr: { 'myfeature.title': 'Ma fonctionnalité' },
```

Use it in a component:

```tsx
const { t } = useLang();
return <h2>{t('myfeature.title')}</h2>;
```

Placeholders interpolate with params: `t('savings.sub', { pct: '12.3', amount: '$500' })`.

> ⚠️ Always add the key to **both** `en` and `fr`. Missing keys fall back to
> English, then to the raw key.

### 🔌 Swap the exchange-rate provider

Replace the body of `fetchRate()` in `src/services/exchangeRates.ts` with your
API call, keeping the returned `ExchangeRateResult` shape. Nothing else needs
to change.

---

## Reporting bugs & requesting features

Open an issue describing the problem or idea, steps to reproduce (for bugs), and
your environment. For anything security-related, please follow
[SECURITY.md](SECURITY.md) instead of opening a public issue.

---

## Code of conduct

Be respectful and constructive. We want bestmoni to be a welcoming project for
contributors of all backgrounds and experience levels.
