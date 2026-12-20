# portfolio

Personal portfolio site for Bashir Sakka. React + TypeScript + Tailwind CSS v4, built with Vite. The design rules are in [CLAUDE.md](CLAUDE.md) and the design spec is in [DESIGN.md](DESIGN.md).

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:5180. `npm run build` type-checks and writes the static site to `dist/`.

## Structure

```
index.html                 Page shell, meta tags, fonts
src/content/*.json         All page content, edited from the admin panel
src/data.ts                Types for the content + helpers (nav links, section settings)
src/lib/icons.ts           Icon keys used by the content (links, skills)
public/admin/              Admin panel (Sveltia CMS) and its config.yml
src/index.css              Tailwind import + design tokens (@theme)
src/App.tsx                Section order
src/components/            Header, Hero, About, Experience, Stack, Projects, Contact, Footer
src/components/ui.tsx      Container, Section, Button, Placeholder helpers
public/                    Static files served as-is (favicon, resume PDF)
```

## Editing content (admin panel)

Open `/admin/` on the live site (or http://localhost:5180/admin/ in dev) and sign in with GitHub.
You can edit the profile, links, section order and headings, skills, stats, experience,
education and projects, and upload images. Each save is a commit to the `main` branch; the host rebuilds the
site from it in about a minute.

Sign-in options:
- **Sign in Using Access Token**: create a fine-grained GitHub token with *Contents: read and
  write* on this repo only, and paste it in. No setup needed.
- **Sign in with GitHub**: needs a small OAuth helper (e.g. sveltia-cms-auth on Cloudflare
  Workers); then add its URL as `base_url` under `backend` in `public/admin/config.yml`.
- **Work with Local Repository** (Chrome or Edge, on localhost): edits the files on disk, no commit.

To add a field or an icon, edit `public/admin/config.yml` (and `src/lib/icons.ts` for icons).

## Before publishing

Placeholders are marked "Still a placeholder" (`todo: true`) in the admin. Untick it once each one is filled in.

- [x] Add `public/Bashir-Sakka-Resume.pdf` (the Download resume button points here)
- [x] Replace `you@example.com` (admin → Profile)
- [x] Replace `YOUR-HANDLE` in the LinkedIn URL (admin → Links)
- [x] Fill in real roles and dates in `experience`
- [ ] Add a shipped outcome for Zinglow (admin → Experience)
- [ ] Fill in the projects and add case study pages (see DESIGN.md §4.2–4.3)
- [ ] Upload a portrait and a work photo (admin → Profile)
- [ ] Add an `og:image` and `og:url` once the site has a domain
- [ ] Run the checklist in DESIGN.md §6
