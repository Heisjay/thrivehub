# THRIVE HUB

A static storefront for THRIVE HUB, built to run for free on GitHub Pages —
no server, no database, no monthly cost.

## Files

- `index.html` — the live storefront customers see.
- `products.js` — your product catalog. This is the site's entire "database."
- `admin.html` — a local tool for editing the catalog. **Do not link to this
  from the live site.**
- `thrive-black.jpg`, `thrive-white.jpg` — add your own product photos with
  these exact filenames (or update the filenames in `products.js` to match
  whatever you use).

## How this is different from a normal backed-by-a-server store

GitHub Pages only serves files — it can't run server code. That means there's
no automatic database of orders, no server-side product storage, and no image
upload endpoint. The site is built around that limitation instead of pretending
it isn't there:

- **Products** live in `products.js`, committed to your repo. To change stock,
  price, sizes, or add a product, you edit that file (using `admin.html` to
  make it easy) and push the change to GitHub.
- **Orders** go straight to your WhatsApp via the "Send Order to WhatsApp"
  button — same as before. There is no order database, because a static site
  can't keep one. WhatsApp *is* your order log — it's worth keeping those
  chats organized, since that's the only record.
- **Images** either sit in your repo as regular files, or get embedded
  directly into `products.js` as data straight from `admin.html` when you
  upload a photo there.

## Deploying to GitHub Pages

1. Create a new GitHub repository (public, so Pages can serve it for free).
2. Add `index.html`, `products.js`, and your product photos to the repo.
   **Do not add `admin.html` to this repo** — see the security note below.
3. Push to GitHub.
4. In the repo, go to **Settings → Pages**, set the source to your main
   branch (root folder), and save.
5. GitHub gives you a URL like `https://yourusername.github.io/repo-name/` —
   that's your live store.

## Updating your catalog

1. Open `admin.html` on your own computer by double-clicking it (it runs
   entirely in your browser, nothing is sent anywhere).
2. Enter the admin passphrase (`thrive123` by default — change it by editing
   the `ADMIN_PASSPHRASE` line near the top of `admin.html`'s script).
3. Edit, add, or remove products. Uploaded photos get embedded automatically.
4. Click **Export products.js**, then either copy the text or download the
   file.
5. Replace `products.js` in your repo with the new version, commit, and push.
   The live site updates within a minute or two.

## About `admin.html` and security

The admin gate is a simple passphrase check in the page's own JavaScript —
anyone who can view the file can read the passphrase. That's fine as long as
`admin.html` never ends up on the public GitHub Pages site. Keep it:

- on your own computer only, and/or
- in a **separate private repository** if you want it version-controlled.

If you ever want real login-protected admin access or automatic order
tracking, that requires an actual backend (a small hosted API + database),
which is a different, paid setup — not something GitHub Pages alone can do.

## Changing store details

- **WhatsApp number**: `OWNER_WHATSAPP` near the top of the script in
  `index.html`.
- **Payment details**: the two `.mini-box` blocks inside the "Payment & Store
  Info" panel in `index.html`.
- **Colors and fonts**: the `:root` CSS variables at the top of `index.html`'s
  `<style>` block (`--ink`, `--paper`, `--flame`, etc.), and the Google Fonts
  link in the `<head>`.
