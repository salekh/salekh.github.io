/**
 * Homepage Renderer — Full The Equator Company Chromatic Monograph
 *
 * Band Cadence:
 *   1. Coral (#FF9D69)  — Sticky Splash ('सं' mark) + Hero + Halftone Constellation Canvas
 *   2. Oat   (#FCF8F0)  — Staggered Story Manifesto + Institution Marks + Impact Metrics
 *   3. Lime  (#C8FDAB)  — 5-Pillar Sticky Deck with pure-white geometric SVG emblems & 1/5 counter
 *   4. Oat   (#FCF8F0)  — Capabilities Grid (White -> Coral Double-Hemisphere cards)
 *   5. Oat   (#FCF8F0)  — Featured Work & Speaking Carousel (Photo -> Lime Double-Hemisphere) + Marquee
 *   6. Coral (#FF9D69)  — Interactive Chapters Stage (Halftone ghost + crisp 3:4 Portrait + Roster)
 *   7. Oat   (#FCF8F0)  — Beyond Engineering (Music & Mountains) + Selected Writing + Halftone Cloud CTA
 *   8. Earth (#3E2002)  — Monumental Footer (rendered by layout.mjs)
 */

import { renderShell } from './layout.mjs';
import {
  iconArrowLeft,
  iconArrowRight,
  iconArrowUpRight,
  renderCardHalfPill,
  renderPillarEmblem,
  renderStoryInstitutionMarks,
  renderTicketButton,
} from '../components/icons.mjs';

function splitIntoTwoColumns(text) {
  const sentences = String(text ?? '')
    .trim()
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean);
  if (sentences.length <= 1) {
    return [text, ''];
  }
  const mid = Math.ceil(sentences.length / 2);
  return [sentences.slice(0, mid).join(' '), sentences.slice(mid).join(' ')];
}

const PILLAR_COMPANION_NOTES = {
  architecture:
    'From Vertex AI, GKE, and Cloud Run to observable multi-region production architectures built with clean infrastructure-as-code.',
  graph:
    'Featured at Google Cloud Summit DACH 2026 in Frankfurt — pairing Spanner Graph traversal with hybrid vector search and traceable citations.',
  rigor:
    'Rooted in peer-reviewed ontology, privacy, and signal-processing research across RWTH Aachen, Springer, IEEE Xplore, and arXiv.',
  community:
    'Shared openly through repositories on GitHub (@salekh), the open-source SWE in the Age of AI book, and live Munich AI forums.',
  raga:
    'From singing ragas on stage at Theater Aachen during Indischer Abend to quiet mornings along Bavarian Alpine ridgelines.',
};

function renderPillarColumns(pillar) {
  const companion = PILLAR_COMPANION_NOTES[pillar.motif];
  if (companion) {
    return [pillar.description, companion];
  }
  return splitIntoTwoColumns(pillar.description);
}

