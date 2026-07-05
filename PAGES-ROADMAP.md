# Prime Design India - Pages Roadmap

Use this file to find the source of any public page before making a manual correction.

## Quick edit guide

| What you want to change | Edit here |
|---|---|
| Header logo, phone numbers, email, or menu | `components/Header.jsx` |
| Footer links, addresses, gallery preview, or contact form | `components/Footer.jsx` |
| Fonts, colors, spacing, carousel layout, and responsive rules | `public/style.css` |
| Bootstrap base styles | `public/assets/css/bootstrap.css` |
| Homepage carousel behavior and homepage cards | `components/HomeContent.jsx` |
| Legacy/fallback page text and HTML | `content/pages.json` |
| Shared header + page + footer wrapper | `components/PageShell.jsx` |
| Browser title, global CSS, and scripts | `app/layout.jsx` |
| Images | `public/assets/images/` |
| Clean URL conversion and legacy-link cleanup | `lib/routes.js` |
| Old URL redirects | `next.config.mjs` |

## Route structure

```text
app/
|-- layout.jsx                 Global HTML, CSS, and scripts
|-- page.jsx                   Homepage: /
|-- [slug]/page.jsx            All clean public subpage URLs
|-- admin/
|   |-- page.jsx               /admin
|   |-- login/page.jsx         /admin/login
|   `-- admin.css              Admin-only styles
`-- api/
    |-- contact/route.js       /api/contact
    |-- apply/route.js         /api/apply
    |-- pages/                 Legacy page-content API
    `-- admin/                 CMS content and uploads
```

## Public pages

| Public URL | Main route/component | Content to edit manually | CMS behavior |
|---|---|---|---|
| `/` | `app/page.jsx` -> `components/HomeContent.jsx` | Fallback key `index.php` in `content/pages.json` | Supabase homepage content and services take priority when available. |
| `/about` | `app/[slug]/page.jsx` | Key `about.php` in `content/pages.json` | Supabase team members are appended through `components/TeamSection.jsx`. |
| `/customers` | `components/CustomersContent.jsx` or fallback page | Key `customers.php` in `content/pages.json` | Supabase customers replace the fallback page when rows exist. |
| `/contact` | Legacy page through `components/PageShell.jsx` | Key `contact.php` in `content/pages.json` | Contact submissions go to `/api/contact`. |
| `/apply` | Legacy page through `components/PageShell.jsx` | Key `apply.php` in `content/pages.json` | Job/internship submissions go to `/api/apply`. |
| `/gallery` | `components/GalleryContent.jsx` | Default image list in `lib/site-data.js` | Supabase gallery images take priority. |
| `/team` | `components/TeamSection.jsx` | No legacy page; edit the team in Supabase | Reads the `team_members` table. |
| `/sysengg` | `components/ServiceContent.jsx` or fallback page | Key `sysengg.php` in `content/pages.json` | Supabase service `content_html` takes priority. |
| `/pdd` | `components/ServiceContent.jsx` or fallback page | Key `pdd.php` in `content/pages.json` | Supabase service `content_html` takes priority. |
| `/intelligentsys` | `components/ServiceContent.jsx` or fallback page | Key `intelligentsys.php` in `content/pages.json` | Supabase service `content_html` takes priority. |
| `/manufacturingsys` | `components/ServiceContent.jsx` or fallback page | Key `manufacturingsys.php` in `content/pages.json` | Supabase service `content_html` takes priority. |
| `/fea` | `components/ServiceContent.jsx` or fallback page | Key `fea.php` in `content/pages.json` | Supabase service `content_html` takes priority. |
| `/susengg` | `components/ServiceContent.jsx` or fallback page | Key `susengg.php` in `content/pages.json` | Supabase service `content_html` takes priority. |

The `index.php` and other `.php` names above are internal fallback keys only. Public URLs stay clean.

## Which content source wins?

```text
Visitor opens a clean URL
        |
        v
app/page.jsx or app/[slug]/page.jsx
        |
        |-- Published Supabase content exists --> CMS component is rendered
        |
        `-- No published CMS content -----------> content/pages.json is rendered
```

If a manual change in `content/pages.json` does not appear, check `/admin` first. Published CMS content is probably overriding the fallback HTML.

## Component map

| Component | Responsibility |
|---|---|
| `components/Header.jsx` | Global header, contact strip, main navigation, and services dropdown. |
| `components/Footer.jsx` | Global footer, footer navigation, gallery preview, contact form, and addresses. |
| `components/PageShell.jsx` | Places the header and footer around every public page. |
| `components/HomeContent.jsx` | Homepage carousel, industries, services, arrows, dots, autoplay, and responsive behavior. |
| `components/ServiceContent.jsx` | Renders service pages stored in Supabase. |
| `components/CustomersContent.jsx` | Renders customer entries stored in Supabase. |
| `components/GalleryContent.jsx` | Renders the public gallery grid. |
| `components/TeamSection.jsx` | Renders team members on `/team` and below `/about`. |

## Content and data files

| File | Purpose |
|---|---|
| `content/pages.json` | Fallback HTML for the homepage, standard pages, service pages, and Apply Now. |
| `lib/pages.js` | Reads fallback pages and converts their old links into clean URLs. |
| `lib/site-data.js` | Reads public Supabase content and supplies default services/gallery images. |
| `lib/routes.js` | Converts internal values such as `about.php` into public paths such as `/about`. |
| `supabase/migrations/001_admin_cms.sql` | Database tables, storage, policies, and CMS setup. |

For the fallback homepage, edit the `index.php` key in `content/pages.json`. The extra `/` key is retained legacy data and is not the primary homepage source.

## Forms and APIs

| Endpoint/file | Purpose |
|---|---|
| `app/api/contact/route.js` | Receives contact-form submissions. |
| `lib/contact.js` | Validates and sends contact messages. |
| `app/api/apply/route.js` | Receives job and internship applications. |
| `lib/application.js` | Validates applications and sends email/resume data. |
| `app/api/admin/content/route.js` | CMS content read/write operations. |
| `app/api/admin/upload/route.js` | CMS media uploads. |

## Static assets

| Location | Contents |
|---|---|
| `public/assets/images/slider-sample/` | Four homepage carousel images. |
| `public/assets/images/subpage/` | About, contact, customer, and service banners. |
| `public/assets/images/gallery/` | Gallery and footer thumbnail images. |
| `public/assets/images/equipments/` | Homepage industry-card images. |
| `public/assets/images/logo-vector.png` | Header logo. |
| `public/assets/images/logo-vector-grey.png` | Footer logo. |
| `public/assets/images/left-arrow.png` | Carousel previous arrow. |
| `public/assets/images/right-arrow.png` | Carousel next arrow. |
| `public/style.css` | Site-specific and responsive styles. |
| `public/assets/js/script.js` | Application-form browser behavior. |

## Safe manual-correction workflow

1. Find the public URL in the table above.
2. Check whether that page is currently supplied by Supabase or fallback HTML.
3. Edit the relevant component, CMS entry, or `content/pages.json` key.
4. Put replacement images under the matching `public/assets/images/` folder and use a path beginning with `/assets/images/`.
5. Run `npm run build` before publishing.
6. Test the clean URL, desktop layout, and mobile layout.
