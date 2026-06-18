# Salman Iqbal Joyia — Portfolio

Cinematic AI Automation Engineer portfolio built with Next.js, React Three Fiber, GSAP, and Motion.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Three.js / React Three Fiber / Drei
- GSAP + @gsap/react
- Motion for React
- Lenis smooth scroll

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Project structure

```
src/
  app/              # Next.js App Router pages & layout
  components/
    hero/           # Cinematic hero (HeroIntro, PortraitStage, CinematicLayer)
    sections/       # About, Expertise, Projects, Lab, Stack, GitHub, Services, Contact
    ui/             # Reusable UI primitives
  data/             # Profile, projects, skills (real content only)
  hooks/            # usePrefersReducedMotion, useMouseParallax
public/
  images/salman-portrait.png
  projects/         # Project screenshots
```

## TODO

- Connect GitHub API for live repository cards and contribution stats
- Add real `githubUrl` / `liveUrl` to project entries when available
