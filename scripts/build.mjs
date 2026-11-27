#!/usr/bin/env node
/**
 * Zero-dependency Node 24 static site generator for sanchitalekh.in
 *
 * Pipeline:
 *   1. Clean ./out and copy ./public/ -> ./out/
 *   2. Resolve dynamic image overrides (e.g. public/images/portrait-featured.jpg)
 *      and graceful fallbacks if optional generated images are absent
 *   3. Load structured data from content/data/*.json
 *   4. Parse & render all Markdown essays from content/posts/*.md
 *   5. Render HTML routes via modular renderers in src/pages/*.mjs
 *   6. Generate sitemap.xml, robots.txt, and rss.xml
 *   7. Validate ZERO broken local asset/route links and ZERO leaked PII
 */

import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  calculateReadingTime,
  escapeHtml,
  formatDate,
  formatRfc822Date,
  generateExcerpt,
  parseFrontmatter,
  parseIsoDate,
  renderMarkdown,
} from './markdown.mjs';
import { renderMonogram } from '../src/components/monogram.mjs';
import { renderHomePage } from '../src/pages/home.mjs';
import { renderResumePage } from '../src/pages/resume.mjs';
import { renderPublicationsPage } from '../src/pages/publications.mjs';
import { renderBlogIndexPage } from '../src/pages/blog.mjs';
import { renderBlogPostPage } from '../src/pages/post.mjs';
import { renderNotFoundPage } from '../src/pages/notfound.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const CONTENT_DIR = path.join(ROOT_DIR, 'content');
const DATA_DIR = path.join(CONTENT_DIR, 'data');
const POSTS_DIR = path.join(CONTENT_DIR, 'posts');
const OUT_DIR = path.join(ROOT_DIR, 'out');

async function readJson(filename) {
  const fullPath = path.join(DATA_DIR, filename);
  const raw = await fs.readFile(fullPath, 'utf8');
  return JSON.parse(raw);
}

async function syncDir(src, dest, expectedFiles) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await syncDir(srcPath, destPath, expectedFiles);
    } else if (entry.isFile()) {
      expectedFiles.add(destPath);
      const srcStat = await fs.stat(srcPath);
      let needsCopy = true;
      if (existsSync(destPath)) {
        const destStat = await fs.stat(destPath);
        if (
          destStat.isFile() &&
          destStat.size === srcStat.size &&
          Math.abs(destStat.mtimeMs - srcStat.mtimeMs) < 1000
        ) {
          needsCopy = false;
        }
      }
      if (needsCopy) {
        await fs.copyFile(srcPath, destPath);
        await fs.utimes(destPath, srcStat.atime, srcStat.mtime);
      }
    }
  }
}

async function pruneStaleFiles(dir, expectedFiles) {
  if (!existsSync(dir)) return;
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await pruneStaleFiles(full, expectedFiles);
      const remaining = await fs.readdir(full);
      if (remaining.length === 0) {
        await fs.rmdir(full);
      }
    } else if (!expectedFiles.has(full)) {
      await fs.unlink(full);
    }
  }
}

async function writeRoute(relativeFilePath, content, expectedFiles) {
  const fullPath = path.join(OUT_DIR, relativeFilePath);
  expectedFiles.add(fullPath);
  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, content, 'utf8');
}

function publicAssetExists(webPath) {
  if (!webPath || !webPath.startsWith('/')) return false;
  const rel = webPath.replace(/^\/+/, '');
  return existsSync(path.join(OUT_DIR, rel));
}

function resolveImageWithFallback(primarySrc, fallbackSrc, warnings, label) {
  if (publicAssetExists(primarySrc)) {
    return { src: primarySrc, resolvedFrom: 'primary' };
  }
  if (fallbackSrc && publicAssetExists(fallbackSrc)) {
    warnings.push(`[asset-fallback] ${label}: "${primarySrc}" not found yet -> using "${fallbackSrc}"`);
    return { src: fallbackSrc, resolvedFrom: 'fallback' };
  }
  return { src: primarySrc, resolvedFrom: 'missing' };
}

