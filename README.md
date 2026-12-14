# Hype Crashed

Run from this folder with Node.js 22 or newer and npm.

```powershell
npm ci
npm run dev
```

Open http://localhost:3000/ or http://localhost:3000/privacy.

For a local production preview, run `npm run build` then `npm start -- -H 127.0.0.1 -p 3210`. With that server running, use `npx playwright install chromium` and `node check.cjs` in a second terminal. CHROME_BIN can point to an existing Chromium executable.

The site is self-contained. Fonts and artwork are served locally. Edit the contact email in app/studio.js. Review app/privacy/page.js against hosting logs, report retention, and actual Unity Ads settings before launch.
