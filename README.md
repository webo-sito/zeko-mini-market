# ZEKO MINI MARKET — NFC / QR links page

Static site (HTML + CSS + vanilla JS). No npm, no build, no backend. Works on GitHub Pages as-is.

## Files
- `index.html` – entry point · `style.css` · `script.js`
- `config.js` – **the only file you edit** (InstaPay, Facebook, WhatsApp, other links)
- `assets/logo.webp` – your logo (background removed, design untouched) · `assets/icon.png`

## 1. Set your links
Open `config.js` and replace every `PUT_..._HERE` with the real value. Un-set items show a small
"not set yet" message instead of opening anything. WhatsApp number = digits only with country code.
Add or delete rows in `social` for more links.

## 2. Preview locally
Double-click `index.html`, or run `python3 -m http.server 8000` and open http://localhost:8000

## 3. Upload to GitHub
1. Create an account at github.com, then **New repository** (e.g. `zeko`), set it **Public**, click *Create*.
2. Click **uploading an existing file**, drag ALL the files/folders from this project (keep `assets/`), then **Commit changes**.
   `index.html` must sit in the repository root.

## 4. Publish with GitHub Pages
1. Repository → **Settings → Pages**.
2. *Source*: **Deploy from a branch** → Branch **main** / folder **/(root)** → **Save**.
3. Wait ~1 minute. Your public URL: `https://YOUR-USERNAME.github.io/zeko/`
4. Write this URL on the NFC card and use it to make the QR code.

## Notes
- Intro lasts max 2 s, tap anywhere or SKIP to jump. It is disabled for "reduce motion" users.
- No audio, no cookies, no external services. Adults 18+ notice is in the footer.
