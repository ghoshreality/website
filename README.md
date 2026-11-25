# Ghosh Realtors

A single-page property advisory website for Ghosh Realtors, built with Next.js App Router. The current site presents the brand and advisory services and provides an enquiry form. Property search and listing management are not implemented.

## Stack and features

- Next.js 15 App Router, React 19, JavaScript, component CSS, and Tailwind CSS configuration.
- Editorial landing page with hero, location, about, services, differentiators, contact, and footer sections.
- Client-validated enquiry form backed by `POST /api/enquiry`.
- SMTP email delivery through the existing Nodemailer dependency.
- PostgreSQL/Prisma `Enquiry` model; database persistence is optional in the route and not a prerequisite for email delivery.

## Prerequisites and local setup

- Node.js and npm compatible with Next.js 15 (minimum versions are not pinned).
- SMTP account and a sender address authorized by its provider.
- PostgreSQL only if using the Prisma model; deployment database setup is pending.

```sh
npm install
cp .env.example .env.local
npm run dev
```

On Windows, copy `.env.example` to `.env.local` using Explorer or PowerShell. Add real email settings before submitting a working enquiry. Without them, the route returns an error and does not claim delivery.

## Environment

| Variable | Purpose |
| --- | --- |
| `ENQUIRY_RECIPIENT_EMAIL` | Owner's destination address; defaults to `ghoshrealitykolkata@gmail.com` if omitted. |
| `SMTP_HOST` | SMTP server hostname from the chosen email provider. |
| `SMTP_PORT` | SMTP port; port 465 uses implicit TLS. |
| `SMTP_USER` | SMTP authentication username. |
| `SMTP_PASS` | SMTP authentication password/token. |
| `SMTP_FROM` | Provider-authorized sender address; never the visitor's address. |
| `DATABASE_URL` | PostgreSQL URL for Prisma persistence. |
| `NEXT_PUBLIC_SITE_URL` | Site URL placeholder; no current application code consumes it. |

Never commit `.env.local` or real credentials. The provider must authorize the configured sender; domain verification may be required. SMTP credentials and authorized sender are pending. The recipient defaults to `ghoshrealitykolkata@gmail.com` and can be overridden with this variable.

## Commands

```sh
npm run dev       # local development
npm run build     # production build
npm start         # serve a production build
npm run lint      # Next.js lint command configured in package.json
```

There is no test script or test framework configured. No database migration files are present. After configuring PostgreSQL and `DATABASE_URL`, create a migration with `npx prisma migrate dev --name init`; generate the client with `npx prisma generate` as needed. The API dynamically uses Prisma only when a database URL is available; email is independent of database persistence.

## Structure

```text
src/app/                 App Router page, layout, styles, and API route
src/components/layout/   Header and explore/navigation bars
src/components/sections/ Landing page sections
src/components/shared/   Enquiry form
src/hooks/               Scroll reveal hook
src/lib/                 Company constants and validation helpers
src/styles/              Component stylesheets
prisma/schema.prisma     PostgreSQL Enquiry model
public/images/           Local site imagery
web pics/                Additional source images (usage unconfirmed)
```

## Enquiry email workflow

The browser posts the existing fields (`fullName`, `phone`, optional `email`, `category`, optional `message`) to `POST /api/enquiry`. The Node.js route validates the body, sends plain-text and escaped HTML through SMTP, then returns success only after Nodemailer resolves. `GET` returns 405. A small in-memory rate limiter is per process and is not shared across server instances.

## Documentation

- [Agent entry point](AGENTS.md) and [coding rules](rules.md)
- [Product requirements](prd.md), [architecture](architecture.md), [schema and API](schema.md), and [design system](design.md)
- [Implementation plan](plan.md), [progress tracker](tracker.md), and [changelog](CHANGELOG.md)

## Current status

The landing page and form exist. SMTP delivery is implemented but needs real configuration and provider verification. Contact identity values in the UI are placeholders. A Prisma schema exists, but migrations and database configuration do not. Property listings, search, accounts, and a CMS are not implemented.
