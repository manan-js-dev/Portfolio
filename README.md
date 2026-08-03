# Manan Patel — Portfolio

A dark, developer-themed portfolio built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. Structured after the reference "Ozlan" template (Hero → About → Skills → Expertise → Work → Resume → Competencies → Contact) but redesigned around a code-editor visual identity and rebuilt with real content from your CV.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To build for production:

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx       # root layout + global font imports
  page.tsx          # assembles all sections
  globals.css       # design tokens, fonts, base styles
components/
  Navbar.tsx        # sticky nav + mobile menu + resume download
  Hero.tsx          # intro with the "code editor" signature element
  About.tsx         # bio + stats card
  Skills.tsx        # animated skill bars
  Expertise.tsx     # 4 area-of-focus cards
  Projects.tsx      # BAIT / REACH Media / Vehya / BYPT Hub case studies
  Resume.tsx         # education + experience timelines
  Competencies.tsx  # core-competency grid (replaces generic testimonials)
  TechStack.tsx     # scrolling tech marquee
  CTA.tsx           # contact call-to-action + details
  Footer.tsx
lib/
  data.ts           # ALL editable content lives here
public/
  Manan_28_07_2026.pdf        # your CV, served for the "Download CV" buttons
```

## Editing content

Everything text-based — name, summary, skills, projects, experience, education,
contact info — lives in **`lib/data.ts`**. Change it there and it updates everywhere
it's used, no need to touch component files.

To swap the résumé PDF, replace `public/Manan_28_07_2026.pdf` with your own file (keep the
same filename, or update the `href` in `Navbar.tsx`, `Hero.tsx`, and `CTA.tsx`).

## Design system

- **Colors** — `tailwind.config.ts`: near-black base (`#0A0E17`), amber accent
  (`#F2A93B`), teal accent (`#5EEAD4`).
- **Type** — Space Grotesk (display), Inter (body), JetBrains Mono (labels/code),
  self-hosted via `@fontsource/*` (no external font requests).
- **Signature element** — the hero renders your intro as a mock IDE window
  (`manan.dev.ts`) with a blinking cursor, reflecting the "full-stack developer"
  subject rather than reusing a generic hero layout.

## Deploying

The project is a standard Next.js app — deploys as-is to Vercel, Netlify, or any
Node host:

```bash
vercel
```

## Notes

- Real profile photo: drop an image into `public/` and swap the initials avatar
  in `About.tsx` for an `<Image />` if you'd like a photo instead of the "MP" mark.
- Social links: update `linkedinUrl` in `lib/data.ts`; GitHub link is a placeholder
  `#` — point it at your GitHub profile when ready.
- "Available for new roles" pill in the hero — remove or edit in `Hero.tsx` once
  it no longer applies.
