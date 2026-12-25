# Lanka Market

A mobile-friendly Sinhala and English marketplace frontend for Sri Lanka.

## Current status

**Phase 1 — Frontend foundation: implemented.**

**Phase 2 — Supabase foundation: in progress.**

The public website is a working frontend prototype. It is not yet a complete production marketplace. Sample cards are demonstrations, not real offers for sale.

## Implemented

- Responsive Sinhala-first homepage with Sinhala / English interface switching.
- Marketplace categories, keyword search, district filtering (currently a limited set in the homepage filter), and price sorting.
- Eight clearly labelled sample listings.
- Supabase project connection using a browser-safe publishable key.
- Email/password sign-up and sign-in interface.
- Session-aware access to the listing submission form.
- New listing submissions are sent with the signed-in user's ID and `pending` status.
- Public listing query displays only records whose status is `active`.
- Database Row Level Security (RLS) and restricted table grants.

## Current listing and account workflow

1. A visitor can browse approved live listings and sample listings.
2. A visitor must sign in to open the listing submission form.
3. A signed-in user can submit a listing with a title, description, price, category, district, city/area, and contact phone number.
4. New submissions are marked `pending` and are not shown publicly.
5. A moderator/admin approval workflow has not been built yet, so pending submissions require a controlled administrative process before publication.

Email verification behavior depends on the Supabase Auth project settings. A complete real-account signup, email-confirmation, sign-in, and listing-submission test has not yet been performed.

## Not implemented yet

- Listing photo uploads and image storage.
- Seller profile pages and listing edit/delete screens.
- Admin/moderator dashboard and safe approval/rejection workflow.
- User reporting and scam-report handling.
- Full district coverage in the homepage district filter.
- Password reset and complete account recovery UX.
- Live end-to-end browser testing on desktop and mobile.
- Production security review and release readiness checks.

## Run locally

No build tools are required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.
3. Internet access is required for the Supabase JavaScript CDN and Google Fonts.

## Supabase and security

- The browser uses only the Supabase publishable key in `supabase-config.js`.
- Never put a Supabase service-role key or any secret key in this public repository.
- Row Level Security is enabled for `public.listings`.
- Anonymous visitors can read approved listings only; they cannot insert, update, or delete listings.
- Authenticated users can read listings, submit pending listings, and manage only their own pending records under the database policies.
- Database constraints validate listing fields and allowed categories, districts, and statuses.
- Do not add payment or escrow handling without a separately reviewed design.
- Prohibit illegal and restricted listings and provide a way to report suspicious content before public launch.

## Development phases

1. **Phase 1 — Frontend foundation:** homepage, categories, search, sample listings and responsive layout. Implemented.
2. **Phase 2 — Accounts and Supabase foundation:** authentication interface, database connection, RLS and pending listing submission. In progress; end-to-end account testing remains.
3. **Phase 3 — Listing management:** seller edit/delete flows and listing photo uploads.
4. **Phase 4 — Trust and moderation:** admin review, reports and scam-prevention measures.
5. **Phase 5 — Release:** full testing, security review and hosting/release checks.

## License

License and contribution terms will be decided before public community contributions are enabled.
