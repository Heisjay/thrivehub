# THRIVE HUB

A storefront for THRIVE HUB. It runs as static files on GitHub Pages, with
Firebase providing the shared database, image storage, and admin login —
so it's still free to host, but products and orders are now live and shared
across every visitor and device, not stuck in one browser.

## Files

- `index.html` — the live storefront customers see. Loads products from
  Firestore in real time and writes each order there too.
- `admin.html` — the admin dashboard. Requires signing in with a Firebase
  Authentication account. **Not linked from the storefront** — you open it
  directly.
- `tee-black-back.jpg`, `tee-white-back.jpg`, `polo-black-back.jpg`,
  `polo-white-back.jpg` (+ matching `*-front.jpg` files) — product photos.
- `products.js` — kept only as a reference/backup of the original catalog.
  It's no longer loaded by `index.html`; Firestore is now the source of truth.

## One-time Firebase setup

Your project (`thrivehub-e7160`) is already wired into both HTML files. In
the [Firebase console](https://console.firebase.google.com/project/thrivehub-e7160):

1. **Firestore Database** → Create database → start in production mode →
   pick a location close to your customers.
2. **Storage** → Get started → production mode (this is where product
   photos you upload through the admin panel are kept).
3. **Authentication** → Get started → enable the **Email/Password**
   sign-in method → Users tab → Add user → create yourself an admin login
   (an email + password you'll use to sign into `admin.html`).

### Firestore security rules

In Firestore → Rules, replace the contents with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /orders/{orderId} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
```

This lets anyone browsing the site read products and place an order, but
only someone signed in through `admin.html` can edit products or view/manage
past orders.

### Storage security rules

In Storage → Rules, replace the contents with:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /product-images/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Loading your products

The catalog starts empty in Firestore. Open `admin.html`, sign in, and
either:

- Click **Seed starter catalog** to add the 4 existing products (Black/White
  Tee, Black/White Polo) using the photos already sitting in this repo, or
- Click **+ Add Product** and enter your own from scratch.

From then on, edit stock, prices, sizes, and photos directly in `admin.html`
— changes appear on the live site within a second or two, for every visitor.

## Deploying to GitHub Pages

1. Create a GitHub repository (public is fine — the Firebase config in the
   code is a public client identifier, not a secret; access is controlled by
   the security rules above, not by hiding the config).
2. Add `index.html` and the product photos to the repo. You can leave
   `admin.html` out of the public repo if you'd rather keep it fully private
   (see below), or include it — either way, an attacker still needs a valid
   Firebase login to change anything, since the security rules enforce that
   server-side.
3. Push to GitHub, then in the repo go to **Settings → Pages**, set the
   source to your main branch (root folder), and save.
4. Your store is live at `https://yourusername.github.io/repo-name/`.

## Orders

Every order now does two things at once: it opens WhatsApp with the order
details (as before), and it saves a record in Firestore with the items,
total, and customer info, while decrementing stock for each item ordered.
If the Firestore write ever fails for some reason, the WhatsApp message still
goes out — that's deliberately never blocked, since it's what actually
reaches you.

Manage orders in `admin.html` under the **Orders** tab: mark them fulfilled,
message the customer directly from there, or delete old records.

## Changing store details

- **WhatsApp number**: `OWNER_WHATSAPP` near the top of the script in
  `index.html`.
- **Payment details**: the two `.mini-box` blocks inside the "Payment & Store
  Info" panel in `index.html`.
- **Colors and fonts**: the `:root` CSS variables at the top of each file's
  `<style>` block, and the Google Fonts link in the `<head>`.
