/**
 * Shared Equator Editorial HTML Layout Shell
 *
 * - Google Fonts DM Sans (400 & 500 only) + JetBrains Mono (400 for code blocks)
 * - Seamless band-matched sticky header with Oat -> Lime social pills
 * - Mobile Coral fixed header + full-viewport Coral drawer menu
 * - Monumental Deep Earth (#3E2002) Footer with giant Lime 'सं' monogram & Oat wordmark
 */

import {
  iconDownload,
  iconGitHub,
  iconLinkedIn,
  iconLocation,
  iconMail,
  iconRss,
  iconScholar,
  iconArrowUpRight,
} from '../components/icons.mjs';

export function renderShell(
  ctx,
  {
    title,
    description,
    canonicalPath = '/',
    activeNav = '',
    body,
    isHome = false,
    defaultHeaderTheme = 'coral',
    includeHalftone = false,
    showReadingProgress = false,
  }
) {
  const { site, currentYear, helpers } = ctx;
  const { escapeHtml, renderMonogram } = helpers;

  const fullTitle = title ? `${title} — ${site.name}` : site.title;
  const metaDesc = description || site.description;
  const baseUrl = site.url.replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}${canonicalPath}`;
  const ogImage = `${baseUrl}${site.portrait.src}`;

  const linkedin = site.social.find((s) => s.id === 'linkedin');
  const github = site.social.find((s) => s.id === 'github');
  const scholar = site.social.find((s) => s.id === 'scholar');
  const researchgate = site.social.find((s) => s.id === 'researchgate');

  const navLinks = site.nav
    .map((item) => {
      const href = isHome && item.href.startsWith('/#') ? item.href.slice(1) : item.href;
      const isCurrent = !isHome && item.id === activeNav;
      const sectionAttr = isHome && item.href.startsWith('/#') ? ` data-section-target="${escapeHtml(item.id)}"` : '';
      const ariaCurrent = isCurrent ? ' aria-current="page"' : '';
      return `<a class="site-nav__link" href="${escapeHtml(href)}"${ariaCurrent}${sectionAttr}>${escapeHtml(item.label)}</a>`;
    })
    .join('\n          ');

  const mobileNavLinks = site.nav
    .map((item) => {
      const href = isHome && item.href.startsWith('/#') ? item.href.slice(1) : item.href;
      const isCurrent = !isHome && item.id === activeNav;
      const ariaCurrent = isCurrent ? ' aria-current="page"' : '';
      return `<a class="mobile-drawer__link t-h2" href="${escapeHtml(href)}"${ariaCurrent}><span>${escapeHtml(item.label)}</span></a>`;
    })
    .join('\n      ');

  const bodyClass = isHome ? 'is-home' : 'is-subpage';
  const readingBarHtml = showReadingProgress
    ? `<div class="reading-progress" aria-hidden="true"><div class="reading-progress__bar" id="reading-progress-bar"></div></div>`
    : '';

  const halftoneScript = includeHalftone
    ? `\n  <script src="/scripts/halftone.js" defer></script>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(metaDesc)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta name="theme-color" content="#FF9D69">
  <meta property="og:type" content="${isHome ? 'website' : 'article'}">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(metaDesc)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(metaDesc)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(site.name)} — Writing" href="/rss.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..500;1,9..40,400..500&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles/equator.css">
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main-content">Skip to content</a>
  ${readingBarHtml}

  <header class="site-header" data-header-theme="${escapeHtml(defaultHeaderTheme)}" data-default-theme="${escapeHtml(defaultHeaderTheme)}">
    <a class="site-brand" href="/" aria-label="${escapeHtml(site.name)} — Home">
      ${renderMonogram({ className: 'site-brand__mark', decorative: true })}
      <span>${escapeHtml(site.name)}</span>
    </a>

    <div class="site-nav-group">
      <nav class="site-nav" aria-label="Primary">
        ${navLinks}
      </nav>
      <div class="site-header__actions">
        ${
          linkedin
            ? `<a class="header-pill" href="${escapeHtml(linkedin.href)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${iconLinkedIn()}<span class="header-pill__label">LinkedIn</span></a>`
            : ''
        }
        ${
          github
            ? `<a class="header-pill" href="${escapeHtml(github.href)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${iconGitHub()}<span class="header-pill__label">GitHub</span></a>`
            : ''
        }
      </div>
    </div>

    <button
      type="button"
      id="menu-toggle"
      class="menu-toggle"
      aria-label="Toggle navigation menu"
      aria-expanded="false"
      aria-controls="mobile-drawer"
    >
      <span class="menu-toggle__bars" aria-hidden="true">
        <span class="menu-toggle__bar"></span>
        <span class="menu-toggle__bar"></span>
        <span class="menu-toggle__bar"></span>
      </span>
    </button>
  </header>

  <div id="mobile-drawer" class="mobile-drawer" aria-hidden="true">
    <nav class="mobile-drawer__nav" aria-label="Mobile navigation">
      ${mobileNavLinks}
    </nav>
    <div class="mobile-drawer__footer">
      <p class="t-caption">${escapeHtml(site.footer.locationLine)}</p>
      <div class="mobile-drawer__pills">
        ${
          linkedin
            ? `<a class="header-pill" href="${escapeHtml(linkedin.href)}" target="_blank" rel="noopener noreferrer">${iconLinkedIn()}<span>LinkedIn</span></a>`
            : ''
        }
        ${
          github
            ? `<a class="header-pill" href="${escapeHtml(github.href)}" target="_blank" rel="noopener noreferrer">${iconGitHub()}<span>GitHub</span></a>`
            : ''
        }
        <a class="header-pill" href="mailto:${escapeHtml(site.email)}">${iconMail()}<span>Email</span></a>
      </div>
    </div>
  </div>

  <main id="main-content">
    ${body}
  </main>

  <footer class="site-footer" data-band-theme="earth">
    <div class="footer__grid">
      <div class="footer__emblem-cell">
        ${renderMonogram({ className: 'footer__monogram', decorative: true })}
      </div>

      <div class="footer__info-cell">
        <p class="footer__bio t-body-m">${escapeHtml(site.description)}</p>
        <ul class="footer__links t-body-s">
          <li>
            <span class="footer__link-item">${iconLocation()}<span>${escapeHtml(site.footer.locationLine)}</span></span>
          </li>
          <li>
            <a class="footer__link-item" href="mailto:${escapeHtml(site.email)}">${iconMail()}<span>${escapeHtml(site.email)}</span></a>
          </li>
          ${
            linkedin
              ? `<li><a class="footer__link-item" href="${escapeHtml(linkedin.href)}" target="_blank" rel="noopener noreferrer">${iconLinkedIn()}<span>LinkedIn</span></a></li>`
              : ''
          }
          ${
            github
              ? `<li><a class="footer__link-item" href="${escapeHtml(github.href)}" target="_blank" rel="noopener noreferrer">${iconGitHub()}<span>GitHub (${escapeHtml(github.handle)})</span></a></li>`
              : ''
          }
          ${
            scholar
              ? `<li><a class="footer__link-item" href="${escapeHtml(scholar.href)}" target="_blank" rel="noopener noreferrer">${iconScholar()}<span>Google Scholar</span></a></li>`
              : ''
          }
          ${
            researchgate
              ? `<li><a class="footer__link-item" href="${escapeHtml(researchgate.href)}" target="_blank" rel="noopener noreferrer">${iconArrowUpRight()}<span>ResearchGate</span></a></li>`
              : ''
          }
          <li>
            <a class="footer__link-item" href="${escapeHtml(site.resumePdf)}" download>${iconDownload()}<span>Resume PDF</span></a>
          </li>
          <li>
            <a class="footer__link-item" href="/rss.xml">${iconRss()}<span>RSS Feed</span></a>
          </li>
        </ul>
        <p class="footer__copyright t-body-s t-nums">© ${currentYear} ${escapeHtml(site.footer.copyrightHolder)}. All rights reserved.</p>
      </div>

      <div class="footer__wordmark-cell">
        <a class="footer__wordmark" href="/" aria-label="Back to top — ${escapeHtml(site.name)}">
          Sanchit<br>Alekh
        </a>
      </div>
    </div>

    <div class="footer__subfooter t-credits">
      <nav class="footer__subnav" aria-label="Footer routes">
        <a href="/#story">Story</a>
        <a href="/#work">Featured Work</a>
        <a href="/resume/">Resume</a>
        <a href="/publications/">Publications</a>
        <a href="/blog/">Writing</a>
        <a href="/rss.xml">RSS</a>
      </nav>
      <p>${escapeHtml(site.footer.note)}</p>
    </div>
  </footer>

  <script src="/scripts/equator.js" defer></script>${halftoneScript}
</body>
</html>
`;
}
