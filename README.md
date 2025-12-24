# PrecisionSQL Next.js Site (v2)

Next.js 14 + Tailwind CSS site for PrecisionSQL, including a placeholder Client Portal.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Portal routes

- /portal
- /portal/request

## Auth scaffolding (placeholder)

The portal uses a lightweight cookie-based gate (`components/auth/PortalAuthGate.tsx`).
It is NOT secure and is intended as a scaffold only.

When ready, replace it with Auth.js / NextAuth (OAuth / magic link) and make /portal pages private.
