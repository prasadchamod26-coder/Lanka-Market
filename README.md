# Lanka Market

A mobile-friendly Sinhala and English marketplace frontend for Sri Lanka.

## Current status

**Phases 1–5 — Core marketplace features: implemented and undergoing live user testing.**

The marketplace is still a developing prototype; production readiness, broader security review, and full cross-device testing remain outstanding.

The public website is a working frontend prototype. It is not yet a complete production marketplace. Sample cards are demonstrations, not real offers for sale.

## Implemented

- Responsive Sinhala-first homepage with Sinhala / English interface switching.
- Marketplace categories, keyword search, district filtering across all 25 Sri Lankan districts, price sorting, minimum/maximum price filters, and real/sample listing filters.
- Eight clearly labelled sample listings.
- Supabase project connection using a browser-safe publishable key.
- Email/password sign-up and sign-in interface.
- Session-aware access to the listing submission form.
- New listing submissions are sent with the signed-in user's ID and `pending` status.
- Public listing query displays only records whose status is `active`.
- Separate admin page at `admin.html` for reviewing pending listings.
- Admin approval and rejection are protected by database RLS and a private role table.
- Database Row Level Security (RLS), restricted table grants, and a server-side admin-role check.

## Current listing and account workflow

1. A visitor can browse approved live listings and sample listings.
2. A visitor must sign in to open the listing submission form.
3. A signed-in user can submit a listing with a title, description, price, category, district, city/area, and contact phone number.
4. New submissions are marked `pending` and are not shown publicly.
5. An authorized admin can review pending listings at `admin.html`, then approve or reject them. Only an account explicitly assigned the `admin` role in the private database role table can use these controls.

New sign-ups use a eight-digit email OTP in the website. In Supabase Dashboard, edit Authentication > Email Templates > Confirm sign up so the message includes `{{ .Token }}` (and does not rely on a confirmation link). Example body: `<h2>Confirm your Lanka Market email</h2><p>Enter this eight-digit code on Lanka Market to activate your account:</p><h1>{{ .Token }}</h1><p>This code expires according to the project's Email OTP expiry setting.</p>`. Keep email confirmations enabled. If the hosted project's built-in email service does not allow template edits, configure custom SMTP or a Send Email Hook before expecting OTP emails. A real account has successfully completed email OTP verification and sign-in. Listing submission and admin moderation still require end-to-end testing.

## Not implemented yet

- Listing photo uploads and image storage (implemented and user-tested).
- Seller profile pages and listing edit/delete screens.
- Moderator role and moderation audit log.
- User reporting and scam-report handling.
- Password reset and complete account recovery UX.
- Broader live end-to-end browser testing on desktop and mobile.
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
- Admin role records are stored in the non-exposed `private.user_roles` table; browser clients cannot read or change this table.
- Admin status checks and listing moderation are enforced by database functions and RLS policies. The browser never receives a service-role key.
- To grant the first admin after that person has registered, run this in the Supabase SQL Editor after replacing the email with the exact trusted admin email:

  ```sql
  insert into private.user_roles (user_id, role)
  select id, 'admin'
  from auth.users
  where email = 'YOUR_ADMIN_EMAIL'
  on conflict (user_id) do update set role = 'admin';
  ```

  Verify the query inserted or updated exactly one row. Do not give admin access to ordinary users.
- Database constraints validate listing fields and allowed categories, districts, and statuses.
- Do not add payment or escrow handling without a separately reviewed design.
- Prohibit illegal and restricted listings and provide a way to report suspicious content before public launch.

## Development phases

1. **Phase 1 — Frontend foundation:** homepage, categories, search, sample listings and responsive layout. Implemented.
2. **Phase 2 — Accounts and Supabase foundation:** authentication interface, database connection, RLS and pending listing submission. In progress; end-to-end account testing remains.
3. **Phase 3 — Listing management:** seller edit/delete flows and listing photo uploads.
4. **Phase 4 — Trust and moderation:** admin review interface and database role checks implemented; assigning the first admin and end-to-end moderation tests remain.
5. **Phase 5 — Advanced search and filters:** minimum/maximum price and real/sample listing filters. Implemented; user verification pending.
6. **Release readiness:** full testing, security review and hosting/release checks.

## License

License and contribution terms will be decided before public community contributions are enabled.


## Listing photos (Phase 3)
- Listing images are optional and support JPEG, PNG, and WebP up to 5 MB each.
- Images are stored in the public `listing-images` Supabase Storage bucket under a folder matching the authenticated user's ID.
- Storage policies restrict uploads and deletions to each user's own folder. Public read access is used so approved marketplace listings can display their photos.
- The `public.listings.image_path` column stores the Storage object path; the listing remains `pending` until admin approval.
- Do not upload private, sensitive, or personal documents as listing images.
