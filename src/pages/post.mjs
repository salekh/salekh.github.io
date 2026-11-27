/**
 * Individual Essay Detail Page (/blog/[slug]/)
 *
 * - Single clean thin top reading progress bar (replaces old duplicate rainbow bars)
 * - Coral editorial article masthead with timezone-accurate date, reading time & tags
 * - Oat editorial reading canvas (max-width: 740px)
 * - Native Equator Lime (#C8FDAB) collapsible Gemini AI Overview callout (no neon purple/pink)
 * - Crisp Equator prev/next essay cards & Deep Earth footer
 */

import { renderShell } from './layout.mjs';
import {
  iconArrowLeft,
  renderCardHalfPill,
  renderTicketButton,
} from '../components/icons.mjs';

export function renderBlogPostPage(ctx, post) {
  const { helpers } = ctx;
  const { escapeHtml } = helpers;

  const tagsHtml = (post.tags || [])
    .map((t) => `<span class="chip chip--oat">${escapeHtml(t)}</span>`)
    .join('');

  const overviewBlock = post.aiOverviewHtml
    ? `<details class="ai-overview" open>
        <summary class="ai-overview__summary">
          <span class="ai-overview__title">
            <span class="earth-dot earth-dot--badge" aria-hidden="true"></span>
            <span>AI Overview · Editorial synopsis</span>
          </span>
          <span class="ai-overview__toggle-hint">Toggle summary</span>
        </summary>
        <div class="ai-overview__content">
          ${post.aiOverviewHtml}
          <p class="ai-overview__footnote">Summary generated with Gemini · Original essay follows below.</p>
        </div>
      </details>`
    : '';

  const newerCard = post.newerPost
    ? `<a class="eq-card pager-card" href="${escapeHtml(post.newerPost.url)}">
        <span class="pager-card__dir t-caption">← Newer essay</span>
        <span class="t-body-l" style="font-weight:500;">${escapeHtml(post.newerPost.title)}</span>
        ${renderCardHalfPill({ tone: 'coral', mode: 'link' })}
      </a>`
    : '<div></div>';

  const olderCard = post.olderPost
    ? `<a class="eq-card pager-card" href="${escapeHtml(post.olderPost.url)}">
        <span class="pager-card__dir t-caption">Older essay →</span>
        <span class="t-body-l" style="font-weight:500;">${escapeHtml(post.olderPost.title)}</span>
        ${renderCardHalfPill({ tone: 'coral', mode: 'link' })}
      </a>`
    : '<div></div>';

  const body = `
    <header class="band band--coral post-header" data-band-theme="coral">
      <div class="post-header__inner">
        <a class="post-back" href="/blog/">
          ${iconArrowLeft()}
          <span>All writing</span>
        </a>
        <h1 class="t-h2-med">${escapeHtml(post.title)}</h1>
        <div class="post-meta-row t-caption t-nums">
          <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.formattedDate)}</time>
          <span>·</span>
          <span>${escapeHtml(post.readingTime)}</span>
          <span>·</span>
          <span>${post.wordCount.toLocaleString('en-US')} words</span>
          ${tagsHtml ? `<div class="cap-card__tags" style="padding-top:0;">${tagsHtml}</div>` : ''}
        </div>
      </div>
    </header>

    <section class="band band--oat post-body-band" data-band-theme="oat">
      <article class="post-article">
        ${overviewBlock}

        <div class="prose">
          ${post.html}
        </div>

        <nav class="post-pager" aria-label="Adjacent essays">
          ${newerCard}
          ${olderCard}
        </nav>

        <div style="margin-top:40px;display:flex;justify-content:center;">
          ${renderTicketButton({
            label: 'Back to all essays',
            href: '/blog/',
            variant: 'earth',
            escapeHtml,
          })}
        </div>
      </article>
    </section>`;

  return renderShell(ctx, {
    title: post.title,
    description: post.excerpt,
    canonicalPath: post.url,
    activeNav: 'blog',
    defaultHeaderTheme: 'coral',
    showReadingProgress: true,
    body,
  });
}
