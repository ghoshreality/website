# Product requirements document

## Product overview
Ghosh Realtors is presented as a private property advisory in Kolkata. The repository contains a single-page marketing and contact experience; it is not a property marketplace.

## Business context and audience
The code presents advisory services for buying, selling, renting/leasing, investing, or consultation. Specific audience segments are UNCONFIRMED.

## Objectives
- Present the brand and advisory proposition.
- Let visitors send an enquiry for follow-up.
- Provide a polished responsive experience.

## Current functionality
- **Implemented:** hero, geographical presence, about/statistics, services, differentiators, contact, and footer sections.
- **Implemented:** responsive navigation and Explore/Sticky Morph Bar, with Explore and Properties navigation routed to `/properties`.
- **Implemented:** `/properties` discovery page (`Discover Properties`) and reusable `/properties/[slug]` template (`PropertyDetailTemplate`) powered by `src/data/properties.js`. Srijan Orizon and Aizan Property have dedicated URLs and share the same modular page structure. Both are explicitly in client-review mode: unverified project facts and unavailable images render labelled placeholders; legacy illustrative sample records are excluded from the public catalogue. The template includes the hero, overview, status/legal details, visual showcase, amenities, floor plans, specifications, location, related-property links, contextual enquiry (`propertyName` and `propertySlug` passed to `/api/enquiry`), filters/sorting, and 404 handling.
- **Implemented:** enquiry form for name, phone, required email, category, and optional message.
- **Implemented in this change:** SMTP notification via POST /api/enquiry.
- **Present but conditional:** Prisma Enquiry model; source route database write only if DATABASE_URL is configured.
- **Unconfirmed:** Srijan Orizon and Aizan Property particulars, imagery, brochure assets, and contact details represented by placeholders or hardcoded copy require owner verification.

## Planned and unconfirmed functionality
- Verified live property inventory, CMS/database-backed property management, and user accounts remain pending; scope/timing is TODO.

## User journey and requirements
1. Visitor explores the landing page and navigates to Contact.
2. Visitor enters required name, phone, email, and category; message is optional.
3. Browser validates and posts to POST /api/enquiry.
4. Server validates, sends email to configured owner address, and reports success only after delivery call succeeds.
5. Missing SMTP configuration or delivery failure returns an error for retry/direct contact.

Email contains submitted fields and server submission time. Sender must be provider-authorized. PostgreSQL persistence is conditional on database configuration.

## Non-functional requirements
- Protect credentials server-side and escape user-provided email HTML.
- Provide loading, success, and error feedback; block repeated in-flight submissions.
- Reject invalid and oversized requests; provide public endpoint abuse protection.
- Preserve responsive design and keyboard accessibility.

## Responsive and accessibility requirements
Observed media breakpoints include 900px, 640px, and 600px; see design.md. Maintain labels, keyboard access, focus visibility, and reduced-motion behavior. Formal WCAG target is UNCONFIRMED.

## Out of scope
Listings, search results, accounts, payments, and CRM integration are not implemented or specified sufficiently as current requirements.
