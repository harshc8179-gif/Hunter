# Hunter.AI — AI & Automation Agency Website

A premium, enterprise-grade AI & Automation Agency website built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Shadcn/UI.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Shadcn/UI** components
- **Lucide Icons**
- **next-themes** (Dark/Light mode)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Page | Route |
|------|-------|
| Home | `/` |
| Services | `/services` |
| Solutions | `/solutions` |
| Case Studies | `/case-studies` |
| Industries | `/industries` |
| About | `/about` |
| Contact | `/contact` |

## Backend API

Form submissions go through your Next.js backend API:

| Endpoint | Purpose |
|----------|---------|
| `POST /api/contact` | Contact form leads |
| `POST /api/newsletter` | Newsletter signups |

Emails are forwarded to `CONTACT_EMAIL` (default: hustle8179@gmail.com).

## Deploy to Render (recommended for backend)

Render hosts the **full Next.js app** — frontend + API routes on one service.

### Steps

1. Push the project to **GitHub**
2. Go to [render.com](https://render.com) → **New +** → **Blueprint**
3. Connect your repo — Render reads `render.yaml` automatically
4. Or manually: **New Web Service** → connect repo
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Environment:** add `CONTACT_EMAIL=hustle8179@gmail.com`
5. Deploy — your site will be live at `https://your-app.onrender.com`

### First form submission

FormSubmit sends a one-time **activation email** to `hustle8179@gmail.com`. Click the link to activate — then all leads arrive in your inbox.

### Environment variables (Render dashboard)

| Variable | Value |
|----------|-------|
| `CONTACT_EMAIL` | hustle8179@gmail.com |
| `NODE_ENV` | production |

Copy `.env.example` to `.env.local` for local development.

## Deploy to Vercel (frontend only, also supports API)

- Sticky navbar with mobile menu
- Dark/Light mode toggle
- Animated hero with particle effects
- Scroll-triggered animations (Framer Motion)
- Animated counters on case studies
- Exit intent popup
- Sticky CTA button
- WhatsApp floating button
- Live chat widget placeholder
- Newsletter signup
- SEO optimized (metadata, Open Graph, structured data, sitemap, robots.txt)
- Fully responsive design

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **Add New Project** → Import your repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Your site will be live in ~2 minutes

### Environment Variables

No environment variables are required for the base site. Optional:

- Update `siteConfig.url` in `src/lib/site-config.ts` with your production domain
- Add Calendly URL, WhatsApp number, and analytics IDs as needed

## Customization

- **Brand colors**: Edit `tailwind.config.ts` and CSS variables in `globals.css`
- **Content**: Update `src/lib/site-config.ts` for site-wide settings
- **Pages**: Each page is in `src/app/[page]/page.tsx`
- **Components**: Reusable components in `src/components/`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with SEO & conversion features
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles & theme
│   ├── sitemap.ts          # Dynamic sitemap
│   ├── robots.ts           # Robots.txt
│   ├── services/
│   ├── solutions/
│   ├── case-studies/
│   ├── industries/
│   ├── pricing/
│   ├── about/
│   └── contact/
├── components/
│   ├── ui/                 # Shadcn UI components
│   ├── navbar.tsx
│   ├── footer.tsx
│   ├── home-sections.tsx
│   ├── conversion-features.tsx
│   └── ...
└── lib/
    ├── site-config.ts
    ├── structured-data.ts
    └── utils.ts
```

## License

MIT
