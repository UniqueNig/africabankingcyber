# Africa Banking Cyber-AI & Resilience Summit

Website for the summit series (West Africa, South Africa, East Africa and the AI Forum Nigeria), organised by OLAK Events.

The stack is Next.js 16 (App Router), Tailwind CSS v4, Motion, Embla Carousel and MongoDB with Mongoose. It deploys to Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Without `MONGODB_URI` set, the site runs on the starter content in `src/lib/defaults.ts`.

## Connect MongoDB

1. Create a free cluster on MongoDB Atlas and copy its connection string.
2. Copy `.env.example` to `.env.local` and set `MONGODB_URI`.
3. Run `npm run seed` to copy the starter content into the database. This replaces any existing content.

The home page re-reads content from MongoDB at most every 5 minutes (`revalidate = 300`). If the database can't be reached, the site falls back to the starter content.

## Content dashboard (`/admin`)

The client's team edits the site at `/admin`, with no developer needed. The dashboard covers:

- Site settings: hero text and images, About the Summit, footer and contact details
- Events, Global Advisors, Past Event Partners, Media Partners, Gallery, Event Videos and Testimonials

In each list you can add, edit, delete and reorder items. In the Gallery you can upload many photos at once. For videos, paste any YouTube link and the dashboard extracts the video ID. Saved changes appear on the public site straight away.

### Setup

1. Add these to `.env.local` (see `.env.example`):
   - `MONGODB_URI`
   - `SESSION_SECRET`: a random string of 32 or more characters. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`.
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: from the free plan at cloudinary.com. Without these, image uploads are switched off, but everything else works.
2. Create a login:

   ```bash
   npm run create-admin -- name@company.com "Full Name"
   ```

   The script asks for a password (10 characters minimum). Run it again with the same email to reset that password.

### How it's secured

- Logins use bcrypt-hashed passwords and a signed, httpOnly session cookie that lasts 7 days.
- `src/proxy.ts` redirects logged-out visitors away from `/admin`. Every admin page and server action also re-checks the session on the server.
- Every save is checked against the field rules in `src/lib/admin/collections.ts`. Links must start with `http(s)`. Images must be a site path or a Cloudinary URL.
- Image files upload straight from the browser to Cloudinary using a short-lived signature, so the Cloudinary secret never leaves the server.

## Deploy to Vercel

1. Push the repo to GitHub and import it in Vercel.
2. Add these environment variables: `MONGODB_URI`, `SESSION_SECRET`, the three `CLOUDINARY_*` keys, and `NEXT_PUBLIC_SITE_URL` (the live domain, used for social share links).
3. In MongoDB Atlas, under Network Access, allow connections from `0.0.0.0/0`. Vercel doesn't use fixed IP addresses.
4. Run `npm run seed` once against the production database, then `npm run create-admin`.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | Home page. Sections appear in the order the brief lists them. |
| `src/components/site/` | Page sections: Header, Hero, About, Events, Advisors, Partners, Gallery, Videos, Testimonials, Footer |
| `src/components/ui/` | Shared pieces: compare slider, network canvas, scroll reveal, video modal |
| `src/lib/defaults.ts` | Starter content. Lines marked `TODO(client)` are waiting on the client. |
| `src/models/` | Mongoose models: Event, Advisor, Partner, GalleryImage, Video, Settings, AdminUser |
| `src/app/admin/` | Dashboard pages and server actions (`actions.ts`) |
| `src/lib/admin/collections.ts` | Fields and labels for every list the dashboard edits |
| `src/lib/auth/` | Session cookie and the `verifySession()` check |
| `scripts/create-admin.ts` | Creates a dashboard login or resets its password |
| `scripts/optimize-assets.mjs` | Converts the client's raw images into compressed WebP files in `public/` |
| `scripts/seed.ts` | Loads the starter content into MongoDB |

## Adding new client images

Put the new files in the extracted Drive folder, add them to the lists in `scripts/optimize-assets.mjs`, then run:

```bash
npm run optimize-assets -- "<path to extracted Drive folder>"
```
