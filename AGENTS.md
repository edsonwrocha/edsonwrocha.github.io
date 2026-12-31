# AGENTS.md

## Project Overview

- Personal developer portfolio for **Edson W. Rocha**.
- Built with **Hugo (`v0.174.0`)**, **Go Templates**, **Markdown**, **modern CSS**, and **minimal JavaScript**.
- Static site generation (`hugo --minify` outputs static assets to `public/`).
- Deployment targets: GitHub Pages, Cloudflare Pages, and Netlify.

## Source of Truth

- The original portfolio projects (`/workspace/edson-page` and `/workspace/portfolio`) are the sole sources of truth for professional information. (Ignore `/workspace/portfolio-static`.)
- Never invent professional experience, projects, qualifications, or skills.
- Never modify, delete, or overwrite `/workspace/edson-page` or `/workspace/portfolio`.
- Keep all portfolio content in Markdown (`content/`) whenever practical.

## Development Guidelines

- Implement the website incrementally.
- Work on one page or component at a time.
- **Do not implement future phases without explicit approval.**
- Prefer small, focused changes.
- Do not rewrite unrelated files.
- Reuse existing partials and layouts.
- Avoid unnecessary dependencies and JavaScript.
- Test changes using the Hugo development server (`hugo server --bind 0.0.0.0 --port 1313 --disableFastRender`) and verify static builds (`hugo --minify --printPathWarnings`).
- Inspect browser/HTML output when available.
- Fix issues before marking a phase complete.

## Architecture

Current directory structure in `/workspace/edsonwrocha.github.io`:

```text
edsonwrocha.github.io/
├── .github/
│   └── workflows/
│       └── hugo.yml              # GitHub Actions workflow building & deploying Hugo to GitHub Pages
├── .gitignore                    # Ignores /public/, /resources/_gen/, .hugo_build.lock
├── AGENTS.md                     # Persistent development guide & progress tracker
├── hugo.toml                     # Site config (locale = "en-US", menus, params, Goldmark markup)
├── assets/                       # Assets processed, minified, and fingerprinted via Hugo Pipes
│   ├── css/
│   │   ├── tokens.css            # Design tokens (colors, light/dark themes, typography, spacing)
│   │   └── main.css              # Reset, base styles, header/nav/footer, buttons, prose, grids
│   └── js/
│       └── main.js               # Progressive-enhancement JS (theme toggle & mobile menu)
├── content/
│   └── _index.md                 # Minimal Home stub (to be populated in Phase 2)
├── layouts/                      # Hugo v0.146+ modern layout conventions
│   ├── baseof.html               # Shared HTML5 shell, skip-link, Header, Main block, Footer
│   ├── home.html                 # Home template (stub shell in Phase 1; expanded in Phase 2)
│   ├── page.html                 # Default single-page template
│   ├── section.html              # Default section/list template
│   └── _partials/
│       ├── head.html             # Meta/OG tags, pre-paint theme init, Hugo Pipes CSS bundle
│       ├── header.html           # Sticky navigation bar + responsive mobile drawer
│       ├── footer.html           # Compact footer with GitHub, LinkedIn, Email links
│       ├── theme-toggle.html     # Accessible light/dark mode switch button
│       └── icon.html             # Reusable inline SVG icon partial
└── static/
    └── favicon.svg               # Custom minimalist chip monogram SVG favicon
```

## Design Guidelines

- **Visual Identity:** Editorial-technical minimalism tailored for an embedded systems, IoT, and backend software engineer. Clean hierarchy, balanced whitespace, hairline `1px solid var(--border)` dividers, and zero flashy gradients or heavy animations.
- **Typography:**
  - Body & headings: `'Inter'` with crisp system sans-serif fallbacks.
  - Metadata, dates, index markers, and tech tags: `'JetBrains Mono'` with system monospace fallbacks.
  - Fluid heading scale using `clamp()` in `assets/css/tokens.css`.
