# Coding and implementation rules

## Language and files
- Use JavaScript only; do not add TypeScript.
- Use PascalCase for React component files and component names; use camelCase for hooks/utilities and route folders as established.
- Keep components in the existing `src/components/{layout,sections,shared,ui}` areas. Put shared logic in `src/lib` or `src/hooks`.
- Follow existing import aliases (`@/`) and group framework/library imports before project imports.

## React and App Router
- Use functional React components and hooks. Mark browser-interactive components with `'use client'`; keep server-only work out of client modules.
- Place pages, layouts, and Route Handlers under `src/app`. Use NextResponse and explicit HTTP status codes for API results.
- Preserve existing page sections and interactions; do not create parallel implementations.

## Styling and UI
- Existing UI uses global design tokens plus dedicated component stylesheets; Tailwind is configured but is not the sole styling system.
- Avoid inline styles. Prefer reusable classes and existing CSS files. Inline styles are reserved for dynamic runtime values that CSS cannot reasonably express.
- Preserve the editorial palette, typography, spacing, responsive behavior, and Explore/Sticky Morph Bar documented in [design.md](design.md).
- Keep keyboard operation, visible focus, semantic labels, accessible status messages, and reduced-motion support.

## API, validation, and errors
- Validate all request data on the server, even when client validation exists. Reject malformed JSON, wrong types, and oversized values.
- Return meaningful 4xx/5xx responses; never return success unless the promised operation completed. Avoid leaking internal errors or personal data into logs.
- Escape user content for HTML email; use a trusted configured sender, never a visitor address. Keep secrets server-only.
- Use existing validation helpers where appropriate and keep browser/server validation rules aligned.

## Database
- PostgreSQL access is through Prisma and the schema at `prisma/schema.prisma`. Do not invent models or relationships.
- Database configuration and migrations are currently pending. Make persistence behavior explicit; do not imply a write occurred when it did not.

## Environment and security
- Add variable names and explanations to `.env.example`, never real values. Secrets belong in ignored local environment files or deployment settings.
- Do not use `NEXT_PUBLIC_` for credentials. Consider rate limiting and abuse controls for public endpoints.

## Comments and checks
- Comment non-obvious decisions and security constraints; avoid narrating obvious code.
- No test framework/script exists. Use the configured build/lint commands when appropriate and report exactly which checks ran.
- Update only documentation materially affected by a change.
