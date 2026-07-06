# Rotimi Oluwatobiloba — Personal Brand Website

Built with Next.js 14 (App Router), React, TypeScript, and Tailwind CSS.

## Before you deploy — placeholders to replace

All editable copy lives in **one file**: `content/site.ts`. Search it for the word
`PLACEHOLDER` to find every spot that needs a real number, project, or quote:

- Stat block figure on the homepage (`stats`)
- Achievements list (`achievements`)
- One quantified highlight per role (`experience[].highlights`)
- Both project case studies (`projects`)
- Testimonial quote (`testimonials`)

Also:
- `app/layout.tsx` — replace `metadataBase` with your real domain once you have one.
- `components/ContactForm.tsx` — the form currently only simulates a send. Wire it to a real
  backend before launch (see options below).
- `app/about/page.tsx` — defaults to `headshot-2.jpeg`; swap to `headshot-1.jpeg` if you prefer
  the other photo (both are already in `public/images/`).

## File structure

```
rotimi-portfolio/
├── app/
│   ├── layout.tsx          # root layout, fonts, metadata, nav/footer
│   ├── page.tsx            # Home
│   ├── globals.css
│   ├── about/page.tsx
│   ├── experience/page.tsx
│   ├── projects/page.tsx
│   ├── skills/page.tsx
│   ├── certifications/page.tsx   # also includes Education + Achievements
│   ├── insights/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── Nav.tsx              # sticky nav, mobile menu, dark mode toggle
│   ├── Footer.tsx
│   ├── Section.tsx          # reusable section wrapper
│   └── ContactForm.tsx
├── content/
│   └── site.ts              # ← all copy and data lives here
├── public/
│   ├── images/               # headshot-1.jpeg, headshot-2.jpeg
│   └── cv/                   # Rotimi_Oluwatobiloba_CV.pdf (linked from the homepage)
├── tailwind.config.ts        # locked brand tokens: ink, paper, gold, sage, slate
├── next.config.js
├── tsconfig.json
└── package.json
```

## Design tokens (already wired into Tailwind)

| Token | Hex | Use |
|---|---|---|
| `ink` | `#1C2B3A` | Primary text / dark-mode background |
| `paper` | `#FAF9F6` | Background / dark-mode text |
| `gold` | `#B8925A` | Accent, CTAs, eyebrows |
| `sage` | `#8A9A8B` | Secondary accent |
| `slate` | `#5A6572` | Secondary text, borders |

Typefaces: **Fraunces** (display/headlines) + **Inter** (body/UI), loaded via `next/font/google`
— no extra setup needed.

## Running locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Connecting the contact form

Pick one:
- **Formspree / Getform**: point the form's `action` at their endpoint, or `fetch()` it from
  `handleSubmit` in `components/ContactForm.tsx`.
- **Resend + a Next.js API route**: add `app/api/contact/route.ts` that calls the Resend API,
  and `fetch('/api/contact', { method: 'POST', body: ... })` from the form.
- **A no-code form tool** (Tally, Basin): same pattern as Formspree.

## Deployment

### Vercel (recommended — built by the makers of Next.js)
1. Push this folder to a GitHub repository.
2. Go to vercel.com → **New Project** → import the repo.
3. Framework preset auto-detects as Next.js — no config needed.
4. Click **Deploy**. You'll get a `*.vercel.app` URL immediately; add a custom domain under
   **Project Settings → Domains**.

### Netlify
1. Push to GitHub.
2. Go to app.netlify.com → **Add new site → Import an existing project**.
3. Build command: `npm run build`. Publish directory: `.next`.
4. Add the **Next.js Runtime** plugin if prompted (Netlify auto-suggests it) — this is required
   for App Router projects with server components.

### GitHub Pages
Not recommended as-is: GitHub Pages only serves static files, and this site uses Next.js
features (image optimization, App Router server components) that need a Node server. If you
want a GitHub Pages deployment specifically, the site would need to be reconfigured for static
export (`next export`), which means giving up image optimization and any server-side features —
Vercel or Netlify is the simpler path for this project.
