# Studio Atelier — Architect Portfolio

Full-stack architect portfolio: public site + admin panel.

## Stack

- **Next.js 14** (App Router, JS)
- **Tailwind CSS** — minimalist editorial styling
- **Prisma + SQLite** — zero-config local DB (swap `provider` to `postgresql` for prod)
- **JWT** auth via `jose` + httpOnly cookie
- **Local file uploads** to `/public/uploads` (swap for Cloudinary/S3 in prod)
- **Nodemailer** for contact-form notifications (optional SMTP)

## Setup

```bash
npm install
cp .env.example .env       # edit JWT_SECRET, ADMIN_USERNAME, ADMIN_PASSWORD
npx prisma db push          # create dev.db
npm run db:seed             # optional sample projects
npm run dev
```

Visit:
- Public: http://localhost:3000
- Admin: http://localhost:3000/admin/login (default `admin` / `admin1234`)

## Pages

**Public**
- `/` — Hero + featured projects
- `/portfolio` — Grid with category + year filters and search
- `/portfolio/[id]` — Project detail with lightbox gallery
- `/about` — Studio profile
- `/contact` — Form (POST `/api/contact` — stores message + emails if SMTP configured)

**Admin** (cookie-protected via `src/middleware.js`)
- `/admin/login`
- `/admin` — Project table (edit / delete)
- `/admin/projects/new`, `/admin/projects/[id]/edit` — Multi-image upload form
- `/admin/profile` — Edit About page content (name, role, bio, photo, contact, education, experience, awards, skills, services, principles, social) — all fields render to the public `/about` page
- `/admin/messages` — Inbox

The `/about` page is fully driven by the `Profile` table — the owner edits content from `/admin/profile` without touching code.

## API

| Method | Path | Notes |
|---|---|---|
| GET | `/api/projects` | list |
| POST | `/api/projects` | auth |
| GET/PUT/DELETE | `/api/projects/[id]` | PUT/DELETE auth |
| POST | `/api/upload` | auth, multipart `files` |
| POST | `/api/contact` | public |
| GET | `/api/messages` | auth |
| PATCH/DELETE | `/api/messages/[id]` | auth |
| POST | `/api/auth/login` · `/api/auth/logout` | |

## Production notes

- **Image storage**: replace `/api/upload` with Cloudinary or S3 SDK — keeps the same `urls` response shape so `ProjectForm` does not change.
- **DB**: change `prisma/schema.prisma` provider to `postgresql` and re-push.
- **Auth**: rotate `JWT_SECRET` and use a hashed admin password (bcryptjs included for when you want a User model).
- **SEO**: `sitemap.js` + `robots.js` already wired; set `SITE_URL` env to your production domain.

## Files

```
src/
  app/
    layout.js  globals.css  page.js  not-found.js  sitemap.js  robots.js
    portfolio/page.js  portfolio/GalleryClient.js  portfolio/[id]/page.js
    about/page.js  contact/page.js  contact/ContactForm.js
    admin/layout.js  admin/page.js  admin/DeleteButton.js
    admin/login/page.js
    admin/projects/new/page.js  admin/projects/[id]/edit/page.js
    admin/messages/page.js  admin/messages/MessagesClient.js
    api/auth/{login,logout}/route.js
    api/projects/route.js  api/projects/[id]/route.js
    api/upload/route.js
    api/contact/route.js
    api/messages/route.js  api/messages/[id]/route.js
  components/
    Navbar.js  Footer.js  PublicShell.js  AdminNav.js
    ProjectCard.js  Lightbox.js  ProjectForm.js
  lib/
    prisma.js  auth.js  mailer.js  projects.js
  middleware.js
prisma/
  schema.prisma  seed.js
```
