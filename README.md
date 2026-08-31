# THRIVE HUB

A storefront for THRIVE HUB. It runs as static files on GitHub Pages, with
Firebase providing the shared database and admin login — so it's still free
to host, and products, orders, and store settings are live and shared across
every visitor and device.

## Files

- `index.html` — the live storefront customers see. Loads products and store
  settings from Firestore in real time and writes each order there too.
- `admin.html` — the admin dashboard. Requires signing in with a Firebase
  Authentication account. Linked from the bottom of the storefront (a small
  "Admin" link) — signing in still requires a valid Firebase login, so
  linking it doesn't weaken security, it's just a convenience.
- `tee-black-back.jpg`, `tee-white-back.jpg`, `polo-black-back.jpg`,
  `polo-white-back.jpg` (+ matching `*-front.jpg` files) — product photos
  used only by the "Seed starter catalog" button.
- `products.js` — kept only as a reference/backup of the original catalog.
  It's no longer loaded by `index.html`; Firestore is now the source of truth.

## One-time Firebase setup

Your project (`thrivehub-e7160`) is already wired into both HTML files. In
the [Firebase console](https://console.firebase.google.com/project/thrivehub-e7160):

1. **Firestore Database** → Create database → start in production mode →
   pick a location close to your customers.
2. **Authentication** → Get started → enable the **Email/Password**
   sign-in method → Users tab → Add user → create yourself an admin login
   (an email + password you'll use to sign into `admin.html`).

Firebase **Storage** is intentionally not used — Google now requires a
billing-enabled (Blaze) plan to turn Storage on at all, even for tiny free
usage. Instead, product photos uploaded through `admin.html` are resized and
compressed right in the browser and saved as part of the product's record in
Firestore, which stays fully on the free tier.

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
    match /settings/{settingId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

This lets anyone browsing the site read products/settings and place an
order, but only someone signed in through `admin.html` can edit products,
change store settings, or view/manage past orders.

## Loading your products

The catalog starts empty in Firestore. Open `admin.html`, sign in, and
either:

- Click **Seed starter catalog** to add the 4 existing products (Black/White
  Tee, Black/White Polo) using the photos already sitting in this repo, or
- Click **+ Add Product** and enter your own from scratch.

From then on, edit stock, prices, sizes, and photos directly in `admin.html`
— changes appear on the live site within a second or two, for every visitor.
Photos are compressed automatically on upload; if one is still too large
after compressing, you'll be asked to pick a smaller or simpler image.

## Orders

Every order now does two things at once: it opens WhatsApp with the order
details (as before), and it saves a record in Firestore with the items,
total, and customer info, while decrementing stock for each item ordered.
If the Firestore write ever fails for some reason, the WhatsApp message still
goes out — that's deliberately never blocked, since it's what actually
reaches you.

After the order is sent, the "Order Sent" screen also shows a **Complete
Your Payment** box matched to the payment option the customer picked (MTN
Mobile Money, Telecel Cash, or Bank Transfer): the right number/account,
account name, and exact amount owed, with one-tap "Copy" buttons and — for
Mobile Money — a "Dial to Send Money Now" button that opens the phone's
dialer straight into the Mobile Money menu (`*170#` for MTN, `*110#` for
Telecel/AirtelTigo). Bank Transfer shows the account details to copy instead
of a dial button, since banks don't have a USSD send-money code. There's no
free way to fully automate a payment from a website — that requires a paid
payment gateway with a business account (e.g. Paystack, Hubtel) — so the
customer still completes the transfer themselves; their PIN is never seen
or requested by the site.

Customers can send the order itself either via **WhatsApp** or via **SMS**
("Send Order via SMS instead") — useful if they don't have WhatsApp
installed or working. Both open the customer's own messaging app with the
order pre-filled; nothing is sent automatically without them tapping send.

Manage orders in `admin.html` under the **Orders** tab: mark them fulfilled,
message the customer directly from there, or delete old records.

## Changing store details

Open `admin.html` → **Settings** tab (no code editing needed):

- **WhatsApp number** — the number customer orders are sent to, and the
  number used by the storefront's "Message us on WhatsApp" button. Enter it
  with or without the `233` country code; it's normalized automatically.
- **Payment methods** — add, edit, or remove Mobile Money, Telecel Cash, or
  Bank Transfer entries (label, account/phone number, account name) shown to
  customers before they pay. A blank "Bank Transfer" entry is included by
  default — fill in your account number and name here to make it live.

Click **Save settings** and the storefront updates within a second or two
for every visitor.

## Adding employees / other admins

Open `admin.html` → **Employees** tab, enter an email and a temporary
password, and click **Add employee**. That person can then sign in at
`admin.html` with full access — same as you: products, orders, settings,
and adding further employees.

Because this is a plain static site with no paid backend, it can only
**create** new logins from here, not list or remove existing ones — that's
a Firebase Authentication limitation for client-side apps, not a bug. To see
who has access, reset a password, or revoke someone's login, use the
Firebase console under **Authentication → Users**.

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

## Colors and fonts

The `:root` CSS variables at the top of each file's `<style>` block, and the
Google Fonts link in the `<head>`.
