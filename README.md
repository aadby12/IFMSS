# IFMSS web

Public site and admin dashboard for **Imperial Facilities Management & Support Services** — marketing pages, contact/quote forms, Supabase-backed shop (cart + pending orders), and an authenticated admin area.

## Requirements

- Node.js 20+
- A [Supabase](https://supabase.com) project with SQL migrations applied

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment**

   Copy `.env.example` to `.env.local` and set:

   | Variable | Purpose |
   |----------|---------|
   | `NEXT_PUBLIC_SITE_URL` | Production origin (no trailing slash), e.g. `https://www.yourdomain.com` — used for sitemap and Open Graph |
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (public) key |
   | `SUPABASE_SERVICE_ROLE_KEY` | Service role key — **server only**, never expose to the browser |
   | `ADMIN_EMAILS` | Optional comma-separated emails allowed to use `/admin`; if unset, any authenticated user can access the dashboard (dev only) |
   | `NEXT_PUBLIC_CONTACT_EMAIL` / `NEXT_PUBLIC_CONTACT_PHONE` | Optional footer overrides |

3. **Database**

   Run the SQL files in `supabase/migrations` **in order** (`001` … `009`) in the Supabase SQL Editor, or use the Supabase CLI (`supabase db push`) if you use the CLI linked to this project.
   - `006`: adds optional `products.image_url` for storefront photos.
   - `007`: analytics visitor token metadata for more reliable unique visitor counting.
   - `008`: CMS core tables, media library table, category CMS fields, and workflow activity logs.
   - `009`: orders payment metadata for Paystack (`payment_reference`, `payment_status`, `paid_at`).

4. **Paystack (optional, for online payment via Momo/Card)**

   Set:
   - `PAYSTACK_PUBLIC_KEY`
   - `PAYSTACK_SECRET_KEY`

   In Paystack dashboard, set callback/webhook:
   - Callback URL: `${NEXT_PUBLIC_SITE_URL}/shop/checkout/paystack/callback`
   - Webhook URL: `${NEXT_PUBLIC_SITE_URL}/api/paystack/webhook`

5. **Admin login**

   In Supabase: **Authentication → Users → Add user** (email + password). Use that account to sign in at `/admin/login`.

6. **Development**

```bash
npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Run production build locally |
| `npm run lint` | ESLint |

## Deploy notes

- Set the same env vars on your host (e.g. Vercel). **`NEXT_PUBLIC_SITE_URL`** must match your live domain so `sitemap.xml` and social metadata resolve correctly.
- Keep `SUPABASE_SERVICE_ROLE_KEY` only in server-side environment variables.

## What is still manual / optional

- Replace **placeholder** email/phone in code or env; have **Privacy** / **Terms** reviewed by a lawyer (stubs are under `/privacy` and `/terms`).
- **Product images:** set `Image URL` per product in **Admin → Products** (`/images/…` or `https://…`).
- **Online payments** use Paystack-hosted checkout with `Momo` and `Card` enabled.
- Initialise **git** and connect a remote if you want version control.

## CMS Manual Operations

After migration `008`, the admin dashboard includes manual CMS controls:

- **Content** (`/admin/content`)
  - **Home** (`/admin/content/home`): edit hero slider copy, CTA labels/links, and up to 3 slide images.
  - **Services** (`/admin/content/services`): edit services hero heading/body and hero image.
  - Use **Publish immediately** toggle to save as draft vs published block.
- **Media** (`/admin/media`)
  - Create media entries (URL-based) with title, alt text, mime type, and tags for reuse in CMS content.
- **Categories** (`/admin/categories`)
  - Manage category CMS fields (`short_blurb`, `hero_image_url`, active/inactive).
- **Workflow fields** (Inquiries / Quote requests / Orders)
  - Update `priority` and `assigned_to` directly in admin.
  - Status and workflow updates write to activity-log tables for audit history.

### Recovery / fallback behavior

- Public pages (home hero and services hero) use CMS blocks when published.
- If CMS data is missing or invalid, the site falls back to in-code defaults so public pages stay online.