- **Color Palette (Light & Dark Themes):**
  - System preference detection (`prefers-color-scheme`) with manual toggle persisted in `localStorage` via a pre-paint inline script in `head.html`.
  - Light mode: `--bg: #fafaf8`, `--surface: #ffffff`, `--border: #e4e4de`, `--text: #171817`, `--accent: #2c6e43`.
  - Dark mode (`:root[data-theme='dark']`): `--bg: #0e100f`, `--surface: #141715`, `--border: #252a27`, `--text: #ecefe9`, `--accent: #76b984`.
- **Layout & Responsiveness:**
  - Centered `64rem` max container width (`--container-max`) and `44rem` reading measure (`--prose-max`).
  - Mobile-first responsive CSS Grid (`.grid-2`, `.grid-3`) and responsive navigation collapsing to a mobile drawer at `<= 760px`.
  - Keyboard accessible with `.skip-link`, `aria-current="page"`, `:focus-visible`, and `prefers-reduced-motion`.
- **Component Conventions:**
  - Reusable Go Template partials under `layouts/_partials/`.
  - Inline SVGs via `icon.html` (zero external icon libraries).
  - Pages render and navigate without client-side JavaScript.

## Development Roadmap

- [x] Phase 0 — Analyze the existing portfolio.
- [x] Phase 1 — Project setup and shared layout.
- [ ] Phase 2 — Home page.
- [ ] Phase 3 — About page.
- [ ] Phase 4 — Experience page.
- [ ] Phase 5 — Projects and individual project pages.
- [ ] Phase 6 — Skills page.
- [ ] Phase 7 — Contact page.
- [ ] Phase 8 — SEO, accessibility, testing and deployment.

## Current Progress

- **Current phase:** Phase 1 completed — awaiting approval to begin **Phase 2 (Home page)**.
- **Last completed task:** Added GitHub Actions deployment workflow (`.github/workflows/hugo.yml`) for GitHub Pages (`v0.174.0` pinned) so every push to `main` builds and publishes the live site to `https://edsonwrocha.github.io/`.
- **Current implementation status:**
  - Shared shell (header, navigation, theme toggle, mobile drawer, footer, typography, tokens) is complete and live on `http://localhost:1313/`.
  - `content/_index.md` currently holds a minimal Phase 1 verification stub; no other content sections exist yet.
- **Pending tasks:**
  - Obtain user approval for **Phase 2 — Home page**.
  - Implement Phase 2: populate `content/_index.md` with verified frontmatter (professional introduction, short background summary, main technical areas of expertise, selected projects preview/references, GitHub & LinkedIn CTAs) and build `layouts/home.html` + reusable section/card partials (`section-header.html`, `tag-list.html`).
- **Known issues:**
  - Nav links to `/about/`, `/experience/`, `/projects/`, `/skills/`, and `/contact/` will return 404 until their respective phases (Phases 3–7) are approved and implemented.
  - Missing source facts (employer company names, education, certifications, project repo URLs) remain scheduled for explicit Markdown placeholders in Phases 3–5.
- **Decisions already approved:**
  - Dedicated Hugo project (`v0.174.0`) in `/workspace/edsonwrocha.github.io`, incremental phase-by-phase workflow with explicit approval before each phase.
  - Hugo `v0.158+` modern config/template APIs (`locale = "en-US"`, `site.Language.Locale`, `layouts/baseof.html`, `layouts/_partials/`).
  - Approved Phase 1 design system (editorial-technical minimalism, Inter + JetBrains Mono, sage-green light/dark palette, Hugo Pipes asset bundling).
  - Approved public contact email `edsroch4@hotmail.com` in `hugo.toml` and Git author config (`edsonwrocha <edsroch4@hotmail.com>`).
- **Next recommended action:** Inspect the Phase 1 layout shell at `http://localhost:1313/` and reply to approve **Phase 2 — Home page**.

## Session Continuity

At the end of every development session:

1. Update the current progress.
2. Mark completed roadmap items.
3. Record important technical and design decisions.
4. Document unresolved issues.
5. Specify the exact next action.

At the beginning of every new session:

1. Read `AGENTS.md`.
2. Inspect the current project state.
3. Check the latest implementation against the documented progress.
4. Continue from the last completed task.
5. Never assume a task was completed just because it is marked as completed in the file; verify the actual code when necessary.
