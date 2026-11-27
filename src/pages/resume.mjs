/**
 * Resume & Experience Page (/resume/)
 *
 * Band Cadence:
 *   1. Coral (#FF9D69) — Editorial Hero + Crisp 3:4 Portrait + Downloadable PDF Sharp Ticket CTA
 *   2. Oat   (#FCF8F0) — Interactive Career Timeline (6 roles expanding into Coral double-hemisphere) + Research Appointments
 *   3. Lime  (#C8FDAB) — Education & 5 Cloud/Spark/Agile Certifications
 *   4. Oat   (#FCF8F0) — Technical Craft, Key Competencies, Languages, Achievements, Volunteering & Music
 *   5. Earth (#3E2002) — Monumental Footer
 */

import { renderShell } from './layout.mjs';
import {
  renderCardHalfPill,
  renderPillarEmblem,
  renderTicketButton,
} from '../components/icons.mjs';

export function renderResumePage(ctx) {
  const { site, resume, helpers } = ctx;
  const { escapeHtml } = helpers;

  /* 1. Coral Subpage Hero */
  const heroBand = `
    <section class="band band--coral subhero" data-band-theme="coral" aria-labelledby="resume-heading">
      <div class="subhero__grid">
        <div class="subhero__copy">
          <h1 id="resume-heading" class="t-h1">${escapeHtml(resume.headline)}</h1>
          <div class="subhero__subtitle-row">
            <span class="earth-dot earth-dot--hero" aria-hidden="true"></span>
            <p class="t-body-l">${escapeHtml(resume.subtitle)}</p>
          </div>
          <p class="t-body-s" style="opacity:0.84;">“${escapeHtml(resume.inspiration.quote)}” — ${escapeHtml(resume.inspiration.author)}</p>
          <div class="ticket-row">
            ${renderTicketButton({
              label: resume.pdf.label,
              href: resume.pdf.href,
              variant: 'primary',
              download: true,
              escapeHtml,
            })}
            ${renderTicketButton({
              label: 'Publications & research',
              href: '/publications/',
              variant: 'secondary',
              escapeHtml,
            })}
          </div>
        </div>

        <div class="subhero__portrait">
          <img
            src="${escapeHtml(site.portrait.src)}"
            alt="${escapeHtml(site.portrait.alt)}"
            loading="eager"
            decoding="async"
          >
          <span class="role-pill subhero__portrait-pill">
            <span class="earth-dot earth-dot--badge" aria-hidden="true"></span>
            <span>${escapeHtml(site.location)}</span>
          </span>
        </div>
      </div>
    </section>`;

  /* 2. Oat Interactive Career Timeline (6 Roles) + Research Appointments */
  const experienceHtml = resume.experience
    .map((role, idx) => {
      const panelId = `role-panel-${role.id}`;
      const isOpen = idx === 0;
      const bulletsHtml = role.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
      const techHtml = role.technologies
        .map((t) => `<span class="chip chip--on-coral">${escapeHtml(t)}</span>`)
        .join('');

      return `<article class="eq-card role-card${isOpen ? ' is-open' : ''}" data-expandable-card>
          <button
            type="button"
            class="role-card__trigger"
            data-expand-trigger
            aria-expanded="${isOpen ? 'true' : 'false'}"
            aria-controls="${escapeHtml(panelId)}"
          >
            <div class="role-card__period t-caption t-nums">
              <span>${escapeHtml(role.start)} – ${escapeHtml(role.end)}</span>
              <span>${escapeHtml(role.location)}</span>
            </div>
            <div class="role-card__head">
              <span class="t-h4">${escapeHtml(role.title)}</span>
              <span class="role-card__company t-body-l">${escapeHtml(role.company)}</span>
            </div>
          </button>

          <div id="${escapeHtml(panelId)}" class="role-card__panel">
            <div class="role-card__panel-inner">
              <div class="role-card__body t-body-m">
                <p>${escapeHtml(role.summary)}</p>
                <ul class="role-card__bullets t-body-s">${bulletsHtml}</ul>
                <div class="cap-card__tags">${techHtml}</div>
              </div>
            </div>
          </div>

          ${renderCardHalfPill({ tone: 'coral', mode: 'toggle' })}
        </article>`;
    })
    .join('\n        ');

  const researchHtml = (resume.researchExperience || [])
    .map(
      (r) => `<article class="flat-card">
          <p class="t-caption" style="color:var(--color-earth-light);">${escapeHtml(r.location)}</p>
          <h3 class="t-h4">${escapeHtml(r.role)}</h3>
          <p class="t-body-s" style="font-weight:500;">${escapeHtml(r.organization)}</p>
          <p class="t-body-s" style="color:var(--color-earth-light);">${escapeHtml(r.summary)}</p>
        </article>`
    )
    .join('\n        ');

  const experienceBand = `
    <section class="band band--oat resume-band" id="experience" data-band-theme="oat" aria-labelledby="experience-heading">
      <div class="section-intro">
        <h2 id="experience-heading" class="t-h2-med">Career timeline</h2>
        <p class="section-intro__sub t-body-l">Six industry roles spanning enterprise AI, cloud data platforms, algorithmic trading MLOps, and Industry 4.0 — select any role to expand highlights and architecture stack.</p>
      </div>

      <div class="timeline-list">
        ${experienceHtml}
      </div>

      <h3 class="t-h3 resume-subhead">Research appointments</h3>
      <div class="research-grid">
        ${researchHtml}
      </div>
    </section>`;

  /* 3. Lime Education & Certifications Band */
  const educationHtml = resume.education
    .map(
      (ed) => `<article class="edu-item">
          <div class="edu-item__top">
            <h3 class="t-h4">${escapeHtml(ed.degree)}</h3>
            <span class="chip chip--lime t-nums">${escapeHtml(ed.grade)}</span>
          </div>
          <p class="t-body-s" style="font-weight:500;">${escapeHtml(ed.institution)}</p>
          <p class="t-caption t-nums" style="color:var(--color-earth-light);">${escapeHtml(ed.period)} · ${escapeHtml(ed.location)}</p>
          <p class="t-body-s">${escapeHtml(ed.notes)}</p>
        </article>`
    )
    .join('\n          ');

  const certsHtml = resume.certifications
    .map(
      (c) => `<article class="flat-card flat-card--oat">
          <p class="t-caption" style="color:var(--color-earth-light);">${escapeHtml(c.issuer)}</p>
          <h3 class="t-body-l" style="font-weight:500;">${escapeHtml(c.name)}</h3>
          <p class="t-caption" style="color:var(--color-earth-light);">${escapeHtml(c.detail)}</p>
        </article>`
    )
    .join('\n        ');

  const educationBand = `
    <section class="band band--lime resume-band" id="education" data-band-theme="lime" aria-labelledby="education-heading">
      <div class="section-intro">
        <h2 id="education-heading" class="t-h2-med">Education &amp; certifications</h2>
        <p class="section-intro__sub t-body-l">Academic foundations across RWTH Aachen University, IIIT Allahabad, and verified cloud &amp; data credentials.</p>
      </div>

      <div class="education-grid">
        <div class="education-grid__emblem">
          ${renderPillarEmblem('rigor')}
        </div>
        <div class="education-grid__list">
          ${educationHtml}
        </div>
      </div>

      <h3 class="t-h3 resume-subhead">Certifications</h3>
      <div class="certs-grid">
        ${certsHtml}
      </div>
    </section>`;

  /* 4. Oat Technical Craft, Competencies, Languages, Achievements, Volunteering & Music */
  const skillsHtml = resume.skills
    .map(
      (group) => `<article class="flat-card">
          <h3 class="t-h4">${escapeHtml(group.category)}</h3>
          <div class="cap-card__tags" style="margin-top:8px;">
            ${group.items.map((item) => `<span class="chip chip--oat">${escapeHtml(item)}</span>`).join('')}
          </div>
        </article>`
    )
    .join('\n        ');

  const competenciesChips = resume.keyCompetencies
    .map((c) => `<span class="chip chip--lime">${escapeHtml(c)}</span>`)
    .join('');

  const languagesList = resume.languages
    .map(
      (l) =>
        `<li class="t-body-s" style="display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--color-earth-hairline);"><span style="font-weight:500;">${escapeHtml(l.name)}</span><span style="color:var(--color-earth-light);">${escapeHtml(l.proficiency)}</span></li>`
    )
    .join('');

  const achievementsHtml = resume.achievements
    .map(
      (a) => `<li style="padding:10px 0;border-bottom:1px solid var(--color-earth-hairline);">
          <p class="t-body-s" style="font-weight:500;">${escapeHtml(a.title)}</p>
          <p class="t-caption" style="color:var(--color-earth-light);margin-top:4px;">${escapeHtml(a.detail)}</p>
        </li>`
    )
    .join('');

  const volunteeringHtml = resume.volunteering
    .map(
      (v) => `<li style="padding:10px 0;border-bottom:1px solid var(--color-earth-hairline);">
          <p class="t-body-s" style="font-weight:500;">${escapeHtml(v.title)}</p>
          <p class="t-caption" style="color:var(--color-earth-light);margin-top:4px;">${escapeHtml(v.detail)}</p>
        </li>`
    )
    .join('');

  const interestsHtml = resume.interests
    .map(
      (item) => `<article class="flat-card">
          <h3 class="t-body-l" style="font-weight:500;">${escapeHtml(item.title)}</h3>
          <p class="t-body-s" style="color:var(--color-earth-light);">${escapeHtml(item.detail)}</p>
        </article>`
    )
    .join('\n        ');

  const craftBand = `
    <section class="band band--oat resume-band" id="craft" data-band-theme="oat" aria-labelledby="craft-heading">
      <div class="section-intro">
        <h2 id="craft-heading" class="t-h2-med">Technical craft &amp; beyond</h2>
        <p class="section-intro__sub t-body-l">Core technologies, leadership competencies, languages, honours, and Hindustani classical music.</p>
      </div>

      <div class="craft-grid">
        ${skillsHtml}
      </div>

      <div class="craft-grid craft-grid--two">
        <article class="flat-card">
          <h3 class="t-h4">Key competencies</h3>
          <div class="cap-card__tags" style="margin-top:8px;">${competenciesChips}</div>
        </article>

        <article class="flat-card">
          <h3 class="t-h4">Languages</h3>
          <ul style="list-style:none;padding:0;margin:8px 0 0;">${languagesList}</ul>
        </article>
      </div>

      <div class="craft-grid craft-grid--two">
        <article class="flat-card">
          <h3 class="t-h4">Honours &amp; achievements</h3>
          <ul style="list-style:none;padding:0;margin:8px 0 0;">${achievementsHtml}</ul>
        </article>

        <article class="flat-card">
          <h3 class="t-h4">Community &amp; volunteering</h3>
          <ul style="list-style:none;padding:0;margin:8px 0 0;">${volunteeringHtml}</ul>
        </article>
      </div>

      <h3 class="t-h3 resume-subhead">Music, writing &amp; mountains</h3>
      <div class="craft-grid">
        ${interestsHtml}
      </div>
    </section>`;

  return renderShell(ctx, {
    title: 'Resume',
    description: resume.subtitle,
    canonicalPath: '/resume/',
    activeNav: 'resume',
    defaultHeaderTheme: 'coral',
    body: [heroBand, experienceBand, educationBand, craftBand].join('\n'),
  });
}
