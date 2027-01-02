# Your Celebration Studio — Balloon Decorations & Custom Cakes

Multi-page React + Vite storefront following the **Indian Celebration Studio** design system (`#FFF8F7` warm ivory, `#622E39` deep rosewood, `#FED6DB` soft blush, `#184627` botanical sage, `Cormorant Garamond`, `PT Sans`, and `PT Mono`).

## Pages & Navigation

All pages use hash-based client-side routing (`#/route`) for zero-config static hosting and direct navigation from the homepage:

- **Home (`#/`)**: Hero, Featured Categories, Popular Decoration Packages, Featured Celebration Cakes, Craft Pillars, Gallery Preview, Celebration Gallery, and Enquiry CTA banner.
- **Decorations (`#/decorations`)**: Filterable catalog synced with URL query parameters (`?category=...`), search, price range slider, sort options, shortlist hearts, and direct WhatsApp enquiry buttons.
- **Cakes (`#/cakes`)**: Celebration cake menu with category & eggless filtering, search, sorting, dietary/lead-time strip, and Size & Tier guide table.
- **Item Detail (`#/item/:kind/:slug`)**: Dedicated detail view for every decoration package and cake with gallery thumbnails, SKU, dynamic cake weight/tier pricing, eggless toggle, inscription input, paired item cross-links, and pre-filled WhatsApp ordering.
- **Gallery (`#/gallery`)**: Filterable photo grid with keyboard-accessible lightbox (`ArrowLeft`, `ArrowRight`, `Escape`).
- **About Us (`#/about`)**: Studio story, craft pillars, and 4-step booking process.
- **Contact (`#/contact`)**: Validated enquiry form that generates a ready-to-send WhatsApp message (prefillable via `?subject=...&type=...`), studio contact card, and FAQ accordion.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Editable Placeholders

Update `src/data/siteData.js` to customize:
- `SITE_CONFIG`: Brand name, monogram, phone number, WhatsApp number, email, address, hours, currency (`INR`, Indian number formatting), and Instagram link.
- `DECORATION_PACKAGES` & `CAKES`: Names, SKUs, pricing, inclusions, weights, descriptions, and images (stored locally under `public/images/`).
- `TESTIMONIALS` & `FAQS`: Replace sample client notes with real reviews before launch.

This project is frontend-only. Enquiries and orders open WhatsApp with pre-filled details; no backend, database, login, or payment gateway is included.

## Free backend (Cloudflare Pages Functions + D1)

The project now includes a Cloudflare Pages Functions API backed by D1.

- `POST /api/bookings` stores decoration booking requests.
- `POST /api/orders` stores cake order requests.
- `GET /api/health` checks the API and database connection.
- `/#/admin` opens the protected studio dashboard.
- Admins can review requests, update order status, and record payment status.
- Customers remain guest users; no customer registration is required.

### One-time Cloudflare setup

The D1 database binding is named `DB`. The database schema is in `migrations/0001_init.sql`.

In Cloudflare Dashboard → Workers & Pages → `decoration` → Settings → Variables and Secrets, add these **encrypted secrets** for the Production environment (and Preview if you use preview deployments):

- `ADMIN_SETUP_KEY`: a one-time setup key you generate and keep private.
- `SESSION_SECRET`: a separate random secret with at least 32 characters.

Then open `https://decoration-5b4.pages.dev/#/admin`, create the first admin account with the setup key, and sign in. The setup endpoint automatically locks after the first admin is created.

For a secure PowerShell-generated value:
```powershell
$bytes = New-Object byte[] 48
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
[Convert]::ToBase64String($bytes)
```
Run it separately for each secret. Do not commit secret values to GitHub or share them in public.

### Free-tier payment approach

This version does not include a paid payment gateway or automatic payment verification. Customers can arrange cash or direct UPI with the studio; the admin records payment status manually. UPI transfers should be verified in the studio's bank/UPI app before marking an order as paid.