function resolveSiteMedia(site, homepage, work) {
  const warnings = [];

  // 1. Portrait resolution:
  //    public/images/portrait-featured.jpg (user drop-in override)
  // -> public/images/generated/portrait-editorial.png (Nano Banana editorial default)
  // -> public/images/profile.jpg (original headshot fallback)
  let portraitSrc = site.portrait.fallbackSrc;
  let portraitSourceKind = 'fallback';
  if (publicAssetExists(site.portrait.overrideSrc)) {
    portraitSrc = site.portrait.overrideSrc;
    portraitSourceKind = 'override (portrait-featured.jpg)';
  } else if (publicAssetExists(site.portrait.defaultSrc)) {
    portraitSrc = site.portrait.defaultSrc;
    portraitSourceKind = 'generated (portrait-editorial.png)';
  } else {
    warnings.push(
      `[asset-fallback] site.portrait: "${site.portrait.defaultSrc}" not present yet -> using "${site.portrait.fallbackSrc}"`
    );
  }

  site.portrait.src = portraitSrc;
  site.portrait.sourceKind = portraitSourceKind;

  // 2. Chapters images
  if (homepage?.chapters?.items) {
    for (const ch of homepage.chapters.items) {
      if (ch.usePortrait) {
        ch.resolvedImage = portraitSrc;
      } else {
        const res = resolveImageWithFallback(
          ch.image,
          ch.fallbackImage || portraitSrc,
          warnings,
          `chapter.${ch.id}`
        );
        ch.resolvedImage = res.src;
      }
    }
  }

  // 3. Beyond Engineering stage & mountain images
  if (homepage?.beyondEngineering?.stageImage) {
    const img = homepage.beyondEngineering.stageImage;
    const res = resolveImageWithFallback(img.src, img.fallbackSrc, warnings, 'beyondEngineering.stageImage');
    img.resolvedSrc = res.src;
  }
  if (homepage?.beyondEngineering?.mountainImage) {
    const img = homepage.beyondEngineering.mountainImage;
    const res = resolveImageWithFallback(
      img.src,
      img.fallbackSrc || '/images/dig2.jpg',
      warnings,
      'beyondEngineering.mountainImage'
    );
    img.resolvedSrc = res.src;
  }

  // 4. Work cards images
  if (work?.items) {
    for (const item of work.items) {
      const res = resolveImageWithFallback(
        item.image,
        item.fallbackImage || portraitSrc,
        warnings,
        `work.${item.id}`
      );
      item.resolvedImage = res.src;
    }
  }

  return warnings;
}

async function loadPosts() {
  const entries = await fs.readdir(POSTS_DIR);
  const mdFiles = entries.filter((f) => f.endsWith('.md')).sort();
  const posts = [];

  for (const fileName of mdFiles) {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(POSTS_DIR, fileName);
    const raw = await fs.readFile(fullPath, 'utf8');
    const { data, content } = parseFrontmatter(raw);

    // Date from frontmatter or filename prefix YYYY-MM-DD-
    let isoDate = data.date;
    if (!isoDate) {
      const m = slug.match(/^(\d{4}-\d{2}-\d{2})-/);
      if (m) isoDate = m[1];
    }
    const parsedDate = parseIsoDate(isoDate);

    const readingTime = calculateReadingTime(content);
    const excerpt =
      typeof data.excerpt === 'string' && data.excerpt.trim().length > 0
        ? data.excerpt.trim()
        : generateExcerpt(content);

    const aiOverview = typeof data.aiOverview === 'string' ? data.aiOverview.trim() : '';
    const html = renderMarkdown(content);
    const aiOverviewHtml = aiOverview ? renderMarkdown(aiOverview) : '';

    posts.push({
      slug,
      url: `/blog/${slug}/`,
      title: String(data.title || slug),
      date: parsedDate.iso,
      year: parsedDate.year,
      formattedDate: formatDate(parsedDate.iso, 'long'),
      shortDate: formatDate(parsedDate.iso, 'short'),
      rfc822Date: formatRfc822Date(parsedDate.iso),
      tags: Array.isArray(data.tags) ? data.tags : [],
      excerpt,
      aiOverview,
      aiOverviewHtml,
      readingTime: readingTime.text,
      readingMinutes: readingTime.minutes,
      wordCount: readingTime.words,
      markdown: content,
      html,
    });
  }

  // Sort newest first by ISO date (tie-break by slug)
  posts.sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));

  // Attach chronological prev/next navigation pointers
  for (let i = 0; i < posts.length; i++) {
    posts[i].newerPost = i > 0 ? { slug: posts[i - 1].slug, title: posts[i - 1].title, url: posts[i - 1].url } : null;
    posts[i].olderPost = i < posts.length - 1 ? { slug: posts[i + 1].slug, title: posts[i + 1].title, url: posts[i + 1].url } : null;
  }

  return posts;
}

