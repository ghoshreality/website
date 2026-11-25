# Implementation roadmap

Status reflects repository inspection on 2026-11-25.

## Phase 1 — Foundation and setup
- **Status:** Mostly complete.
- **Tasks:** Next.js App Router, React, styles, assets, and Prisma schema exist; confirm runtime versions and deployment.
- **Dependencies:** Node/npm.
- **Outcome:** Site runs locally.
- **Completion:** Development and production commands work.

## Phase 2 — Landing page
- **Status:** Implemented in source; content verification pending.
- **Tasks:** Hero, presence, about, services, differentiators, contact, footer, responsive navigation.
- **Dependencies:** Verified brand copy/assets.
- **Completion:** Owner approves claims, images, and contact placeholders.

## Phase 3 — Enquiry email
- **Status:** SMTP path implemented; real delivery pending.
- **Tasks:** Configure destination/provider credentials, authorize sender, test success/failure and abuse behavior.
- **Dependencies:** Owner email, SMTP account, provider-authorized sender.
- **Completion:** Test message reaches intended inbox and failure is surfaced.

## Phase 4 — Database integration
- **Status:** Schema exists; migrations/database not configured.
- **Tasks:** Provide PostgreSQL, create/commit migration, decide whether persistence is required and how failure interacts with email.
- **Dependencies:** Database URL and operational policy.
- **Completion:** Migration and persistence verified against deployed database.

## Phase 5 — Responsive, accessibility, performance
- **Status:** Existing styles include responsive and reduced-motion behavior; audit pending.
- **Tasks:** Test devices, keyboard/focus, contrast, images, performance.
- **Completion:** Record manual/accessibility/performance review.

## Phase 6 — Quality and release
- **Status:** Checks pending for this change.
- **Tasks:** Run build/lint; establish automated tests; configure monitoring and distributed rate limiting.
- **Dependencies:** Installed dependencies and deployment environment.
- **Completion:** Checks pass and provider/database setup is operational.

## Phase 7 — Future product features
- **Status:** Unconfirmed.
- **Tasks:** Define property listings/search and management only after product requirements are approved.
- **Outcome:** TODO; define scope before implementation.
