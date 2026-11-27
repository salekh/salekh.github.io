/**
 * Research & Publications Page (/publications/)
 *
 * Band Cadence:
 *   1. Coral (#FF9D69) — Editorial Hero with Google Scholar stats (7 Papers · 64+ Citations) & Sharp Ticket CTAs
 *   2. Oat   (#FCF8F0) — Filterable Publication Archive (by Venue / Topic / Year) with expandable Lime abstracts & restored PDF ticket CTAs
 *   3. Lime  (#C8FDAB) — Research Themes Spotlight with work-research-ontology.png
 *   4. Earth (#3E2002) — Monumental Footer
 */

import { renderShell } from './layout.mjs';
import {
  renderCardHalfPill,
  renderTicketButton,
} from '../components/icons.mjs';

export function renderPublicationsPage(ctx) {
  const { publications, helpers } = ctx;
  const { escapeHtml } = helpers;

  const isPeerReviewed = (pub) => pub.type !== 'Preprint';

  // Unique years and topics for clean filter pills
  const years = [...new Set(publications.items.map((p) => String(p.year)))].sort((a, b) => Number(b) - Number(a));
  const topics = [...new Set(publications.items.map((p) => p.topic))];

  const filterButtonsHtml = [
    `<button type="button" class="filter-pill" data-filter-value="all" aria-pressed="true">All (${publications.items.length})</button>`,
    `<button type="button" class="filter-pill" data-filter-value="peer-reviewed" aria-pressed="false">Peer-reviewed (${publications.items.filter(isPeerReviewed).length})</button>`,
    `<button type="button" class="filter-pill" data-filter-value="preprint" aria-pressed="false">arXiv preprints (${publications.items.filter((p) => !isPeerReviewed(p)).length})</button>`,
    ...years.map(
      (y) => `<button type="button" class="filter-pill t-nums" data-filter-value="year-${escapeHtml(y)}" aria-pressed="false">${escapeHtml(y)}</button>`
    ),
    ...topics.map(
      (topic) =>
        `<button type="button" class="filter-pill" data-filter-value="topic-${escapeHtml(topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}" aria-pressed="false">${escapeHtml(topic)}</button>`
    ),
  ].join('\n        ');

  const heroBand = `
    <section class="band band--coral subhero" data-band-theme="coral" aria-labelledby="pub-heading">
      <div class="subhero__copy">
        <h1 id="pub-heading" class="t-h1">${escapeHtml(publications.headline)}</h1>
        <div class="subhero__subtitle-row">
          <span class="earth-dot earth-dot--hero" aria-hidden="true"></span>
          <p class="t-body-l">${escapeHtml(publications.subtitle)}</p>
        </div>

        <div class="subhero__stats t-nums" aria-label="Google Scholar metrics">
          <span class="stat-pill">
            <span class="earth-dot earth-dot--badge" aria-hidden="true"></span>
            <span>${publications.stats.totalPapers} papers</span>
          </span>
          <span class="stat-pill">
            <span class="earth-dot earth-dot--badge" aria-hidden="true"></span>
            <span>${publications.stats.totalCitations}+ citations</span>
          </span>
          <span class="stat-pill stat-pill--oat">
            <span>${publications.stats.venues.map(escapeHtml).join(' · ')}</span>
          </span>
        </div>

        <div class="ticket-row">
          ${renderTicketButton({
            label: 'Google Scholar',
            href: publications.scholarUrl,
            variant: 'primary',
            external: true,
            escapeHtml,
          })}
          ${renderTicketButton({
            label: 'ResearchGate',
            href: publications.researchGateUrl,
            variant: 'secondary',
            external: true,
            escapeHtml,
          })}
        </div>
      </div>
    </section>`;

  const itemsHtml = publications.items
    .map((pub, idx) => {
      const peer = isPeerReviewed(pub);
      const panelId = `pub-panel-${pub.id}`;
      const isOpen = idx === 0;
      const topicSlug = pub.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const tokens = [
        peer ? 'peer-reviewed' : 'preprint',
        `year-${pub.year}`,
        `topic-${topicSlug}`,
      ].join('|');

      const actionButtons = [
        renderTicketButton({
          label: 'Publisher / Paper',
          href: pub.link,
          variant: 'earth',
          external: true,
          escapeHtml,
        }),
        pub.localPdf
          ? renderTicketButton({
              label: 'Paper PDF',
              href: pub.localPdf,
              variant: 'primary',
              escapeHtml,
            })
          : '',
        pub.slidesPdf
          ? renderTicketButton({
              label: 'Slides PDF',
              href: pub.slidesPdf,
              variant: 'primary',
              escapeHtml,
            })
          : '',
        pub.relatedPost
          ? renderTicketButton({
              label: 'Related essay',
              href: pub.relatedPost,
              variant: 'secondary',
              escapeHtml,
            })
          : '',
      ]
        .filter(Boolean)
        .join('\n          ');

      return `<article
          id="${escapeHtml(pub.id)}"
          class="eq-card pub-card${isOpen ? ' is-open' : ''}"
          data-expandable-card
          data-filter-item
          data-filter-tokens="${escapeHtml(tokens)}"
        >
          <div class="pub-card__top t-caption t-nums">
            <span class="chip ${peer ? 'chip--lime' : 'chip--coral'}">${escapeHtml(pub.shortVenue)}</span>
            <span class="chip chip--oat">${escapeHtml(pub.year)}</span>
            <span class="chip chip--oat">${escapeHtml(pub.topic)}</span>
            <span class="chip chip--oat">${pub.citations} citations</span>
          </div>

          <button
            type="button"
            class="pub-card__trigger"
            data-expand-trigger
            aria-expanded="${isOpen ? 'true' : 'false'}"
            aria-controls="${escapeHtml(panelId)}"
          >
            <h2 class="t-h4">${escapeHtml(pub.title)}</h2>
            <p class="pub-card__authors t-body-s"><em>${escapeHtml(pub.authors)}</em> — ${escapeHtml(pub.venue)}</p>
          </button>

          <div id="${escapeHtml(panelId)}" class="pub-card__panel">
            <div class="pub-card__panel-inner">
              <p class="pub-card__synopsis t-body-m">${escapeHtml(pub.synopsis)}</p>
            </div>
          </div>

          <div class="pub-card__actions">
            ${actionButtons}
          </div>

          ${renderCardHalfPill({ tone: 'lime', mode: 'toggle' })}
        </article>`;
    })
    .join('\n        ');

  const archiveBand = `
    <section
      class="band band--oat resume-band"
      id="archive"
      data-band-theme="oat"
      data-filter-container
      data-filter-noun="publications"
      aria-labelledby="archive-heading"
    >
      <div class="section-intro">
        <h2 id="archive-heading" class="t-h2-med">Published archive</h2>
        <p class="section-intro__sub t-body-l">Filter by venue, year, or research topic, and click any paper title to read the complete verified abstract.</p>
      </div>

      <div class="filter-bar">
        <div class="filter-pills" role="group" aria-label="Filter publications">
          ${filterButtonsHtml}
        </div>
        <div style="display:flex;align-items:center;gap:16px;">
          <p class="filter-status t-caption t-nums" data-filter-status aria-live="polite">
            Showing ${publications.items.length} of ${publications.items.length} publications
          </p>
          <button type="button" id="pub-toggle-all" class="filter-pill" data-state="closed">Expand all abstracts</button>
        </div>
      </div>

      <div class="pub-list">
        ${itemsHtml}
      </div>
    </section>`;

  const spotlightBand = `
    <section class="band band--lime pub-spotlight" data-band-theme="lime" aria-labelledby="themes-heading">
      <div class="pub-spotlight__grid">
        <img
          class="pub-spotlight__img"
          src="/images/generated/work-research-ontology.png"
          alt="Sculpted wood, cotton-rag paper, brass dividers, and tuning fork symbolizing ontology research and computational musicology"
          loading="lazy"
          decoding="async"
        >
        <div style="display:flex;flex-direction:column;gap:22px;">
          <h2 id="themes-heading" class="t-h2-med">From formal ontologies to acoustic signal models</h2>
          <p class="t-body-l">Across RWTH Aachen and IIIT Allahabad, this research explored how structured knowledge graphs, privacy-preserving personalization, and statistical signal processing turn messy real-world domains into auditable systems.</p>
          <p class="t-body-m" style="color:var(--color-earth-light);">The same thread continues today in enterprise Graph RAG on Spanner Graph and agentic AI architecture across DACH.</p>
          <div class="ticket-row">
            ${renderTicketButton({
              label: 'Explore 2025–2026 applied work',
              href: '/#work',
              variant: 'earth',
              escapeHtml,
            })}
            ${renderTicketButton({
              label: 'Read long-form essays',
              href: '/blog/',
              variant: 'primary',
              escapeHtml,
            })}
          </div>
        </div>
      </div>
    </section>`;

  return renderShell(ctx, {
    title: 'Publications',
    description: publications.subtitle,
    canonicalPath: '/publications/',
    activeNav: 'publications',
    defaultHeaderTheme: 'coral',
    body: [heroBand, archiveBand, spotlightBand].join('\n'),
  });
}
