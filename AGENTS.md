# Repository guidance

Read this file first, then read the relevant documents linked below before changing related functionality.

## Project
- Ghosh Realtors is a single-page advisory website built with Next.js 15 App Router, React 19, JavaScript, Tailwind CSS configuration, and component stylesheets.
- Source: `src/app`, `src/components`, `src/hooks`, `src/lib`, `src/styles`; Prisma schema: `prisma/schema.prisma`.
- Detailed guides: [rules.md](rules.md), [architecture.md](architecture.md), [schema.md](schema.md), [design.md](design.md), [prd.md](prd.md), [plan.md](plan.md), [tracker.md](tracker.md).

## Commands
- `npm run dev` development; `npm run build` production build; `npm start` serve build; `npm run lint` configured lint.
- No test script or test framework is configured. Do not claim otherwise.

## Expectations
1. Inspect existing code before modifying it; never invent architecture or duplicate implementations.
2. Preserve working functionality and established JavaScript/Next.js App Router conventions.
3. Avoid unnecessary dependencies and inline styles. Use CSS classes for static styling.
4. Do not introduce TypeScript or alternative core technologies.
5. Keep secrets in server-side environment variables; never expose them to browser code.
6. Update relevant documentation after significant behavior or architecture changes.
7. Run appropriate available checks before reporting completion.
8. Clearly disclose assumptions, incomplete work, and untested functionality.
9. Treat contact identity placeholders and external credentials as unconfirmed.
10. Do not represent planned listings, search, or account features as implemented.
