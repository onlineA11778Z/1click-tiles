# 1Click Tiles — Sani Steels

Installable web app (PWA) for 1Click Tiles, hosted as a static site via GitHub Pages.

## Files
- `index.html` — the production app (this is what GitHub Pages serves). The Apps Script
  backend URL is already baked into the `<script id="cfg">` tag at the top of this file.
- `manifest.json` / `sw.js` / `icons/` — make the app installable to a home screen
  ("Install app"), and cache only the app shell. API calls to `script.google.com`
  are never cached, so live data always comes straight from the Sheet.
- `1ClickTiles-source.html` — the readable/unminified source, kept for reference and edits.
- `Code.gs` — the Google Apps Script backend (paste into Extensions → Apps Script in the Sheet).
- `jk-jaquar.js` / `jk-kohler.js` — the Jaquar and Kohler sanitaryware catalogues, loaded
  on demand by the Sanitaryware page. Each item carries every rate the brand publishes
  (Jaquar: SDP, NRP, MRP · Kohler: CLP, HVR, MRP).
- `SETUP-GUIDE.html` — original setup instructions.
- `UPGRADE-NOTES.md` — what changed in this release and how to put it live.

## Updating the live app
1. Edit `1ClickTiles-source.html` (or wherever the build comes from), rebuild `index.html`.
2. Replace `index.html` in this repo (keep the `<script id="cfg">` line with your Apps Script URL).
3. Push / upload the new `index.html`. The service worker (`sw.js`) is network-first for the
   shell, so staff get the new version on their next load — no manual cache clearing needed.

## Updating the Sheet script
When a release changes `Code.gs`: Extensions → Apps Script, replace the file, Save, then
Deploy → Manage deployments → pencil → Version: **New version** → Deploy.
Always a *new version of the existing deployment* — never *New deployment*, which would
mint a second `/exec` link and force every device to be set up again.

## Enabling GitHub Pages
Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save.
The live URL will be `https://onlinea11778z.github.io/1click-tiles/`.
