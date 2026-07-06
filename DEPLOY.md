# Deploying bestmoni to IONOS Web Hosting Plus

bestmoni is a static site (React + Vite). You build it locally, then upload the
generated files to your IONOS webspace. The included `.htaccess` handles HTTPS
redirect, SPA routing, and asset caching automatically.

---

## 1. Build the site

```bash
cd bestmoni
npm install      # first time only
npm run build
```

This produces a `dist/` folder containing `index.html`, `assets/`,
`favicon.svg`, and `.htaccess`. **You upload the *contents* of `dist/`, not the
folder itself.**

## 2. Get your IONOS SFTP credentials

IONOS dashboard → **Hosting** → your Web Hosting Plus package →
**SFTP & SSH** (or "Access data"). Note:

- **Server / host** (e.g. `access-XXXX.webspace-data.io`)
- **Username**
- **Password** (set/reset it here if needed)
- **Port** (SFTP is usually `22`)

## 3. Upload the files

Use the IONOS **File Manager** (in the panel) or an SFTP client like
[FileZilla](https://filezilla-project.org/):

1. Connect with the credentials above.
2. Open the web root (often the home dir, or create a folder e.g. `/bestmoni`).
3. Upload **everything inside `dist/`** into that folder — including the hidden
   `.htaccess` (in FileZilla: Server → *Force showing hidden files*).

## 4. Point bestmoni.com at the files

IONOS dashboard → **Domains & SSL** → `bestmoni.com` → **Destination /
"Assign to"**:

- Set the domain's destination to the folder where you uploaded the files.
- If you uploaded to the web root, point it there; if to `/bestmoni`, point to
  that subfolder.

Because the domain and hosting are both at IONOS, there are no manual A/CNAME
records to add — assigning the destination is enough.

## 5. Enable SSL (HTTPS)

IONOS dashboard → **SSL Certificates** → assign a free SSL certificate
(Let's Encrypt) to `bestmoni.com`. Once active, the `.htaccess` auto-redirects
all HTTP traffic to HTTPS.

## 6. Verify

Visit **https://bestmoni.com**. Sign in and confirm the clock, live rates, and
provider comparison load.

---

## Updating the site later

Every time you change the app:

```bash
npm run build
```

Then re-upload the contents of `dist/` (overwrite the old files).

## Notes
- The free `open.er-api.com` rates endpoint is rate-limited and has no SLA —
  fine for launch, but move to a paid rates provider (or Xe's licensed API) in
  `src/services/exchangeRates.ts` before serious traffic.
- Transfer fees in `src/data/providers.ts` are estimates — replace with real
  quote data before promoting bestmoni as an accurate comparison service.
