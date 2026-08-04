# Manan Patel — Portfolio

A dark/light, developer-themed portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Structured after the reference "Ozlan" template (Hero → About → Skills → Expertise → Work → Live Projects → Resume → Competencies → Contact) but redesigned around a code-editor visual identity, built with real content from your CV, and animated with scroll-triggered motion throughout.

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

> If Turbopack ever panics on startup with a "task type" error, it's a corrupted dev cache — run `rm -rf .next` and restart.

## Project structure

```
app/
  layout.tsx            # root layout + metadata (title, OG/Twitter tags, fonts)
  page.tsx               # assembles all sections
  globals.css             # design tokens, fonts, base styles
  favicon.ico              # browser tab icon
  icon.png                  # modern browser tab icon (32×32)
  apple-icon.png              # iOS home screen icon (180×180)

components/
  Navbar.tsx               # sticky nav + mobile menu + resume download + theme toggle
  Hero.tsx                  # intro with the "code editor" signature element
  PhotoFrame.tsx             # profile photo with graceful fallback if none uploaded
  About.tsx                  # bio + stats card, scroll-revealed
  Skills.tsx                 # animated skill bars (own IntersectionObserver)
  Expertise.tsx               # 4 area-of-focus cards
  Projects.tsx                 # BAIT / REACH Media / Vehya / BYPT Hub case studies
  LiveProjects.tsx               # Milanam & Alap — live demo showcase
  Resume.tsx                      # education + experience timelines
  Competencies.tsx                 # core-competency grid
  TechStack.tsx                     # scrolling tech marquee
  CTA.tsx                            # contact call-to-action + details
  Footer.tsx
  ThemeProvider.tsx                  # light/dark theme context
  motion/
    reveal.tsx                        # reusable scroll-fade-in wrapper
    VideoPlayer.tsx                     # hover-preview video player w/ modal
  motion-primitives/
    text-effect.tsx                      # word/char/line reveal text
    text-roll.tsx                          # hover flip-text
    text-loop.tsx                            # rotating word loop

lib/
  data.ts                # ALL editable content lives here — profile, skills, projects,
                          # experience, education, competencies, liveProjects, nav

public/
  Manan_04_08_2026.pdf     # your CV, served for the "Download CV" buttons
  profile.jpg                # your photo (PhotoFrame falls back to a placeholder if missing)
```

## Editing content

Everything text-based — name, summary, skills, projects, experience, education,
contact info, and the two live-project showcases — lives in **`lib/data.ts`**.
Change it there and it updates everywhere it's used, no need to touch component files.

To swap the résumé PDF, replace `public/Manan_04_08_2026.pdf` with your own file
(keep the same filename, or update the `href` in `Navbar.tsx`, `Hero.tsx`, and `CTA.tsx`).

To swap your photo, drop an image at `public/profile.jpg` — `PhotoFrame.tsx` picks it
up automatically with no code change; it shows a placeholder card if the file's missing.

## Theme (light/dark toggle)

`ThemeProvider.tsx` provides a `useTheme()` hook consumed by the toggle button in
`Navbar.tsx`. Color tokens are defined as CSS variables (see `globals.css`) and mapped
into Tailwind through the v4 `@theme` layer, so every `bg-base`, `text-ink`, etc.
utility automatically resolves to the correct light or dark value — no per-component
light/dark branching needed.

> **Heads up:** `useTheme()` must be called from a component rendered inside
> `<ThemeProvider>` in `app/layout.tsx`. If you add a new top-level route or a
> component outside the normal page tree (e.g. a portal or a separate root layout),
> confirm it's still wrapped, or `useTheme()` will throw.

## Animation system

Two complementary approaches, used for different jobs:

- **`components/motion/reveal.tsx`** — the default for scroll-triggered fade/rise
  animation. Wrap any block in `<Reveal>...</Reveal>`, optionally with a `delay`
  prop to stagger siblings (`delay={i * 0.08}` for mapped lists like cards or
  timeline items). Used across About, Skills, Expertise, Projects, LiveProjects,
  Resume, Competencies, and CTA. Fires once when scrolled into view — not on mount.
- **`motion-primitives/*`** — used sparingly, only where text itself needs a
  character/word-level effect: the hero heading (`TextEffect`), the "HELLO" eyebrow
  hover flip (`TextRoll`), and the rotating "Open to work / immediate joining"
  status in the navbar (`TextLoop`). **Not used for justified body paragraphs** —
  splitting text per-word breaks `text-justify` by design (each word becomes its
  own atomic inline-block box), so justified copy uses plain text + `<Reveal>` instead.

## Live project showcase

`LiveProjects.tsx` + the `liveProjects` array in `lib/data.ts` power two case-study
cards for independently built, publicly deployed projects (Milanam — a video meeting
platform, and Alap — a real-time chat app), each with:

- Live demo + GitHub links
- A hover-preview video player (`components/motion/VideoPlayer.tsx`) — shows a
  static YouTube thumbnail by default, swaps in a live muted looping preview on
  hover, and opens a full modal player on click. Nothing from YouTube loads until
  a visitor actually hovers or clicks, to keep the page fast.
- Demo account credentials where applicable (Alap), so a recruiter can log in and
  test real-time features without signing up.

To add a new live project, add an entry to the `liveProjects` array with the same
shape as the existing two — `videoSrc` takes just the YouTube video ID (not the
full URL), and `videoThumbnail` should use the `hqdefault.jpg` YouTube thumbnail
path unless you've confirmed `maxresdefault.jpg` exists for that specific video.

## Design system

- **Colors** — defined as CSS variables in `globals.css` and mapped through
  Tailwind's `@theme` layer (`base`, `ink`, `amber`, `teal` tokens), so both themes
  share one set of utility classes. Amber accent `#F2A93B`, teal accent `#5EEAD4`
  (dark theme values — light theme uses adjusted counterparts).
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

## 👤 Author

**Manan Patel** — *Software Engineer | Full-Stack Web Developer*
*Node.js · React.js · TypeScript*

[LinkedIn](https://linkedin.com/in/manan-patel-dev) · manan.js.dev@gmail.com

## 📄 License

MIT — feel free to explore, fork, or reach out with questions.