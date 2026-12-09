# Dukkan server (phase 1)

Node 22, zero runtime dependencies, built-in `node:sqlite`. Runs locally; not deployed.

```
cd server
npm test                                   # 36 tests
npm run seed                               # loads ../data/catalog.json
ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='12+ chars with digits' npm run create-admin   # prints the 2FA secret once
WEBHOOK_SECRET=<32+ random chars> npm start
npm run backup && npm run restore-check
```

## API
Public (CORS only for `ALLOWED_ORIGINS`): `GET /api/health`, `GET /api/products`, `GET /api/products/:id`,
`POST /api/orders` (Idempotency-Key supported), `GET /api/orders/track?number=&phone=`.
Gateway: `POST /api/webhooks/payment` (HMAC-SHA256 of `timestamp.body`, 5 minute window, event-id idempotency, amount check).
Auth: `POST /api/auth/login|logout`, `GET /api/auth/me`.
Merchant (session + CSRF): orders list and status changes, stock adjust, product upsert and import (admin), summary report, audit log (admin).

## Honest notes
- The database is SQLite (WAL). PostgreSQL is not used yet: no Postgres server was available to test against. SQL is plain; the move needs a hosted Postgres and a driver (`pg`).
- Passwords use scrypt (N=32768), not Argon2. Argon2 needs a native npm package.
- Rate limiting is in memory, one process. Several instances need Redis or the CDN/WAF.
- Card payments return 501 until a real gateway account exists. The webhook format is generic and must be mapped to the chosen gateway's real signature scheme.
- Admin roles: admin always needs TOTP. Staff 2FA is optional and there is no in-app enrolment screen yet.
- Not covered: HTTPS termination, WAF, CDN, daily scheduler, external pentest, alerting service. These need hosting and accounts.
