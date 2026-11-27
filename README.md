# sanchitalekh.in

Personal website and editorial portfolio of **Sanchit Alekh** — Customer Engineer (AI & Machine Learning) at Google in Munich, researcher, writer, and Hindustani classical vocalist.

Built as a **zero-dependency Node 24 static site** deploying directly to GitHub Pages (`salekh/salekh.github.io` → `https://sanchitalekh.in`).

---

## Architecture

```text
├── content/
│   ├── data/                  # Structured site, homepage, work, resume & publication JSONs
│   │   ├── site.json
│   │   ├── homepage.json
│   │   ├── work.json
│   │   ├── resume.json
│   │   └── publications.json
│   └── posts/                 # Markdown essays with YAML frontmatter (YYYY-MM-DD-slug.md)
├── public/
│   ├── CNAME                  # sanchitalekh.in
│   ├── .nojekyll              # Bypass GitHub Pages Jekyll processing
│   ├── favicon.svg            # Adaptive Equator SVG monogram ("सं")
│   ├── documents/             # Resume PDF & restored research papers/slides
│   └── images/                # Portraits, restored legacy photos & generated editorial imagery
├── scripts/
│   ├── build.mjs              # Static site generator + strict link/asset/privacy validator
│   ├── markdown.mjs           # Pure ESM YAML frontmatter, Markdown, date & excerpt utilities
│   └── serve.mjs              # Local zero-dependency HTTP preview server
├── src/
│   ├── components/
│   │   └── monogram.mjs       # Exact geometric inline SVG for the Devanagari "सं" mark
│   └── pages/                 # Modular route renderers (home, resume, publications, blog, post, 404)
├── .github/workflows/
│   └── deploy.yml             # GitHub Pages Actions workflow (master & main, Node 24)
└── out/                       # Generated static output (gitignored)
```

---

## Local Build & Preview

Requires **Node.js 22+** (tested on **Node 24**). No `npm install` or external packages are needed.

```bash
# Build static site into ./out (also validates all internal routes, local assets & privacy rules)
node scripts/build.mjs

# Preview ./out locally at http://127.0.0.1:4173
node scripts/serve.mjs

# Optional custom port
node scripts/serve.mjs --port=8080
```

---

## Swapping in Your Featured Portrait (`72dpi_mgo-media_NIC_6608.jpg`)

The build script supports a zero-code portrait override. To replace the default editorial portrait with `72dpi_mgo-media_NIC_6608.jpg` (or any newer portrait photo):

1. Copy your photo to `public/images/portrait-featured.jpg`:
   ```bash
   cp /path/to/72dpi_mgo-media_NIC_6608.jpg public/images/portrait-featured.jpg
   ```
2. Rebuild:
   ```bash
   node scripts/build.mjs
   ```

Resolution priority in `scripts/build.mjs`:
1. `public/images/portrait-featured.jpg` *(manual drop-in override — takes precedence automatically)*
2. `public/images/generated/portrait-editorial.png` *(default harmonized editorial portrait)*
3. `public/images/profile.jpg` *(original studio portrait fallback)*

---

## Adding a New Blog Post

1. Create a Markdown file in `content/posts/` named `YYYY-MM-DD-your-slug.md`:
   ```markdown
   ---
   layout: post
   title: Your Essay Title
   date: 2026-12-01
   tags:
     - AI
     - Architecture
   excerpt: >-
     One- or two-sentence editorial summary shown on cards and in RSS.
   aiOverview: >-
     Optional concise AI overview rendered above the essay body.
   ---

   Write your essay here using standard Markdown.
   ```
2. Place any post-specific images in `public/images/` and PDFs in `public/documents/`, referencing them with root-relative paths (`/images/...`, `/documents/...`).
3. Run `node scripts/build.mjs`. Dates are parsed purely as calendar dates (timezone-safe, no UTC off-by-one shift), reading time and excerpts are computed automatically, and `/blog/`, `/blog/<slug>/`, `/sitemap.xml`, and `/rss.xml` update automatically.

---

## Deploying to GitHub Pages (`salekh/salekh.github.io`)

1. Copy or commit this repository to `https://github.com/salekh/salekh.github.io` on the `master` (or `main`) branch.
2. In GitHub Repository **Settings → Pages**:
   - Set **Source** to **GitHub Actions**.
   - Confirm **Custom domain** is `sanchitalekh.in` (backed by `public/CNAME`) with **Enforce HTTPS** enabled.
3. Every push to `master` or `main` (or manual `workflow_dispatch`) triggers `.github/workflows/deploy.yml`, which sets up Node 24, runs `node scripts/build.mjs`, uploads `./out`, and deploys directly to GitHub Pages.