function escapeXml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function buildSitemapXml(site, posts, buildDateIso) {
  const base = site.url.replace(/\/+$/, '');
  const staticRoutes = [
    { path: '/', lastmod: buildDateIso, priority: '1.0' },
    { path: '/resume/', lastmod: buildDateIso, priority: '0.9' },
    { path: '/publications/', lastmod: buildDateIso, priority: '0.9' },
    { path: '/blog/', lastmod: posts[0]?.date || buildDateIso, priority: '0.9' },
  ];
  const postRoutes = posts.map((post) => ({
    path: post.url,
    lastmod: post.date,
    priority: '0.7',
  }));

  const urls = [...staticRoutes, ...postRoutes]
    .map(
      (r) => `  <url>
    <loc>${escapeXml(`${base}${r.path}`)}</loc>
    <lastmod>${escapeXml(r.lastmod)}</lastmod>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobotsTxt(site) {
  const base = site.url.replace(/\/+$/, '');
  return `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`;
}

function buildRssXml(site, posts) {
  const base = site.url.replace(/\/+$/, '');
  const lastBuildDate = posts[0]?.rfc822Date || new Date().toUTCString();

  const items = posts
    .map((post) => {
      const link = `${base}${post.url}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${escapeXml(post.rfc822Date)}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)} — Writing</title>
    <link>${escapeXml(base)}/blog/</link>
    <description>${escapeXml(site.description)}</description>
    <language>en</language>
    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>
    <atom:link href="${escapeXml(base)}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}

async function collectHtmlFiles(dir) {
  const out = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await collectHtmlFiles(full)));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

/**
 * Validate every generated HTML file for:
 *  1. Zero missing local href/src targets in ./out
 *  2. Zero legacy broken links (../images/, ../documents/, http://sanchitalekh.in/)
 *  3. Zero leaked personal PII (street address, phone number, reference emails)
 */
async function validateBuildOutput(site) {
  const htmlFiles = await collectHtmlFiles(OUT_DIR);
  const errors = [];
  let checkedRefs = 0;

  const allowedEmails = new Set([String(site?.email || '').toLowerCase()].filter(Boolean));
  const piiPatterns = [
    { label: 'street address', re: /\b[A-Za-zÄÖÜäöüß-]+(?:str\.|straße|strasse)\s+\d+/i },
    { label: 'personal phone', re: /\+49[- ]?1[567]\d[- ]?\d{4,}/ },
  ];
  const emailRe = /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g;

  const attrRe = /\b(?:href|src)=["']([^"']+)["']/gi;

  for (const htmlFile of htmlFiles) {
    const relPage = path.relative(OUT_DIR, htmlFile);
    const html = await fs.readFile(htmlFile, 'utf8');

    // Privacy check
    for (const p of piiPatterns) {
      if (p.re.test(html)) {
        errors.push(`[privacy] Detected ${p.label} in ${relPage}`);
      }
    }
    for (const emailMatch of html.matchAll(emailRe)) {
      const found = emailMatch[0].toLowerCase();
      if (!allowedEmails.has(found)) {
        errors.push(`[privacy] Detected unexpected email "${found}" in ${relPage}`);
      }
    }

    // Legacy broken URL check
    if (/http:\/\/sanchitalekh\.in\/documents\//i.test(html)) {
      errors.push(`[legacy-link] Found unmigrated http://sanchitalekh.in/documents/ link in ${relPage}`);
    }

    // Local link & asset resolution check
    for (const match of html.matchAll(attrRe)) {
      const rawTarget = match[1].trim();
      if (
        !rawTarget ||
        rawTarget.startsWith('#') ||
        rawTarget.startsWith('http://') ||
        rawTarget.startsWith('https://') ||
        rawTarget.startsWith('mailto:') ||
        rawTarget.startsWith('tel:') ||
        rawTarget.startsWith('data:') ||
        rawTarget.startsWith('javascript:')
      ) {
        continue;
      }

      checkedRefs++;
      const cleanPath = rawTarget.split('#')[0].split('?')[0];
      if (!cleanPath) continue;

      let candidate;
      if (cleanPath.startsWith('/')) {
        candidate = path.join(OUT_DIR, cleanPath.replace(/^\/+/, ''));
      } else {
        candidate = path.resolve(path.dirname(htmlFile), cleanPath);
      }

      const existsAsFile = existsSync(candidate) && (await fs.stat(candidate)).isFile();
      const existsAsDirIndex = existsSync(path.join(candidate, 'index.html'));
      const existsWithHtmlExt = existsSync(`${candidate}.html`);

      if (!existsAsFile && !existsAsDirIndex && !existsWithHtmlExt) {
        errors.push(`[missing-target] ${relPage} references "${rawTarget}" (not found in out/)`);
      }
    }
  }

  return { htmlFilesCount: htmlFiles.length, checkedRefs, errors };
}

