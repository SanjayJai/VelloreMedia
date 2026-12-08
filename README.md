# Vellore Media Digital Solutions (VelloreMedia)

Full-stack agency website and lead/coupon management platform built with **Next.js 16 (App Router + Turbopack)**, **TypeScript**, **Tailwind CSS**, **MongoDB Atlas**, and **Nodemailer**.

## Features

- **Core Pages**: Home, Services Hub (`/services`), About (`/about`), Our Work (`/work`), Trusted Partners (`/partners`), Weekly Growth Deals (`/pricing`), Blog (`/blog`), and Contact (`/contact-us`).
- **Programmatic SEO Architecture**: Top 10 Tamil Nadu District pages + connected locality pages (`/[serviceCitySlug]` and `/[serviceCitySlug]/[localitySlug]`) with dynamic Schema.org JSON-LD and segmented sitemaps.
- **Global Offer Popup & Coupon Flow**: Configurable every-page popup (`GlobalOfferPopup`) that auto-detects the active service page, stores enquiries in MongoDB, emails a coupon code + 30-minute callback confirmation, and forwards client details to `/contact-us`.
- **Admin Dashboard (`/vm-admin`)**: Protected admin portal to view/filter/update client enquiries, manage popup settings, and upload/select popup banner images.

---

## Local Development

```bash
npm install
cp .env.example .env.local
# Fill in MONGODB_URI, ADMIN_SESSION_SECRET, ADMIN_SEED_EMAIL, ADMIN_SEED_PASSWORD, and SMTP_* in .env.local
npm run seed:admin
npm run dev
```

---

## Deploying to Vercel

### 1. Push Repository to GitHub
Make sure `.env.local` is ignored (already listed in `.gitignore`) and push your code to GitHub:
```bash
git push -u origin main
```

### 2. Import Project in Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and sign in with your GitHub account.
2. Select the **`SanjayJai/VelloreMedia`** repository and click **Import**.
3. Keep the default **Next.js** framework preset:
   - **Build Command**: `npm run build`
   - **Install Command**: `npm install`

### 3. Configure Environment Variables in Vercel
In **Vercel Dashboard → Project Settings → Environment Variables**, add the following keys (for **Production**, **Preview**, and **Development**):

| Key | Description |
| --- | --- |
| `MONGODB_URI` | Your MongoDB Atlas connection string (`mongodb+srv://...`) |
| `MONGODB_DB_NAME` | `velloremedia` |
| `ADMIN_SESSION_SECRET` | Strong random 64-char hex secret for signing admin cookies |
| `ADMIN_SEED_EMAIL` | Admin login email |
| `ADMIN_SEED_PASSWORD` | Admin login password |
| `SMTP_HOST` | SMTP host (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | `587` (or `465` for SSL) |
| `SMTP_USER` | SMTP email username |
| `SMTP_PASS` | SMTP App Password |
| `SMTP_FROM` | `"VelloreMedia Digital Solutions <hello@velloremedia.in>"` |
| `ADMIN_NOTIFY_EMAIL` | Email address to receive instant new-lead alerts |

> **Note on Popup Image Uploads on Vercel**: Vercel's serverless filesystem is read-only at runtime. For production on Vercel, use an external image URL or pre-committed images from `/public/velloremedia/` inside the **VM-Admin → Popup Controller**.

### 4. Allow Vercel in MongoDB Atlas Network Access
1. Open **MongoDB Atlas → Security → Network Access**.
2. Click **Add IP Address** → choose **Allow Access from Anywhere (`0.0.0.0/0`)** so Vercel's dynamic serverless IPs can connect.

### 5. Deploy & Seed Admin
1. Click **Deploy** in Vercel.
2. If you haven't seeded MongoDB Atlas yet, run `npm run seed:admin` once locally with the same `MONGODB_URI`, or simply sign in at `https://your-domain.vercel.app/vm-admin` (first login automatically seeds the admin account if `admin_users` is empty).
