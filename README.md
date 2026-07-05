# Prime Design India Next.js Site

This site is now a dynamic Next.js app.

For a page-by-page source and editing map, see [`PAGES-ROADMAP.md`](PAGES-ROADMAP.md).

## Run

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Supabase Admin Panel

The CMS is available at:

```text
/admin
```

Setup:

1. Create a Supabase project.
2. Open the Supabase SQL Editor and run `supabase/migrations/001_admin_cms.sql`.
3. In Authentication > Users, create the administrator email and password.
4. Run the final commented `insert into public.admin_users` statement from the migration, replacing `admin@example.com` with that email.
5. Copy `.env.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
SUPABASE_SECRET_KEY=YOUR_SECRET_KEY
```

Restart the development server after changing environment variables. Never expose `SUPABASE_SECRET_KEY` in browser code or commit `.env.local`.

The admin manages homepage content, services, gallery images, customers, and team members. Uploaded images are stored in the public `site-media` Supabase Storage bucket. Database tables use row-level security: visitors can read published content, while mutations require an authenticated user listed in `admin_users`.

## Dynamic Content

Before Supabase is configured, legacy page HTML is loaded by the backend at request time from:

```text
content/pages.json
```

This file remains the fallback for the existing pages, so the public website continues to render during Supabase setup.

## Forms

Contact form submissions are handled by:

```text
/api/contact
```

Job and internship applications are handled by:

```text
/api/apply
```

Configure SMTP values in `.env` using `.env.example`. Use `APPLICATION_TO` if application emails should go to a different inbox than contact emails.

Static images, CSS, scripts, and verification files are served from:

```text
public/
```
