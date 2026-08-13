# Hop & Go

Vercel-ready Next.js website for Hop & Go in Saint-Gilles.

## Vercel configuration

Add the variables from `.env.example` in **Project Settings → Environment Variables** before deploying to production.

- `DATABASE_URL`: Neon PostgreSQL connection string.
- `ADMIN_PASSWORD`: password for `/admin`.
- `ADMIN_SESSION_SECRET`: a long random value used to sign the admin session.
- `RESEND_API_KEY`: enables reservation confirmation emails.
- `RESERVATION_FROM_EMAIL`: verified Resend sender. For testing, use `Hop & Go <onboarding@resend.dev>`.

The database must contain a `reservations` table with these columns: `id`, `name`, `email`, `reservation_date`, `reservation_time`, `guests`, `special_request`, and `created_at`.
