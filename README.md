# Career Explorer

An interactive experience that helps students in **Grades 6–12** discover careers through
exploration instead of reading long articles. Built to feel like a premium product — visual,
smooth and genuinely enjoyable to browse.

<p align="center"><em>Don't read about careers. Explore them.</em></p>

## ✨ Features

- **Career Universe** — an interactive, living map of 17 interconnected career fields. Zoom, pan,
  and tap a field to reveal the careers orbiting it.
- **Rich career pages** — overview, day-to-day, skills, subjects, recommended stream, an animated
  Grade 6→career roadmap, salary progression, demand, industries, colleges, exams, certifications,
  competitions, projects, famous people and FAQs.
- **Intelligent search** — search by career, interest, subject, skill or industry with live,
  ranked suggestions (`⌘K` / `Ctrl+K` anywhere).
- **Smart filters** — filter by field, category, demand, remote-friendliness and sort by salary or
  demand, all with smooth animations.
- **Compare careers** — put up to four careers head-to-head across salary, demand, difficulty,
  work–life balance and years of study, with elegant charts.
- **AI Career Assistant** — describe what you enjoy in plain language and get personalised
  recommendations with clear reasons. Runs entirely on-device — private and instant.
- **Mobile-first & accessible** — responsive layouts, large touch targets, keyboard navigation and
  reduced-motion support.

## 🛠 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Framer Motion](https://www.framer.com/motion/) for animation
- Custom SVG visualisations (universe graph, charts, gauges) — no heavy chart libraries

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build && npm run start
```

## ☁️ Deploy on Vercel

This is a standard Next.js app. Push to GitHub and import the repo into
[Vercel](https://vercel.com/new) — no configuration or environment variables required.

## 🗂 Project Structure

```
app/                     Routes (landing, explore, careers, career/[slug], compare, assistant)
components/
  landing/               Landing-page sections
  universe/              Interactive Career Universe graph
  career/                Career-page building blocks (roadmap, FAQ, compare)
  compare/               Comparison view
  assistant/             AI assistant chat
  search/                Command-palette search
  ui/                    Shared primitives (cards, charts, reveal animations)
  layout/                Navbar & footer
lib/
  careers/               Career dataset, grouped by theme + helpers
  fields.ts              The 17 fields and their relationships
  search.ts              Search + on-device recommendation engine
  universe.ts            Layout maths for the universe graph
  types.ts               Domain types
```

## 📊 About the Data

Career information (salary ranges in ₹ lakhs, exams, colleges, roadmaps) is compiled for
educational guidance in the Indian context and structured so new careers and fields can be added
easily by editing the files under `lib/careers/`. Always verify specifics before making major
decisions.

---

Built for curious minds. 🚀
