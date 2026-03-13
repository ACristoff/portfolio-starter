# Portfolio Starter

A minimal, dark-mode portfolio built with **Next.js 16**, **Sanity CMS**, and **Tailwind CSS v4**. No styling opinions, no animations, no bloat. Just the structure you need to build your own portfolio.

## Tech Stack

- **Next.js 16** (App Router, ISR, Server Components)
- **Sanity v3** (Headless CMS, hosted dataset)
- **Tailwind CSS v4** (CSS-first config)
- **Shiki** (Server-side syntax highlighting)
- **TypeScript**

## What's Included

- **Home page** with hero section and featured project carousel
- **Projects** index grid and detail pages with prev/next navigation
- **About page** with avatar, bio, and social links
- **Custom 404** and error boundary
- **On-demand ISR** via Sanity webhook
- **Dynamic sitemap** and robots.txt
- **Security headers** (CSP, HSTS, X-Frame-Options)
- **Loading skeletons** for project pages
- **Portable Text renderer** with Shiki code blocks
- **Skip-to-content** link and focus-visible outlines

## Prerequisites

- Node.js 20+
- A [Sanity](https://www.sanity.io) account (free tier works)

## Setup

### 1. Clone this repo

```bash
git clone https://github.com/YOUR_USERNAME/portfolio-starter.git
cd portfolio-starter
```

### 2. Create a Sanity project

Go to [sanity.io/manage](https://www.sanity.io/manage) and create a new project. Note your **Project ID**.

### 3. Configure environment variables

```bash
# Studio
cp studio/.env.example studio/.env
# Fill in SANITY_STUDIO_PROJECT_ID

# Next.js app
cp nextjs-app/.env.example nextjs-app/.env.local
# Fill in all variables
```

### 4. Install dependencies

```bash
cd studio && npm install
cd ../nextjs-app && npm install
```

### 5. Set up Sanity CORS

In [sanity.io/manage](https://www.sanity.io/manage) > your project > API > CORS origins, add:
- `http://localhost:3000` (for development)

### 6. Run locally

In two terminals:

```bash
# Terminal 1: Sanity Studio
cd studio && npm run dev
# Opens at http://localhost:3333

# Terminal 2: Next.js app
cd nextjs-app && npm run dev
# Opens at http://localhost:3000
```

### 7. Populate content

Open Sanity Studio and create:
1. A **Person** document (your name, roles, bio, avatar, social links)
2. A **Settings** document (site title, description)
3. One or more **Project** documents

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Import in [vercel.com](https://vercel.com) with root directory set to `nextjs-app`
3. Add environment variables from `.env.example`
4. Deploy

### Sanity webhook (for instant updates)

In [sanity.io/manage](https://www.sanity.io/manage) > API > Webhooks, create:
- **URL**: `https://your-domain.com/api/revalidate?secret=YOUR_SECRET`
- **Dataset**: production
- **Trigger on**: Create, Update, Delete
- **Projection**: `{_type, slug}`

## Customization

### Colors

Edit the CSS variables in `nextjs-app/app/globals.css` under `@theme`:

```css
--color-accent: #22d3ee;     /* Your primary accent color */
--color-secondary: #8b5cf6;  /* Your secondary color */
```

### Fonts

Change the Google Fonts imports in `nextjs-app/app/layout.tsx`.

### Schemas

Add new fields to the Sanity schemas in `studio/schemaTypes/` and update the GROQ queries in `nextjs-app/sanity/lib/queries.ts`.

## License

MIT
