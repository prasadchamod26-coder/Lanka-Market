# Lanka Market

A mobile-friendly Sinhala and English marketplace frontend for Sri Lanka.

## Phase 1 — Frontend foundation

Implemented in this repository:

- Responsive homepage for mobile and desktop
- Sinhala / English language switch for interface text
- Marketplace categories
- Keyword search
- District filter
- Price sorting
- Sample listing cards
- Empty search state and reset filters
- Clear notice explaining that seller account functionality is planned

## Run locally

No build tools are required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.
3. Internet access is only needed for the optional Google Fonts. The HTML, CSS and JavaScript are local.

## Prototype limitations — important

- The listings are sample data defined in `app.js`.
- Search, category selection, district filtering and sorting work in the browser.
- Accounts, login, real seller profiles, creating/editing/deleting listings, image uploads, messaging and moderation are **not implemented yet**.
- The Post an Ad button explains that account and posting features are planned for Phase 2.
- There is no production database or backend connected yet.

## Development phases

1. **Phase 1 — Frontend foundation:** homepage, categories, search and sample listings.
2. **Phase 2 — Accounts:** authentication and seller profiles using Supabase.
3. **Phase 3 — Listings:** create, edit, delete and upload listing photos.
4. **Phase 4 — Backend:** database, storage, access policies and validation.
5. **Phase 5 — Trust and moderation:** reports, admin review and scam-prevention measures.
6. **Phase 6 — Release:** security review, tests and free-tier hosting setup.

## Security principles

- Never commit Supabase service-role keys or other secrets.
- Use public client configuration only where appropriate, with Row Level Security enabled.
- Do not add payment or escrow handling without a separately reviewed design.
- Prohibit illegal and restricted listings and provide a way to report suspicious content.

## License

License and contribution terms will be decided before public community contributions are enabled.
