# Your Celebration Studio — Balloon Decorations & Custom Cakes

A React 18 + Vite storefront deployed on Cloudflare Pages, with Cloudflare Pages Functions and a D1 database for customer enquiries and studio administration.

## Customer pages

The site uses hash-based client-side routes:

- **Home** (`#/`): featured categories, decoration and cake highlights, gallery preview, and enquiry links.
- **Balloon decorations** (`#/decorations`): searchable and filterable decoration catalogue.
- **Cakes** (`#/cakes`): cake catalogue with category, eggless, search, and sorting controls.
- **Item details** (`#/item/:kind/:slug`): product information, options, indicative pricing, and enquiry actions.
- **Shop by theme**: theme-specific decoration catalogue; designs are assigned by the studio through the admin dashboard.
- **Gallery** (`#/gallery`): filterable design-reference gallery with keyboard-accessible lightbox.
- **About** (`#/about`): enquiry and service information.
- **Contact** (`#/contact`): validated enquiry form for decoration and cake requests.

Catalogue images are design references unless the studio has verified that they show its own completed work. Prices, inclusions, customisation, and availability are indicative and must be confirmed with the studio before accepting an order.

## Local development

Requires Node.js 22 (also used by the GitHub Actions check).

```bash
npm ci
npm run dev
```

Run the automated tests and production build:

```bash
npm test
npm run build
npm run preview
```

## Architecture

- **Frontend:** React 18, Vite 6, and lucide-react.
- **Hosting:** Cloudflare Pages project `decoration`; production branch is `main`; build command is `npm run build`; output directory is `dist`.
- **API:** Cloudflare Pages Functions in `functions/api/[[path]].js`.
- **Database:** Cloudflare D1, bound to Functions as `DB`.
- **Schema:** SQL migrations in `migrations/`.
- **Automated checks:** GitHub Actions workflow at `.github/workflows/ci.yml` runs `npm ci`, `npm test`, and `npm run build` on pull requests and pushes to `main`.

## API and studio admin

- `GET /api/health` checks API and database availability.
- `GET /api/content` reads editable website content.
- `POST /api/bookings` records decoration enquiries.
- `POST /api/orders` records cake enquiries.
- `/#/admin` opens the protected studio dashboard.

The admin dashboard can review customer requests, update request status, record payment status, export filtered requests to CSV, and edit catalogue and website content. Customers do not need to create accounts.

A submitted enquiry is **not a confirmed booking**. The studio must contact the customer to confirm date availability, scope, and final price. The application does not automatically reserve calendar slots, accept payments, or verify UPI transfers.

## Cloudflare configuration

The Pages project needs the D1 binding:

- Binding name: `DB`
- Database ID: configure the existing database in the Cloudflare Pages project settings.
- Apply the SQL migrations in `migrations/` to the intended D1 database before relying on the corresponding features.

Set these as encrypted **Production** secrets in Cloudflare Pages → `decoration` → Settings → Variables and Secrets:

- `ADMIN_SETUP_KEY`: private one-time key used to create the first admin account.
- `SESSION_SECRET`: separate, randomly generated signing secret of at least 32 characters.

Set equivalent secrets in Preview only if preview deployments are intended to use admin setup/login. Never commit secret values to GitHub or include them in screenshots, logs, or support messages.

Generate a random value in PowerShell (run separately for each secret):

```powershell
$bytes = New-Object byte[] 48
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
[Convert]::ToBase64String($bytes)
```

Open `/#/admin` on the production site to create the first admin account using the setup key. Keep the setup key private; the setup endpoint locks after the first admin account exists.

## Before public launch

Complete and verify these items with the business owner:

1. Replace the phone and WhatsApp placeholders in `SITE_CONFIG` in `src/data/siteData.js` with the approved business contact details.
2. Replace the address, email, opening hours, and social links with verified details, or remove fields that the business does not want to publish.
3. Confirm every catalogue price, cake weight price, service inclusion, setup-time estimate, and lead-time statement.
4. Replace sample testimonials and any unverified first-person service claims with genuine, permissioned customer feedback or remove them.
5. Upload genuine studio work only where the business has permission to publish it; otherwise keep images clearly labelled as illustrative references.
6. Confirm the admin account can sign in and that the Production secrets and D1 binding are configured.
7. Submit a controlled test enquiry and verify that it appears in the admin dashboard; remove the test record afterwards.
8. Verify the customer-facing site, enquiry journey, and admin dashboard on a phone and desktop before advertising the site.

Do not use a real customer's personal information for test submissions. Verify UPI payments independently in the studio's bank or UPI application before marking an enquiry as paid.

## Payment approach

No paid payment gateway or automatic payment verification is included. Customers can coordinate cash or direct UPI payment with the studio; the admin records payment status manually. No subscription or paid third-party service is required by the current application architecture.
