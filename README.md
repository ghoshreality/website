# Ghosh Realtors — Website

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: JavaScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL via Prisma ORM
- **Backend**: Next.js Route Handlers

## Getting Started

1. Copy `.env.example` to `.env.local` and fill in your credentials
2. Run `npm install`
3. Run `npx prisma migrate dev` (when database is configured)
4. Run `npm run dev`

## Project Structure

```
src/
├── app/                  # Next.js App Router
│   ├── api/              # Route Handlers (backend)
│   ├── layout.js         # Root layout with fonts/metadata
│   ├── page.js           # Home page
│   └── globals.css       # Global styles and design tokens
│
├── components/
│   ├── layout/           # Header, Footer, Navigation
│   ├── sections/         # Major page sections
│   ├── ui/               # Reusable UI primitives
│   └── shared/           # Shared composite components
│
├── hooks/                # Custom React hooks
├── lib/                  # Utilities, constants, validations
└── styles/               # Component-level CSS modules
```

## Environment Variables

See `.env.example` for required variables.

## Content Placeholders

Fields marked `[PLACEHOLDER]` in the codebase require verified client information before going live:
- Company phone number
- Company email address  
- Office address
- WhatsApp number
- Social media handles
- Statistical figures (years, transactions, etc.)
