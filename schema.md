# Database schema and API contracts

## Database
PostgreSQL is declared in the Prisma datasource. DATABASE_URL is required by Prisma. The route dynamically attempts database access only when the variable is set. No migrations are present; production database availability is UNCONFIRMED.

### Model: Enquiry
Mapped to table enquiries.

| Field | Prisma type | Constraints/default |
| --- | --- | --- |
| id | Int | Primary key, auto-increment |
| fullName | String | Required |
| phone | String | Required |
| email | String? | Optional |
| category | String | Required |
| message | String? | Optional |
| submittedAt | DateTime | Default now |
| ipAddress | String? | Optional |

No relations or secondary indexes are declared. No other models exist. Current email route does not write the model; persistence is pending.

## API: POST /api/enquiry
Content type: JSON. Request fields:

```json
{
  "fullName": "Required string, max 120 chars",
  "phone": "Required string, 10-13 digits after formatting is removed",
  "email": "Required string, max 254 chars, valid basic email format",
  "category": "Required string, max 80 chars",
  "message": "Optional string, max 5000 chars"
}
```

Required strings, including email, are trimmed. Missing or invalid email is rejected.

### Responses
- 200: success true after SMTP send resolves.
- 400: invalid JSON or non-object/array request.
- 422: validation failure with field errors.
- 429: per-process IP rate limit exceeded (5 requests/minute).
- 502: SMTP send failure.
- 503: SMTP recipient/sender/credentials missing or invalid.
- 500: reserved for persistence failure; current route does not write to DB.

## API: GET /api/enquiry
Returns 405 Method not allowed. Other methods are handled by the framework.

## Email contract
Subject: New Property Enquiry — Ghosh Realtors. Plain text and escaped HTML include all current form fields plus server-generated ISO submission time. Visitor email is Reply-To only after validation; configured sender is From.
