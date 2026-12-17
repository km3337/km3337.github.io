# Portfolio Roadmap

_Last reviewed: 2026-12-06._

Action items from portfolio feedback (Oct 2026): the site lacks direction and offers too many services, the bio is out of date, and it should lead with case studies of specific projects and their results.

## 1. Positioning (do first — everything else depends on it)

- [x] Write a one-line statement of who I am and what I do (e.g. "Engineer and creative director building products and brands out of NYC"). Use it for the hero, the bio opening and the site description. *Done: "Design Engineer and Creative Director building products and brands in NYC." (`TAGLINE` in `src/app/constants.ts`), used in the hero and site metadata. Bio opening still pending (section 2).*
- [ ] Cut the services list (`src/app/about/page.tsx`) to 3 at most, or remove it. Move teaching, speaking and consulting to a single "also" line or the contact page.
- [ ] Cut the typing-header titles (`src/app/components/TypingHeader/TypingHeader.tsx`) to 2–3 that match the positioning; drop "Copy writer".
- [ ] Decide whether the Shop link stays in the main nav or moves to the footer / a case study.

## 2. Bio refresh

- [ ] Rewrite the about text for my current role and team, recent work, and what I'm open to.
- [ ] Write it in first person to match "Hey, I'm Kris!" (it's currently third person).
- [x] Update the description and Open Graph text in `src/app/layout.tsx` to the new one-liner.

## 3. Case studies

- [x] Set up a case study data model: slug, summary, role, team/collaborators, challenge, decisions, outcome/metrics, images.
- [x] Add a `/work/[slug]` route as a long-form template: hero image, short summary, process images, "why I chose X", results.
- [x] Write the first 2–3 case studies. *Shipped instead: Flatbush Tactics (live), Instant Ads and The Children (drafts). The ideas below are still open:*
  - [ ] **Bliss beanie** — product, the Dekopon editorial shoot, results (sell-through, press, repeat runs).
  - [ ] **MF DOOM tee** — design, launch and response. Needs new images (only the DOOMSDAY sticker is on the site now).
  - [ ] **Activations / events** — Canal Street Market pop-up, Cooper Hewitt, others.
- [ ] Gather proof for each: numbers, press, quotes, sell-out dates.

## 4. Eventbrite component case studies (later)

- [ ] List 3–5 components or features I built that I'm allowed to talk about publicly.
- [x] Confirm what's OK to share before starting (employer work). *Instant Ads approved by Eventbrite.*
- [ ] Publish the Instant Ads and The Children drafts (`draft: true` in `src/app/work/caseStudies.ts`); Instant Ads waits on its demo.
- [ ] Rebuild each as a live demo, on the case study page or in a sandbox.
- [ ] Blog-style format: the problem, a GIF or live demo, key decisions and tradeoffs, the outcome.
- [x] Reuse the `/work/[slug]` template with an `engineering` tag so it's one system, not two.

## 5. Home page structure

- [x] Make the hero chevron a link to `#work`: remove `pointer-events-none` from it in `src/app/components/HeroGrid/HeroGrid.tsx` and add an `id` to the target section.
- [x] Reorder the page: Hero → Selected Work (case study cards linking to `/work/...`) → Gallery.
- [ ] Rename "Gallery" to something like "Archive" or "Playground" so it reads as secondary.
- [x] Use bigger tiles for case studies, each with a one-line result (e.g. "Sold out in 48 hrs").

## 6. Smaller cleanups

- [ ] Add longer descriptions for the gallery cards I keep, or cut the weaker ones (24 cards is a lot next to case studies). Only the 4 Creative Direction cards have one now.
- [ ] Check mobile performance of the hero: it renders 1,600 tile components on a fully client-side home page.
