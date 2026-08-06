# Revision Library

A minimal Next.js (App Router) app for a Google-authenticated assignment
and revision materials portal. Users sign in with Gmail, browse materials,
view details, and download PDFs. Everything is protected — no session, no
access, including direct download URLs.

## Stack

- Next.js 14 (App Router), single project for frontend + backend (API routes)
- NextAuth.js v4 with the Google provider
- No database required out of the box — materials are defined in `lib/materials.js`
  and PDFs live in `data/pdfs/` (outside `public/`, so they can only be reached
  through the authenticated download route)

## 1. Google Cloud Console setup

You said this part is already done, but for reference, your OAuth 2.0
Client ID (Web application type) needs these settings:

- **Authorized JavaScript origins**: `http://localhost:3000` (add your
  production domain too, e.g. `https://your-domain.com`)
- **Authorized redirect URIs**: `http://localhost:3000/api/auth/callback/google`
  (and the production equivalent, e.g.
  `https://your-domain.com/api/auth/callback/google`)

Copy the Client ID and Client Secret for step 2.

## 2. Environment variables

```bash
cp .env.local.example .env.local
```

Fill in:

- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — from Google Cloud Console
- `NEXTAUTH_SECRET` — generate with `openssl rand -base64 32`
- `NEXTAUTH_URL` — `http://localhost:3000` locally
- `ALLOWED_EMAILS` (optional) — restrict who can log in. Comma-separated
  list of exact emails and/or `@domain.com` entries. Leave blank to allow
  any Google account. Example: `admin@myschool.ac.ke,@myschool.ac.ke`

## 3. Install and run

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`, sign in with Google, and you'll land on
`/materials`.

## How it's structured

```
app/
  page.js                          Login screen (redirects to /materials if already signed in)
  materials/page.js                Protected list of materials
  materials/[id]/page.js           Protected detail view + download button
  api/auth/[...nextauth]/route.js  NextAuth handler
  api/materials/route.js           GET list (auth required)
  api/materials/[id]/route.js      GET one material's metadata (auth required)
  api/materials/[id]/download/route.js  Streams the PDF (auth required)
lib/
  auth.js         NextAuth config, including the optional email/domain allow-list
  materials.js    In-code data store — swap for a real DB query later
data/pdfs/        Actual PDF files, kept outside /public on purpose
middleware.js     Redirects unauthenticated visitors away from /materials/*
```

## Adding real materials

1. Drop your PDF into `data/pdfs/`.
2. Add an entry to the `materials` array in `lib/materials.js` with a
   unique `id`, `title`, `subject`, `level`, `description`, the `file`
   name you just added, and `uploadedAt`.

Three sample placeholder PDFs are included so you can test the flow
immediately — swap them out with real revision materials.

## Swapping in a real database later

`lib/materials.js` exports `getAllMaterials()` and `getMaterialById(id)`.
Replace their implementations with queries against your database (e.g.
Prisma + Postgres) and nothing else in the app needs to change, since
every route and page only calls those two functions.

## Notes on the auth gate

- `middleware.js` protects every `/materials/*` page — signed-out visitors
  are redirected to `/` (which itself acts as the NextAuth sign-in page).
- Every API route under `/api/materials` re-checks the session
  server-side with `getServerSession`, so the download endpoint can't be
  hit directly without a valid session, even if someone guesses or shares
  the URL.
- PDFs are stored in `data/pdfs/`, not `public/`, so there's no way to
  fetch them by URL except through the authenticated download route.
