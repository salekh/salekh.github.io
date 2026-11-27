/**
 * Writing / Blog Index Page (/blog/)
 *
 * Band Cadence:
 *   1. Coral (#FF9D69) — Editorial Writing Hero + Essay Count + RSS Ticket CTA
 *   2. Oat   (#FCF8F0) — Tag Filter Bar + Featured Lead Essay + 2-Column Equator Rising-Pill Essay Grid
 *   3. Earth (#3E2002) — Monumental Footer
 */

import { renderShell } from './layout.mjs';
import {
  renderCardHalfPill,
  renderTicketButton,
} from '../components/icons.mjs';

export function renderBlogIndexPage(ctx) {
  const { posts, helpers } = ctx;
  const { escapeHtml } = helpers;

  // Curate single-row high-signal editorial topics covering all 9 essays cleanly
  const CURATED_TOPICS = [
    'Privacy',
    'AI Ethics',
    'Robotics',
    'GDPR',
    'Music',
    'Optimization',
    'Smart Cities',
    'Research',
  ];
  const presentTags = new Set(posts.flatMap((p) => p.tags));
  const uniqueTags = CURATED_TOPICS.filter((t) => presentTags.has(t));

  const tagToSlug = (t) => `tag-${t.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  const earliestYear = posts[posts.length - 1]?.year || 2014;
  const latestYear = posts[0]?.year || 2018;

  const heroBand = `
    <section class="band band--coral subhero" data-band-theme="coral" aria-labelledby="blog-heading">
      <div class="subhero__copy">
        <h1 id="blog-heading" class="t-h1">Writing on AI, ethics, privacy &amp; craft</h1>
        <div class="subhero__subtitle-row">
          <span class="earth-dot earth-dot--hero" aria-hidden="true"></span>
          <p class="t-body-l">Long-form essays exploring responsible AI, GDPR and human privacy, computational musicology, optimization, and systems thinking.</p>
        </div>
        <div class="subhero__stats t-nums">
          <span class="stat-pill">
            <span class="earth-dot earth-dot--badge" aria-hidden="true"></span>
            <span>${posts.length} essays · ${earliestYear}–${latestYear}</span>
          </span>
          <span class="stat-pill stat-pill--oat">
            <span>Every essay includes an editorial AI Overview</span>
          </span>
        </div>
        <div class="ticket-row">
          ${renderTicketButton({
            label: 'Subscribe via RSS',
            href: '/rss.xml',
            variant: 'primary',
            escapeHtml,
          })}
          ${renderTicketButton({
            label: 'View research publications',
            href: '/publications/',
            variant: 'secondary',
            escapeHtml,
          })}
        </div>
      </div>
    </section>`;

  const filterButtonsHtml = [
    `<button type="button" class="filter-pill" data-filter-value="all" aria-pressed="true">All essays (${posts.length})</button>`,
    ...uniqueTags.map(
      (tag) =>
        `<button type="button" class="filter-pill" data-filter-value="${escapeHtml(tagToSlug(tag))}" aria-pressed="false">${escapeHtml(tag)}</button>`
    ),
  ].join('\n        ');

  const [leadPost, ...restPosts] = posts;

  const leadTokens = leadPost ? leadPost.tags.map(tagToSlug).join('|') : '';
  const leadCardHtml = leadPost
    ? `<a
        class="eq-card blog-featured"
        href="${escapeHtml(leadPost.url)}"
        data-filter-item
        data-filter-tokens="${escapeHtml(leadTokens)}"
      >
        <div class="blog-featured__left">
          <div class="essay-card__meta t-caption t-nums">
            <span class="chip chip--coral">Latest essay</span>
            <time datetime="${escapeHtml(leadPost.date)}">${escapeHtml(leadPost.formattedDate)}</time>
            <span>·</span>
            <span>${escapeHtml(leadPost.readingTime)}</span>
            ${leadPost.aiOverviewHtml ? `<span class="essay-card__ai"><span class="earth-dot earth-dot--mini" aria-hidden="true"></span>AI Overview</span>` : ''}
          </div>
          <h2 class="t-h3">${escapeHtml(leadPost.title)}</h2>
        </div>
        <div class="blog-featured__right">
          <p class="t-body-m" style="color:var(--color-earth-light);">${escapeHtml(leadPost.excerpt)}</p>
          <div class="essay-card__tags">
            ${leadPost.tags.map((t) => `<span class="chip chip--oat">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
        ${renderCardHalfPill({ tone: 'coral', mode: 'link' })}
      </a>`
    : '';

  const gridCardsHtml = restPosts
    .map((post) => {
      const tokens = post.tags.map(tagToSlug).join('|');
      const tagsHtml = post.tags.map((t) => `<span class="chip chip--oat">${escapeHtml(t)}</span>`).join('');
      return `<a
          class="eq-card essay-card"
          href="${escapeHtml(post.url)}"
          data-filter-item
          data-filter-tokens="${escapeHtml(tokens)}"
        >
          <div class="essay-card__meta t-caption t-nums">
            <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.formattedDate)}</time>
            <span>·</span>
            <span>${escapeHtml(post.readingTime)}</span>
            ${post.aiOverviewHtml ? `<span class="essay-card__ai"><span class="earth-dot earth-dot--mini" aria-hidden="true"></span>AI Overview</span>` : ''}
          </div>
          <h2 class="essay-card__title">${escapeHtml(post.title)}</h2>
          <p class="essay-card__excerpt t-body-s">${escapeHtml(post.excerpt)}</p>
          <div class="essay-card__tags">${tagsHtml}</div>
          ${renderCardHalfPill({ tone: 'coral', mode: 'link' })}
        </a>`;
    })
    .join('\n        ');

  const archiveBand = `
    <section
      class="band band--oat resume-band"
      data-band-theme="oat"
      data-filter-container
      data-filter-noun="essays"
      aria-label="Writing archive"
    >
      <div class="filter-bar">
        <div class="filter-pills" role="group" aria-label="Filter essays by topic">
          ${filterButtonsHtml}
        </div>
        <p class="filter-status t-caption t-nums" data-filter-status aria-live="polite">
          Showing ${posts.length} of ${posts.length} essays
        </p>
      </div>

      ${leadCardHtml}

      <div class="blog-grid">
        ${gridCardsHtml}
      </div>
    </section>`;

  return renderShell(ctx, {
    title: 'Writing',
    description: 'Essays by Sanchit Alekh on AI ethics, privacy, GDPR, optimization, urban mobility, and computational musicology.',
    canonicalPath: '/blog/',
    activeNav: 'blog',
    defaultHeaderTheme: 'coral',
    body: [heroBand, archiveBand].join('\n'),
  });
}
