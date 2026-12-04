# Project tracker

## Completed
- [x] One-page landing page sections and shared styles exist.
- [x] Enquiry form has client validation, loading, errors, and success states.
- [x] SMTP notification path added; UI success depends on send completing.
- [x] Server validation, email HTML escaping, and basic in-process throttling added.
- [x] Repository documentation and agent entry points created/updated.
- [x] Shared content width and typography refined; hero, Explore Bar, image framing, CTA, and reduced-motion footer reveal updated.
- [x] Reusable `/properties/[slug]` detail template covers Srijan Orizon and Aizan Property with client-review placeholders and shared enquiry/related-property components.
- [x] Legacy illustrative sample entries are excluded from the public property catalogue.

## In progress / pending
- [ ] Provide actual ENQUIRY_RECIPIENT_EMAIL.
- [ ] Provide SMTP host, port, username, password/token, and provider-authorized SMTP_FROM.
- [ ] Verify sender/domain with provider and deliver a real test enquiry.
- [ ] Configure PostgreSQL/DATABASE_URL; decide whether persistence is required.
- [ ] Create and commit Prisma migration; none currently exists.
- [ ] Verify placeholder address, phone, email, WhatsApp, business claims, and statistics.
- [ ] Run build and lint with installed dependencies.
- [ ] Obtain and verify Srijan Orizon and Aizan source documents, pricing, legal details, location data, floor plans, amenities, and project imagery before replacing review placeholders.
- [ ] Add tests; no test framework/script currently exists.
- [ ] Configure distributed rate limiting or trusted edge/WAF controls for multi-instance hosting.

## Known issues and technical debt
- [ ] Rate limiting uses process memory and cannot coordinate instances.
- [ ] NEXT_PUBLIC_SITE_URL is documented in env example but unused.
- [ ] Some components contain inline styles despite stylesheet convention.
- [ ] Business contact details and copy include placeholders/unverified claims.
- [ ] Footer reveal and responsive visual layout still need manual browser/device review.

## Unresolved decisions
- [ ] Is PostgreSQL persistence required before deployment?
- [ ] Select SMTP provider and confirm sender authorization.
- [ ] Confirm host and trusted client-IP/rate-limit mechanism.
- [ ] Decide whether retry/idempotency storage is required for delivery guarantees.

## Future enhancements
- [ ] Define property inventory, listing search, and administration requirements before schema work.
- [ ] Add automated API and browser tests.
- [ ] Add delivery-failure monitoring without recording enquiry contents.

## Architecture decisions
- **SMTP with Nodemailer:** Reuses the already installed dependency and avoids adding a service SDK.
- **Email success means send resolved:** Prevents false acknowledgement.
- **SMTP independent of Prisma:** Email can operate without database setup; persistence remains pending.
- **Escape HTML and include plain text:** Safer rendering and broader mail-client compatibility.
