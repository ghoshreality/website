# System architecture

## Stack
Next.js 15 App Router, React 19, JavaScript, Node.js Route Handlers, CSS stylesheets with Tailwind configured, PostgreSQL, and Prisma Client. Existing Nodemailer dependency handles SMTP.

## Application structure
- src/app/page.js composes the landing page sections.
- src/app/layout.js loads global/component styles and metadata.
- src/components/layout contains header and explore/navigation interactions.
- src/components/sections contains page sections; shared/EnquiryForm.js owns enquiry UI.
- src/app/api/enquiry/route.js validates requests and sends server-side SMTP email.
- src/lib/validations contains shared phone/email validation.
- prisma/schema.prisma defines the PostgreSQL enquiry model.

## Overall flow
```mermaid
flowchart LR
  Visitor --> NextPage[Next.js landing page]
  NextPage --> Form[EnquiryForm client component]
  Form --> Route[POST /api/enquiry Route Handler]
  Route --> Validation[Server validation and rate limit]
  Validation --> SMTP[SMTP provider via Nodemailer]
  SMTP --> Recipient[Configured enquiry recipient]
  Route --> Form
```

## Enquiry sequence
```mermaid
sequenceDiagram
  participant V as Visitor
  participant F as Enquiry form
  participant A as /api/enquiry
  participant M as SMTP provider
  V->>F: Submit name, phone, email?, category, message?
  F->>A: JSON POST
  A->>A: Parse, validate, rate-limit
  A->>M: Send escaped HTML and plain text
  M-->>A: Accepted or error
  A-->>F: 200 success only on accepted send; otherwise error
```

## Integrations and configuration
SMTP uses SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM; destination is ENQUIRY_RECIPIENT_EMAIL. Credentials remain server-side. Sender authorization is pending. PostgreSQL uses DATABASE_URL; no migration files or configured database are present.

## Security and error handling
The route bounds string lengths, validates required fields, phone and optional email, escapes submitted email content, and never uses visitor email as sender. SMTP errors return 502 and missing configuration returns 503 without claiming success. Logs omit enquiry contents. In-memory rate limiting is per process; production edge/WAF limits are pending.

## Directory map
- src/app: routes, page, root layout, global CSS
- src/components: layout, sections, shared form, UI primitives
- src/hooks: scroll reveal behavior
- src/lib: constants and validation
- src/styles: component stylesheets
- prisma: PostgreSQL schema
- public/images: site imagery
