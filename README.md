# Atom Content Studio — Website

Official website for [a-tom.](https://atomcontent.in), a creative content studio based in Hyderabad, India. Built for performance, dark/light theming, and smooth scroll-driven storytelling.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion 12 |
| Smooth scroll | Lenis |
| Icons | Lucide React |
| Theming | next-themes |

## Project Structure

```
src/
  app/              # App Router pages (/, /work, /work/[slug], /career, /news, /news/[slug])
  components/
    home/           # Homepage sections (Hero, HeadlineSection, NotableWorks, etc.)
    layout/         # Navbar, Footer, SmoothScroll, ThemeProvider
    ui/             # Shared UI primitives (LogoMarquee, ThemeToggle)
  data/             # Static content (works.ts, news.ts)
  hooks/            # Custom React hooks
  lib/              # Shared utilities (animations.ts)
public/
  clients/          # Client logo assets
  logos/            # Brand logos
  works/            # Work/portfolio media
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Key Pages

| Route | Description |
|---|---|
| `/` | Homepage — showreel, ecosystem overview, notable works, blog previews, FAQ, contact |
| `/work` | Full portfolio grid |
| `/work/[slug]` | Individual case study |
| `/career` | Careers / join the team |
| `/news` | Insights and blog |
| `/news/[slug]` | Individual article |

## Contact

hello@atomcontent.in — [atomcontent.in](https://atomcontent.in)