async function build() {
  const startMs = Date.now();
  const forceClean = process.argv.includes('--clean');
  const expectedFiles = new Set();

  // 1. Sync public/ -> out/ (incremental by default; pass --clean for fresh wipe)
  if (forceClean) {
    await fs.rm(OUT_DIR, { recursive: true, force: true });
  }
  await syncDir(PUBLIC_DIR, OUT_DIR, expectedFiles);

  // 2. Load data & posts
  const [site, homepage, work, resume, publications, posts] = await Promise.all([
    readJson('site.json'),
    readJson('homepage.json'),
    readJson('work.json'),
    readJson('resume.json'),
    readJson('publications.json'),
    loadPosts(),
  ]);

  // 3. Resolve portrait override and generated image fallbacks
  const warnings = resolveSiteMedia(site, homepage, work);

  const now = new Date();
  const buildDate = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}-${String(now.getUTCDate()).padStart(2, '0')}`;
  const currentYear = now.getUTCFullYear();

  const ctx = {
    site,
    homepage,
    work,
    resume,
    publications,
    posts,
    buildDate,
    currentYear,
    helpers: {
      escapeHtml,
      formatDate,
      renderMonogram,
    },
  };

  // 4. Render all routes
  await writeRoute('index.html', renderHomePage(ctx), expectedFiles);
  await writeRoute('resume/index.html', renderResumePage(ctx), expectedFiles);
  await writeRoute('publications/index.html', renderPublicationsPage(ctx), expectedFiles);
  await writeRoute('blog/index.html', renderBlogIndexPage(ctx), expectedFiles);

  for (const post of posts) {
    await writeRoute(`blog/${post.slug}/index.html`, renderBlogPostPage(ctx, post), expectedFiles);
  }

  await writeRoute('404.html', renderNotFoundPage(ctx), expectedFiles);

  // 5. Render sitemap, robots, RSS
  await writeRoute('sitemap.xml', buildSitemapXml(site, posts, buildDate), expectedFiles);
  await writeRoute('robots.txt', buildRobotsTxt(site), expectedFiles);
  await writeRoute('rss.xml', buildRssXml(site, posts), expectedFiles);

  // 6. Prune any stale files no longer in public/ or generated routes
  await pruneStaleFiles(OUT_DIR, expectedFiles);

  // 7. Validate output
  const validation = await validateBuildOutput(site);

  for (const w of warnings) {
    console.warn(w);
  }

  if (validation.errors.length > 0) {
    console.error('\nBuild validation FAILED:');
    for (const err of validation.errors) {
      console.error(`  - ${err}`);
    }
    process.exitCode = 1;
    return;
  }

  const elapsed = Date.now() - startMs;
  console.log(
    `Built sanchitalekh.in in ${elapsed}ms -> ./out\n` +
      `  HTML pages: ${validation.htmlFilesCount} (including ${posts.length} blog posts)\n` +
      `  Local links & assets verified: ${validation.checkedRefs} (0 missing)\n` +
      `  Active portrait: ${site.portrait.src} [${site.portrait.sourceKind}]\n` +
      `  Feeds: /sitemap.xml, /robots.txt, /rss.xml`
  );
}

build().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