export function renderHomePage(ctx) {
  const { site, homepage, work, publications, posts, helpers } = ctx;
  const { escapeHtml, renderMonogram } = helpers;

  const linkedinHref = site.social.find((s) => s.id === 'linkedin')?.href || '/resume/';
  const stageImageSrc = homepage.beyondEngineering.stageImage.resolvedSrc;
  const mountainImageSrc = homepage.beyondEngineering.mountainImage.resolvedSrc;

  /* ------------------------------------------------------------------------
     Band 1: Coral Splash + Hero
     ------------------------------------------------------------------------ */
  const pillarsLineHtml = site.pillarsLine
    .map((word) => `<span>${escapeHtml(word)}</span>`)
    .join('<span class="earth-dot earth-dot--mini" aria-hidden="true"></span>');

  const openingBand = `
    <div class="home-opening" data-band-theme="coral">
      <section class="splash" id="splash" aria-label="Introduction">
        <div class="splash__stage">
          <div class="splash__mark-wrap">
            ${renderMonogram({ className: 'splash__monogram', decorative: false, label: 'Sanchit Alekh geometric Devanagari monogram सं' })}
          </div>
          <p class="splash__meta t-body-s">${escapeHtml(homepage.splash.caption)}</p>
        </div>
        <a class="splash__scroll t-body-s" href="#hero">
          <span class="splash__scroll-cue" aria-hidden="true"></span>
          <span>Scroll to explore</span>
        </a>
      </section>

      <section class="hero" id="hero" aria-labelledby="hero-heading">
        <div class="hero__canvas-wrap" aria-hidden="true">
          <canvas id="hero-halftone-canvas" class="hero__canvas"></canvas>
        </div>

        <div class="hero__top">
          <p class="hero__eyebrow t-body-s">
            <span class="earth-dot earth-dot--badge" aria-hidden="true"></span>
            <span>${escapeHtml(homepage.hero.eyebrow)}</span>
          </p>
          <p class="hero__pillars-line t-caption" aria-label="Themes: Cloud, AI, Music, Mountains">
            ${pillarsLineHtml}
          </p>
        </div>

        <div class="hero__main">
          <h1 id="hero-heading" class="hero__title">${escapeHtml(homepage.hero.headline)}</h1>
        </div>

        <div class="hero__bottom">
          <div class="hero__subtitle-row">
            <span class="earth-dot earth-dot--hero" aria-hidden="true"></span>
            <p class="t-body-l">${escapeHtml(homepage.hero.subtitle)}</p>
          </div>
          <div class="ticket-row">
            ${renderTicketButton({
              label: homepage.hero.primaryCta.label,
              href: homepage.hero.primaryCta.href,
              variant: 'primary',
              escapeHtml,
            })}
            ${renderTicketButton({
              label: homepage.hero.secondaryCta.label,
              href: homepage.hero.secondaryCta.href,
              variant: 'secondary',
              escapeHtml,
            })}
          </div>
        </div>
      </section>
    </div>`;

  /* ------------------------------------------------------------------------
     Band 2: Oat Story Manifesto
     ------------------------------------------------------------------------ */
  const storyParagraphsHtml = homepage.story.paragraphs
    .map((p, idx) => {
      const indentClass = idx % 2 === 1 ? ' is-indented' : '';
      return `<p class="story__block story__prose${indentClass}" data-reveal>${escapeHtml(p)}</p>`;
    })
    .join('\n        ');

  const metricsHtml = homepage.story.metrics
    .map(
      (m) => `<div class="story__metric">
          <span class="story__metric-value t-nums">${escapeHtml(m.value)}</span>
          <span class="story__metric-label t-caption">${escapeHtml(m.label)}</span>
        </div>`
    )
    .join('\n        ');

  const storyBand = `
    <section class="band band--oat story-band" id="story" data-band-theme="oat" aria-labelledby="story-heading">
      <div class="story__container">
        <h2 id="story-heading" class="story__block t-h2" data-reveal>${escapeHtml(homepage.story.heading)}</h2>
        <p class="story__block t-h3 is-indented" data-reveal>${escapeHtml(homepage.story.lead)}</p>

        ${renderStoryInstitutionMarks()}

        ${storyParagraphsHtml}

        <div class="story__metrics" aria-label="Career overview">
          ${metricsHtml}
        </div>

        <div class="story__footer">
          <p class="t-h4 story__signature">“${escapeHtml(site.motto.quote)}”</p>
          ${renderTicketButton({
            label: homepage.story.cta.label,
            href: homepage.story.cta.href,
            variant: 'earth',
            escapeHtml,
          })}
        </div>
      </div>
    </section>`;

  /* ------------------------------------------------------------------------
     Band 3: Lime 5-Pillar Sticky Deck (#C8FDAB)
     ------------------------------------------------------------------------ */
  const pillarsSlidesHtml = homepage.pillars.items
    .map((pillar, idx) => {
      const [col1, col2] = renderPillarColumns(pillar);
      return `<article class="pillar-slide${idx === 0 ? ' is-active' : ''}" data-pillar-index="${idx}">
          <div class="pillar-slide__emblem">
            <div class="pillar-slide__header-mobile">
              ${renderPillarEmblem(pillar.motif)}
              <span class="pillar-slide__mobile-index t-nums">${idx + 1}/${homepage.pillars.items.length}</span>
            </div>
          </div>
          <div class="pillar-slide__content">
            <h3 class="pillar-slide__title">${escapeHtml(pillar.title)}</h3>
            <div class="pillar-slide__body t-body-m">
              <p class="pillar-slide__col">${escapeHtml(col1)}</p>
              ${col2 ? `<p class="pillar-slide__col pillar-slide__col--secondary">${escapeHtml(col2)}</p>` : ''}
            </div>
          </div>
        </article>`;
    })
    .join('\n        ');

  const pillarDotsHtml = homepage.pillars.items
    .map(
      (pillar, idx) =>
        `<button type="button" class="pillars__dot${idx === 0 ? ' is-active' : ''}" aria-label="Jump to principle ${idx + 1}: ${escapeHtml(pillar.title)}" aria-current="${idx === 0 ? 'true' : 'false'}"></button>`
    )
    .join('');

  const pillarsBand = `
    <section class="band band--lime pillars-band" id="pillars" data-band-theme="lime" aria-labelledby="pillars-heading">
      <div class="pillars__header">
        <h2 id="pillars-heading" class="t-body-l">${escapeHtml(homepage.pillars.heading)}</h2>
        <div class="pillars__sticky-bar" aria-label="Current principle">
          <span id="pillars-counter" class="pillars__counter t-nums">1/${homepage.pillars.items.length}</span>
          <div class="pillars__dots">${pillarDotsHtml}</div>
        </div>
      </div>
      <div class="pillars__layout">
        <div class="pillars__slides">
          ${pillarsSlidesHtml}
        </div>
      </div>
    </section>`;

  /* ------------------------------------------------------------------------
     Band 4: Oat Capabilities Grid (White -> Coral Double-Hemisphere)
     ------------------------------------------------------------------------ */
  const capabilitiesCardsHtml = homepage.capabilities.items
    .map((cap) => {
      const panelId = `cap-panel-${cap.id}`;
      const tagsHtml = (cap.tags || [])
        .map((t) => `<span class="chip chip--on-coral">${escapeHtml(t)}</span>`)
        .join('');

      return `<article class="eq-card cap-card" data-expandable-card>
          <button
            type="button"
            class="cap-card__trigger"
            data-expand-trigger
            aria-expanded="false"
            aria-controls="${escapeHtml(panelId)}"
          >
            <span class="cap-card__title t-h4">${escapeHtml(cap.title)}</span>
          </button>
          <div id="${escapeHtml(panelId)}" class="cap-card__panel">
            <div class="cap-card__panel-inner">
              <div class="cap-card__body t-body-m">
                <p class="cap-card__lead">${escapeHtml(cap.short)}</p>
                <p>${escapeHtml(cap.detail)}</p>
                <div class="cap-card__tags">${tagsHtml}</div>
              </div>
            </div>
          </div>
          ${renderCardHalfPill({ tone: 'coral', mode: 'toggle' })}
        </article>`;
    })
    .join('\n        ');

  const capabilitiesBand = `
    <section class="band band--oat capabilities-band" id="capabilities" data-band-theme="oat" aria-labelledby="capabilities-heading">
      <div class="section-intro">
        <h2 id="capabilities-heading" class="t-h2-med">${escapeHtml(homepage.capabilities.heading)}</h2>
        <p class="section-intro__sub t-body-l">${escapeHtml(homepage.capabilities.subtitle)}</p>
      </div>
      <div class="capabilities-grid">
        ${capabilitiesCardsHtml}
      </div>
    </section>`;

  /* ------------------------------------------------------------------------
     Band 5: Oat Featured Work & Speaking Carousel + Institution Marquee
     ------------------------------------------------------------------------ */
  const workCardsHtml = work.items
    .map((item) => {
      const overlayId = `work-overlay-${item.id}`;
      const linksHtml = item.links
        .map(
          (l) =>
            `<a class="work-card__link" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(l.label)}</span>${iconArrowUpRight()}</a>`
        )
        .join('');
      const tagsHtml = (item.tags || [])
        .map((tag) => `<span class="chip chip--on-lime">${escapeHtml(tag)}</span>`)
        .join('');

      return `<article class="eq-card work-card" data-expandable-card>
          <img
            class="work-card__media"
            src="${escapeHtml(item.resolvedImage)}"
            alt="${escapeHtml(item.title)}"
            loading="lazy"
            decoding="async"
          >
          <div class="work-card__scrim" aria-hidden="true"></div>
          <div class="work-card__front">
            <h3 class="t-h4">${escapeHtml(item.title)}</h3>
            <p class="work-card__meta t-caption t-nums">${escapeHtml(item.venue)} · ${escapeHtml(item.year)}</p>
          </div>
          <button
            type="button"
            class="work-card__toggle"
            data-expand-trigger
            aria-expanded="false"
            aria-controls="${escapeHtml(overlayId)}"
            aria-label="Inspect details for ${escapeHtml(item.title)}"
          ></button>

          <div id="${escapeHtml(overlayId)}" class="work-card__overlay">
            <div class="work-card__overlay-head">
              <div>
                <h3 class="t-h4">${escapeHtml(item.title)}</h3>
                <p class="t-caption t-nums" style="margin-top:6px;opacity:0.75;">${escapeHtml(item.category)} · ${escapeHtml(item.year)}</p>
              </div>
              <button type="button" class="work-card__close" data-expand-close aria-label="Close ${escapeHtml(item.title)}">×</button>
            </div>
            <div class="work-card__overlay-body t-body-s">
              <p>${escapeHtml(item.details || item.summary)}</p>
              <div class="cap-card__tags">${tagsHtml}</div>
              <div class="work-card__links">${linksHtml}</div>
            </div>
          </div>

          ${renderCardHalfPill({ tone: 'lime', mode: 'toggle' })}
        </article>`;
    })
    .join('\n        ');

  const marqueeItemsHtml = homepage.marquee.items
    .map((org) => `<span class="marquee-item">${escapeHtml(org)}</span>`)
    .join('');

  const workBand = `
    <section class="band band--oat work-band" id="work" data-band-theme="oat" aria-labelledby="work-heading">
      <div class="work__head">
        <div class="work__head-copy">
          <h2 id="work-heading" class="t-h2-med">${escapeHtml(work.heading)}</h2>
          <p class="section-intro__sub t-body-l">${escapeHtml(work.subtitle)}</p>
        </div>
        ${renderTicketButton({
          label: 'GitHub (@salekh)',
          href: work.githubProfile,
          variant: 'white',
          external: true,
          escapeHtml,
        })}
      </div>

      <div class="work__controls" aria-label="Carousel navigation">
        <button type="button" id="work-prev" class="carousel-arrow" aria-label="Previous work item" disabled>
          ${iconArrowLeft()}
        </button>
        <button type="button" id="work-next" class="carousel-arrow" aria-label="Next work item">
          ${iconArrowRight()}
        </button>
      </div>

      <div id="work-carousel" class="work-carousel" tabindex="0" aria-label="Featured talks and open-source projects">
        ${workCardsHtml}
      </div>

      <div class="marquee-block">
        <p class="marquee-block__label t-body-l">${escapeHtml(homepage.marquee.label)}</p>
        <div class="marquee-viewport">
          <div class="marquee-track">
            <div class="marquee-group">${marqueeItemsHtml}</div>
            <div class="marquee-group" aria-hidden="true">${marqueeItemsHtml}</div>
          </div>
        </div>
      </div>
    </section>`;

  /* ------------------------------------------------------------------------
     Band 6: Coral Interactive Chapters Stage (Equator Team Adaptation)
     - Crisp unaltered portrait for engineering chapters
     - Smooth crossfade to music-stage-editorial.png for Hindustani Music
     ------------------------------------------------------------------------ */
  const firstChapter = homepage.chapters.items[0];
  const chaptersRosterHtml = homepage.chapters.items
    .map((ch, idx) => {
      const isMusic = ch.id === 'hindustani-music';
      const mediaKey = isMusic ? 'stage' : 'portrait';
      const actionLabel = isMusic ? 'Beyond engineering' : idx === 0 ? 'LinkedIn' : 'Full resume';
      const actionHref = isMusic ? '#beyond-engineering' : idx === 0 ? linkedinHref : '/resume/';

      return `<li class="chapters__roster-item">
          <button
            type="button"
            class="chapters__roster-btn${idx === 0 ? ' is-active' : ''}"
            aria-pressed="${idx === 0 ? 'true' : 'false'}"
            data-chapter-id="${escapeHtml(ch.id)}"
            data-chapter-role="${escapeHtml(ch.role)}"
            data-chapter-period="${escapeHtml(ch.period)}"
            data-chapter-location="${escapeHtml(ch.location)}"
            data-chapter-summary="${escapeHtml(ch.summary)}"
            data-chapter-media="${mediaKey}"
            data-chapter-action="${escapeHtml(actionLabel)}"
            data-chapter-href="${escapeHtml(actionHref)}"
          >
            ${escapeHtml(ch.name)}
          </button>
        </li>`;
    })
    .join('\n          ');

  const chaptersBand = `
    <section class="band band--coral chapters-band" id="chapters" data-band-theme="coral" aria-labelledby="chapters-heading">
      <div class="chapters__ghost-wrap" aria-hidden="true">
        <canvas id="chapters-halftone-canvas" class="chapters__ghost-canvas"></canvas>
      </div>

      <div class="section-intro chapters__intro">
        <h2 id="chapters-heading" class="t-h2-med">${escapeHtml(homepage.chapters.heading)}</h2>
        <p class="section-intro__sub t-body-l">${escapeHtml(homepage.chapters.subtitle)}</p>
      </div>

      <div class="chapters__stage">
        <div class="chapters__viewer">
          <div class="chapters__frame">
            <img
              id="chapter-photo-portrait"
              class="chapters__photo is-visible"
              src="${escapeHtml(site.portrait.src)}"
              alt="${escapeHtml(site.portrait.alt)}"
              loading="lazy"
              decoding="async"
            >
            <img
              id="chapter-photo-stage"
              class="chapters__photo chapters__photo--stage"
              src="${escapeHtml(stageImageSrc)}"
              alt="${escapeHtml(homepage.beyondEngineering.stageImage.alt)}"
              loading="lazy"
              decoding="async"
            >
            <div class="chapters__badges">
              <span class="role-pill">
                <span class="earth-dot earth-dot--badge" aria-hidden="true"></span>
                <span id="chapter-role-label">${escapeHtml(firstChapter.role)}</span>
              </span>
              <a
                id="chapter-action-pill"
                class="action-pill"
                href="${escapeHtml(linkedinHref)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span id="chapter-action-text">LinkedIn</span>
                ${iconArrowUpRight()}
              </a>
            </div>
          </div>

          <div class="chapters__detail" aria-live="polite">
            <div class="chapters__detail-meta t-caption t-nums">
              <span id="chapter-period">${escapeHtml(firstChapter.period)}</span>
              <span>·</span>
              <span id="chapter-location">${escapeHtml(firstChapter.location)}</span>
            </div>
            <p id="chapter-summary" class="t-body-s">${escapeHtml(firstChapter.summary)}</p>
          </div>
        </div>

        <ul class="chapters__roster" aria-label="Career and cultural chapters">
          ${chaptersRosterHtml}
        </ul>
      </div>
    </section>`;

  /* ------------------------------------------------------------------------
     Band 7: Oat Beyond Engineering + Selected Writing + Halftone Cloud CTA
     ------------------------------------------------------------------------ */
  const beyondPillarsHtml = homepage.beyondEngineering.pillars
    .map((word) => `<span class="t-body-l">${escapeHtml(word)}</span>`)
    .join('<span class="earth-dot earth-dot--mini" aria-hidden="true"></span>');

  const recentPostsHtml = posts
    .slice(0, 3)
    .map((post) => {
      const tagsHtml = post.tags
        .slice(0, 2)
        .map((t) => `<span class="chip chip--oat">${escapeHtml(t)}</span>`)
        .join('');
      return `<a class="eq-card essay-card" href="${escapeHtml(post.url)}">
          <div class="essay-card__meta t-caption t-nums">
            <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.formattedDate)}</time>
            <span>·</span>
            <span>${escapeHtml(post.readingTime)}</span>
            ${post.aiOverviewHtml ? `<span class="essay-card__ai"><span class="earth-dot earth-dot--mini" aria-hidden="true"></span>AI Overview</span>` : ''}
          </div>
          <h3 class="essay-card__title">${escapeHtml(post.title)}</h3>
          <p class="essay-card__excerpt t-body-s">${escapeHtml(post.excerpt)}</p>
          <div class="essay-card__tags">${tagsHtml}</div>
          ${renderCardHalfPill({ tone: 'coral', mode: 'link' })}
        </a>`;
    })
    .join('\n        ');

  const beyondAndCtaBands = `
    <section class="band band--oat beyond-band" id="beyond-engineering" data-band-theme="oat" aria-labelledby="beyond-heading">
      <div class="beyond__head">
        <h2 id="beyond-heading" class="t-h2-med">${escapeHtml(homepage.beyondEngineering.heading)}</h2>
        <div class="beyond__pillars" aria-label="Four personal pillars">
          ${beyondPillarsHtml}
        </div>
      </div>

      <figure class="beyond__stage-figure">
        <img
          class="beyond__stage-img"
          src="${escapeHtml(stageImageSrc)}"
          alt="${escapeHtml(homepage.beyondEngineering.stageImage.alt)}"
          loading="lazy"
          decoding="async"
        >
        <figcaption class="beyond__stage-caption">
          <span class="earth-dot earth-dot--badge" aria-hidden="true"></span>
          <span>${escapeHtml(homepage.beyondEngineering.stageImage.caption)}</span>
        </figcaption>
      </figure>

      <div class="beyond__grid">
        <div class="beyond__copy">
          <p class="t-body-l">${escapeHtml(homepage.beyondEngineering.body)}</p>
          <div class="beyond__quotes">
            <blockquote class="editorial-quote">
              <p class="t-h4">“${escapeHtml(homepage.beyondEngineering.quote.text)}”</p>
              <cite class="editorial-quote__author t-caption">— ${escapeHtml(homepage.beyondEngineering.quote.author)}</cite>
            </blockquote>
            <blockquote class="editorial-quote">
              <p class="t-body-l">“${escapeHtml(homepage.beyondEngineering.secondaryQuote.text)}”</p>
              <cite class="editorial-quote__author t-caption">— ${escapeHtml(homepage.beyondEngineering.secondaryQuote.author)}</cite>
            </blockquote>
          </div>
        </div>

        <figure class="beyond__mountain">
          <img
            src="${escapeHtml(mountainImageSrc)}"
            alt="${escapeHtml(homepage.beyondEngineering.mountainImage.alt)}"
            loading="lazy"
            decoding="async"
          >
        </figure>
      </div>
    </section>

    <section class="band band--oat writing-preview-band" id="writing" data-band-theme="oat" aria-labelledby="writing-heading">
      <div class="writing-preview__head">
        <div>
          <h2 id="writing-heading" class="t-h2-med">Selected writing &amp; research</h2>
          <p class="section-intro__sub t-body-l" style="margin-top:12px;">
            ${posts.length} long-form essays and ${publications.stats.totalPapers} research publications (${publications.stats.totalCitations}+ citations).
          </p>
        </div>
        <div class="ticket-row">
          ${renderTicketButton({
            label: `All ${posts.length} essays`,
            href: '/blog/',
            variant: 'earth',
            escapeHtml,
          })}
          ${renderTicketButton({
            label: `All ${publications.stats.totalPapers} publications`,
            href: '/publications/',
            variant: 'white',
            escapeHtml,
          })}
        </div>
      </div>

      <div class="writing-preview__grid">
        ${recentPostsHtml}
      </div>
    </section>

    <section class="band band--oat cta-band" id="connect" data-band-theme="oat" aria-labelledby="cta-heading">
      <div class="cta__cloud-wrap" aria-hidden="true">
        <canvas id="cta-halftone-canvas" class="cta__cloud-canvas"></canvas>
      </div>
      <div class="cta__inner">
        <h2 id="cta-heading" class="t-h2-med">${escapeHtml(homepage.cta.heading)}</h2>
        <p class="cta__body t-body-m">${escapeHtml(homepage.cta.body)}</p>
        <div class="cta__actions">
          ${renderTicketButton({
            label: homepage.cta.primaryCta.label,
            href: homepage.cta.primaryCta.href,
            variant: 'primary',
            external: true,
            escapeHtml,
          })}
          ${renderTicketButton({
            label: homepage.cta.secondaryCta.label,
            href: homepage.cta.secondaryCta.href,
            variant: 'secondary',
            download: true,
            escapeHtml,
          })}
        </div>
        <a class="cta__email" href="mailto:${escapeHtml(homepage.cta.email)}">${escapeHtml(homepage.cta.email)}</a>
      </div>
    </section>`;

  const body = [
    openingBand,
    storyBand,
    pillarsBand,
    capabilitiesBand,
    workBand,
    chaptersBand,
    beyondAndCtaBands,
  ].join('\n');

  return renderShell(ctx, {
    title: '',
    description: site.description,
    canonicalPath: '/',
    activeNav: 'story',
    isHome: true,
    defaultHeaderTheme: 'coral',
    includeHalftone: true,
    body,
  });
}
