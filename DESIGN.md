# Portfolio Design: Comparison & Blended Spec

This document compares four Figma community templates against the rules in [CLAUDE.md](CLAUDE.md), then defines one blended design that takes the strongest parts of each.

> The templates were reviewed from zoomed-out views of the Figma canvas. Section structure and layout were clear; small body text was not readable. Colors and fonts below are our own choices, not copied values.

---

## 1. The four templates

| # | Template | Look | Sections (top → bottom) |
|---|----------|------|--------------------------|
| A | [Free Figma Portfolio Template](https://www.figma.com/design/ASaDKqBG3ZGuAc4ao9tqWQ/) | Dark purple, glowing gradients | Nav → avatar + tagline → "I'm a Software Engineer" intro → Work experience cards (2×2) → Stack icons row → 2 project blocks (alternating image/text, repo + live icons) → Contact text + links |
| B | [Personal Portfolio Template](https://www.figma.com/design/ZkcxF0x71PDCCT8T2iEj9w/) | Black/white bands, green buttons | Nav → name + photo + CTA → "Case Studies" (3 alternating image/text rows with tag + button) → Testimonials → Recent work → Contact form |
| C | [Personal website / Portfolio](https://www.figma.com/design/eSLNGIAxK5KCbW5g5a6Kv5/) | Dark with orange accent, large photo | Nav + "Hire Me" → "Hi I am / name / role", social icons, Hire Me + Download CV, stats row → Services grid → About + skill circles → Portfolio 3×3 thumbnails with filter tabs → Contact form. **Includes a mobile frame.** |
| D | [Personalfolio](https://www.figma.com/design/UeEtfSlBQJuZHPK8T0n0fS/) | Dark teal with lime accent, serif headings | Pill nav → "Welcome to my digital humble abode" → client logos → "Featured Case Studies" (4 cards with outcome bullets + "View case study") → Blog → Services → About page ("Where I've Been Employed") → CTA banner. **Has a case study detail page. Homepage/About frames are marked "Buy to edit" (paid).** |

## 2. Scored against CLAUDE.md

✅ meets · ⚠️ partly · ❌ misses

| Rule | A | B | C | D |
|------|---|---|---|---|
| Hero states role + stack plainly | ✅ | ⚠️ | ⚠️ | ❌ vague tagline |
| Hero links: GitHub, LinkedIn, email, resume | ⚠️ | ❌ | ✅ icons + CV button | ⚠️ |
| 2–4 featured projects, depth over quantity | ✅ 2 | ✅ 3 | ❌ 9 thumbnails | ✅ 4 |
| Room for a full case study | ⚠️ | ⚠️ | ❌ | ✅ detail page |
| Scannable experience | ✅ cards | ❌ testimonials | ⚠️ stats only | ✅ list |
| Zero-friction contact | ✅ links | ⚠️ form | ⚠️ form | ✅ CTA banner |
| Restrained visuals, fast load | ❌ heavy glow | ✅ | ⚠️ big photos | ⚠️ busy |
| Responsive design provided | ❌ | ❌ | ✅ mobile frame | ❌ |
| Built for software developers | ✅ | ⚠️ | ❌ designer | ❌ designer |

## 3. What we take from each

| From | Keep | Drop |
|------|------|------|
| **A** Free Template | The section order (role → experience → stack → projects → contact). Experience as compact cards. Repo + live-demo icon links on every project. Plain contact block with links instead of a form. | Glow orbs, gradient blobs, the "judges a book by its cover" tagline. |
| **B** Personal Portfolio | Alternating image/text rows for featured projects: wide, readable, one project per row. Clear tag label above each project title. | Testimonials (we use real experience instead), contact form, dated stock styling. |
| **C** Personal website | Hero layout: small greeting → name → **large role line** → social icons → two buttons (primary + "Download CV"). Sticky nav with one highlighted CTA. Its mobile frame as the reference for stacking order. | "Services" grid, skill-percentage circles, inflated stats ("80+ happy clients"), filtered thumbnail grid, large cut-out portrait. |
| **D** Personalfolio | Case study cards with 2–3 **outcome bullets** before the button. A **dedicated case study page** per project. "Where I've been employed" as a clean role/company/date list. Closing CTA banner. Serif display headings + clean sans body pairing. Pill-style nav. | Vague hero tagline, client-logo strip (unless real), blog and services sections, marquee ribbons, paid-only layouts (rebuild the idea, don't copy the file). |

## 4. The blended design

### 4.1 Page map

```
/                      Home (single scrolling page)
/projects/<slug>       Case study page (one per featured project)
/resume.pdf            Downloadable resume
```

### 4.2 Home — sections in order

1. **Nav** (sticky, pill style from D)
   Name/monogram on the left · Projects · Experience · Contact · highlighted **Resume** button on the right (from C). Collapses to a menu on mobile.

2. **Hero** (layout from C, content rules from CLAUDE.md)
   - Small line: `Hi, I'm`
   - Name
   - Large role line: **Full-Stack Developer** (or your actual title)
   - One sentence: what you build + for whom, e.g. *"I build web platforms and the backends behind them — Laravel, React, MySQL."*
   - Stack chips: 4–6 core tools only
   - Icon links: GitHub · LinkedIn · Email
   - Buttons: **View projects** (primary) · **Download CV** (secondary)
   - Optional small photo, not a full-height cut-out

3. **Featured projects** (2–4, rows from B, card content from D, links from A)
   Each row, alternating image side on desktop:
   - Tag: project type (e.g. `Full-stack app`, `Backend system`, `Interactive UI`)
   - Title
   - One-line problem statement
   - 2–3 outcome bullets
   - Stack chips
   - Links: **Read case study** · Live demo ↗ · Source ↗
   - Visual: real screenshot, or an architecture diagram for backend work

4. **Experience** (list from D, compactness from A)
   One line per role: Role · Company · Dates, with 1–2 bullets of shipped outcomes. Optional sub-list: open-source PRs / freelance clients.

5. **Stack** (icon row from A)
   A single row of grouped tools: Languages · Frameworks · Data · Infra. No percentage bars.

6. **Contact CTA** (banner from D, simplicity from A)
   One sentence + email shown in full with **Copy** and **mailto** buttons + GitHub/LinkedIn. No form.

7. **Footer**
   Name · year · same social links · "Built with …" link to this site's repo.

### 4.3 Case study page (structure from D, content from CLAUDE.md §2)

```
← Back to projects
Title · type tag · stack chips · [Live demo] [Source]
Hero image or architecture diagram

1. Problem & user        who it's for, the bottleneck it removes
2. Architecture          diagram + why this DB/framework/hosting, what was skipped
3. Hardest problem       one real failure mode and the fix
4. Result / proof        outcome, test credentials if gated, links again
Next project →
```

### 4.4 Visual system

| Token | Value | Source of idea |
|-------|-------|----------------|
| Background | Near-black `#0E1113` | A, C, D (all dark) |
| Surface | `#161A1D` cards, 1px border `#23292E` | D |
| Text | `#ECEFF1` primary, `#9AA4AB` secondary | high-contrast rule |
| Accent | One color only, e.g. lime `#B8F36B` or orange `#FF7A1A` | D / C |
| Display font | Serif (e.g. *Fraunces* or *Instrument Serif*) for H1/H2 | D |
| Body font | Sans (e.g. *Inter*), 16–18px, 1.6 line height | — |
| Code/chips | Mono (e.g. *JetBrains Mono*) for stack chips | — |
| Spacing | 8px scale; sections 96px desktop / 64px mobile | — |
| Max width | 1120px content, 720px for case study text | — |
| Radius | 12px cards, 999px pills/buttons | D |
| Motion | Fade/slide-in on scroll only, ≤200ms, respects `prefers-reduced-motion` | — (replaces A's glow) |

### 4.5 Responsive (reference: C's mobile frame)

- Hero: text first, photo below or removed.
- Project rows: image on top, text below; never side by side under 768px.
- Nav: logo + menu button; Resume button stays visible.
- Tap targets ≥ 44px; no horizontal scroll at 360px.

## 5. Explicitly left out

Testimonials, services grid, skill-percentage bars, inflated stats, client-logo strips, blog, filtered thumbnail galleries, contact forms, glow/shader backgrounds, marquee ribbons.

## 6. Pre-ship checklist

- [ ] Hero shows role + stack without scrolling at 1366×768 and 375×812
- [ ] GitHub, LinkedIn, email, resume links all work
- [ ] Every live demo and repo link opens (no 404s, no sleeping free-tier backends)
- [ ] Each featured project has a full case study page
- [ ] Lighthouse ≥ 90 for Performance and Accessibility
- [ ] Alt text on all images; full keyboard navigation; visible focus states
- [ ] No layout shift (images have width/height)
- [ ] Title, meta description and Open Graph image set
