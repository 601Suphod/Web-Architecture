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
