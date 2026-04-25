# Maa Jaanki Hotel & Marriage Home — Website

Public marketing site for **Maa Jaanki Hotel & Marriage Home** (rooms, banquet hall, gallery, booking via WhatsApp, contact, legal pages). Built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

**Repository:** [github.com/krypton4149/maajaanki_hotel](https://github.com/krypton4149/maajaanki_hotel)

## Requirements

- **Node.js** 20.x or newer (LTS recommended)
- **npm** 10+

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

Lint:

```bash
npm run lint
```

## Project layout

| Path | Purpose |
|------|--------|
| `src/app/` | App Router pages (home, rooms, banquet, gallery, book, contact, amenities, privacy, terms) |
| `src/components/` | Shared UI (`Header`, `Footer`, etc.) |
| `public/images/` | Static images referenced as `/images/...` in the app |

Images and other files under `public/` are served from the site root on Vercel and locally, so paths like `/images/Venue1.png` work without extra configuration.

## Deploy on Vercel

1. Push this repository to GitHub (see below).
2. In [Vercel](https://vercel.com), **Add New Project** → **Import** the `maajaanki_hotel` repository.
3. **Framework preset:** Next.js (auto-detected). **Root directory:** repository root (`.`).
4. **Build command:** `npm run build` (default). **Output:** Next.js default (no static `output` export unless you change it).
5. Deploy. After the first deployment, each push to the default branch triggers a new production build.

No environment variables are required for the current static content and client-side links (WhatsApp, maps, mailto). If you add analytics or a CMS later, configure those secrets in Vercel **Settings → Environment Variables**.

### Favicon

The app route `src/app/icon.tsx` provides the dynamic favicon (“Jm” monogram).

## Push to GitHub

If this folder is not yet linked to the remote:

```bash
git remote add origin https://github.com/krypton4149/maajaanki_hotel.git
git branch -M main
git push -u origin main
```

If `origin` already exists, update it:

```bash
git remote set-url origin https://github.com/krypton4149/maajaanki_hotel.git
git push -u origin main
```

Use your GitHub account (HTTPS + personal access token, or SSH key) when prompted.

## Credits

Website development: [NextGen Digital Service on Instagram](https://www.instagram.com/nextgen_digital._/).

---

© Maa Jaanki Hotel & Marriage Home. All rights reserved.
