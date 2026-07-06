# Architecture

This document describes how **bestmoni** is put together: the high-level design,
how data flows through the app, the module breakdown, and where to extend it.

---

## 1. High-level overview

bestmoni is a **client-side single-page application**. There is no backend and
no database — all state lives in the browser (React state + `localStorage`), and
the only external dependency is a public exchange-rate API. This keeps the app
cheap to host (static files), fast, and — importantly for a money app — free of
any custody of user funds or bank details.

```mermaid
graph TD
    subgraph Browser["🌐 User's Browser"]
        UI["React UI (components)"]
        CTX["Contexts<br/>Auth · Language"]
        HOOKS["Hooks<br/>useClock · useExchangeRate"]
        SVC["Services<br/>exchangeRates · transferProviders"]
        DATA["Static data<br/>currencies · providers · i18n"]
        LS[("localStorage<br/>session · favorites<br/>alerts · theme · lang")]
    end

    API["☁️ open.er-api.com<br/>(live mid-market rates)"]
    PROVIDERS["🏦 Provider websites<br/>Sendwave · Wise · MoneyGram · …"]

    UI --> CTX
    UI --> HOOKS
    HOOKS --> SVC
    UI --> SVC
    SVC --> DATA
    SVC -->|"fetch rates"| API
    CTX <--> LS
    UI <--> LS
    UI -->|"click provider (new tab)"| PROVIDERS

    style Browser fill:#eef6ff,stroke:#0ea5e9
    style API fill:#e8fbef,stroke:#16a34a
    style PROVIDERS fill:#fff7e6,stroke:#f59e0b
```

**Key principle:** money never touches bestmoni. The app compares options and
then hands the user off to the provider's own licensed, secure site to complete
the transfer.

---

## 2. Data flow — a typical session

```mermaid
sequenceDiagram
    actor U as User
    participant App as App / Dashboard
    participant H as useExchangeRate
    participant RS as exchangeRates service
    participant API as open.er-api.com
    participant CE as comparison engine
    participant P as Provider site

    U->>App: Sign in (name + email)
    App->>App: Store session in localStorage
    App-->>U: Show clock, greeting + daily quote

    U->>App: Select corridor (e.g. USD → NGN)
    App->>H: base, target
    H->>RS: fetchRate(base, target)
    RS->>API: GET /v6/latest/USD
    API-->>RS: rates table (cached 60s)
    RS-->>H: { rate, updatedAt, source }
    H-->>App: live mid-market rate

    App->>CE: compareProviders(amount, rate)
    CE-->>App: ranked quotes (best → worst)
    App-->>U: Cheapest 5 cards + dropdown, savings, alerts

    U->>P: Click a provider card
    P-->>U: Opens provider site in new tab
```

---

## 3. Module breakdown

| Layer | Location | Responsibility |
|---|---|---|
| **Entry** | `src/main.tsx` | Mounts React, wraps app in `LanguageProvider` + `AuthProvider` |
| **Shell** | `src/App.tsx` | Theme, auth gate (sign-in vs dashboard), footer, help + contact |
| **Pages** | `src/pages/Dashboard.tsx` | Composes the signed-in experience and owns corridor/amount/favorites state |
| **Components** | `src/components/*` | Presentational + interactive units (Clock, RateDisplay, ProviderCard, etc.) |
| **Contexts** | `src/context/*` | `AuthContext` (session), `LanguageContext` (i18n + `t()`) |
| **Hooks** | `src/hooks/*` | `useClock` (1s tick), `useExchangeRate` (fetch + auto-refresh) |
| **Services** | `src/services/*` | `exchangeRates` (API + cache), `transferProviders` (comparison engine) |
| **Data** | `src/data/*` | `currencies`, `providers` (fee/margin config) |
| **i18n** | `src/i18n/*` | `translations`, `quotes` (daily), `faq` |
| **Utils** | `src/utils/*` | `format` (money/number/date), `storage` (typed localStorage) |
| **Types** | `src/types/index.ts` | Shared TypeScript interfaces |

---

## 4. State management

No external state library — the app uses React's built-in tools:

- **`AuthContext`** — the signed-in user and sign-in timestamp, persisted to `localStorage`.
- **`LanguageContext`** — current language and the `t(key, params)` translation function.
- **Local component state** — corridor, amount, favorites, alerts, theme. Anything worth remembering is mirrored to `localStorage` via the `utils/storage` helpers.

```mermaid
graph LR
    subgraph Providers
        LP["LanguageProvider"] --> AP["AuthProvider"] --> APP["App"]
    end
    APP --> DASH["Dashboard<br/>(corridor, amount, favorites)"]
    DASH --> COMP["Feature components"]
    APP -. persists .-> LS[("localStorage")]
    DASH -. persists .-> LS
```

---

## 5. The comparison engine

`src/services/transferProviders.ts` is the heart of the value proposition.

For each provider it computes, given a send amount and the live mid-market rate:

- **fee** — flat (in send currency) or a percentage
- **effective rate** — `midMarketRate × (1 − exchangeMargin)`
- **amount received** — `(sendAmount − fee) × effectiveRate`
- **total cost** — value lost vs an ideal fee-free mid-market transfer

Providers are then **ranked by amount received** (highest first), which naturally
captures both visible fees and hidden FX margins in a single, fair number.

---

## 6. Internationalisation (i18n)

- A flat key/value dictionary per language in `src/i18n/translations.ts`.
- `t('key', { param })` interpolates `{param}` placeholders at render time.
- Language choice persists in `localStorage` and updates `<html lang>`.
- Provider taglines, delivery-speed labels, the daily quote, and the FAQ are all bilingual.

---

## 7. Extension points

The app is deliberately structured so the two "demo-grade" data sources can be
swapped for production sources **without touching the UI**:

| To do this | Change only this |
|---|---|
| Use Xe / a paid rates API | `fetchRate()` in `src/services/exchangeRates.ts` |
| Use real provider fee quotes | `src/data/providers.ts` + `src/services/transferProviders.ts` |
| Add a currency | `src/data/currencies.ts` |
| Add a provider | `src/data/providers.ts` |
| Add / edit a language string | `src/i18n/translations.ts` |

See [CONTRIBUTING.md](../CONTRIBUTING.md) for step-by-step guides.

---

## 8. Deployment topology

```mermaid
graph LR
    DEV["Local build<br/>npm run build"] --> DIST["dist/ (static assets)"]
    DIST --> HOST["IONOS Web Hosting Plus<br/>(Apache + .htaccess)"]
    DNS["IONOS DNS<br/>bestmoni.com"] --> HOST
    HOST -->|HTTPS| USER["🌍 Users"]
    USER -->|live rates| API["open.er-api.com"]
```

The bundled `public/.htaccess` enforces HTTPS, provides SPA fallback routing,
and sets long-cache headers for hashed assets. Full steps in [DEPLOY.md](../DEPLOY.md).
