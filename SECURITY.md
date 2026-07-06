# Security Policy

bestmoni deals with a sensitive topic — money transfers — so we take security
and honest disclosure seriously, even though the app itself never moves money.

---

## Security posture

bestmoni is designed to minimise risk by **not doing risky things**:

- **No custody of funds.** bestmoni never sends or holds money. It compares
  options and links users to each provider's own licensed platform.
- **No bank or card details.** Users never enter payment credentials into
  bestmoni. All sensitive payment steps happen on the provider's secure site.
- **No backend, no database.** The app is fully client-side. There is no server
  storing user data and therefore no central data store to breach.
- **Local-only data.** Session, favorites, alerts, theme and language are stored
  in the browser's `localStorage` on the user's own device.
- **Outbound links are hardened.** Provider links open with
  `rel="noopener noreferrer"` to prevent reverse-tabnabbing.
- **HTTPS enforced.** The bundled `.htaccess` redirects all HTTP traffic to
  HTTPS in production.

---

## Data privacy

| Data | Where it lives | Notes |
|---|---|---|
| Name & email (sign-in) | `localStorage` only | Never transmitted anywhere |
| Favorites, alerts | `localStorage` only | Stay on the device |
| Theme, language | `localStorage` only | Preference only |
| Exchange-rate requests | `open.er-api.com` | Only the currency codes are sent; no personal data |
| Contact form | User's email client (`mailto:`) | Sent by the user's own email app to `info@bestmoni.com` |

No analytics or third-party trackers are included by default.

---

## Known limitations

These are intentional trade-offs for the current demo/MVP stage — be aware of
them before using bestmoni for real financial decisions:

- **Transfer fees are estimates.** Values in `src/data/providers.ts` are
  illustrative, not live. Always confirm the real quote on the provider's site.
- **Free rate API.** `open.er-api.com` has rate limits and no SLA. Move to a
  paid/licensed provider before production traffic.
- **Client-side "auth" only.** Sign-in is a local convenience, not real
  authentication. Do not treat it as a security boundary.
- **`mailto:` contact.** Depends on the user having a configured email client.

---

## Reporting a vulnerability

If you discover a security issue, **please do not open a public GitHub issue.**

Instead, email **info@bestmoni.com** with:

- a description of the issue and its potential impact,
- steps to reproduce (proof-of-concept if possible),
- any suggested remediation.

We aim to acknowledge reports within a few business days and will keep you
updated as we investigate. Responsible disclosure is appreciated — please give
us reasonable time to address the issue before any public disclosure.

---

## Hardening checklist for production

Before going live with real users and real data:

- [ ] Replace estimated fees with real, live provider quotes.
- [ ] Move to a licensed/paid exchange-rate API.
- [ ] Add a Content Security Policy (CSP) and security headers.
- [ ] Add cookie/consent handling if analytics or affiliate tracking is introduced.
- [ ] Add a privacy policy and terms of service.
- [ ] If a backend is added, secure API keys server-side and never expose them in the client.
