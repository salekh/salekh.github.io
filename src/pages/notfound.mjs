/**
 * Equator-Themed 404 Page (/404.html)
 */

import { renderShell } from './layout.mjs';
import { renderTicketButton } from '../components/icons.mjs';

export function renderNotFoundPage(ctx) {
  const { helpers } = ctx;
  const { escapeHtml, renderMonogram } = helpers;

  const body = `
    <section class="band band--coral notfound-band" data-band-theme="coral" aria-labelledby="notfound-heading">
      <div class="notfound__grid">
        ${renderMonogram({ className: 'notfound__monogram', decorative: true })}
        <div class="notfound__copy">
          <p class="t-body-s t-nums">404 · Not found</p>
          <h1 id="notfound-heading" class="t-h1">Off the map</h1>
          <p class="t-body-l">The page you requested does not exist on sanchitalekh.in — perhaps it moved during the redesign.</p>
          <div class="ticket-row">
            ${renderTicketButton({
              label: 'Return home',
              href: '/',
              variant: 'primary',
              escapeHtml,
            })}
            ${renderTicketButton({
              label: 'Resume',
              href: '/resume/',
              variant: 'secondary',
              escapeHtml,
            })}
            ${renderTicketButton({
              label: 'Publications',
              href: '/publications/',
              variant: 'secondary',
              escapeHtml,
            })}
            ${renderTicketButton({
              label: 'Writing',
              href: '/blog/',
              variant: 'secondary',
              escapeHtml,
            })}
          </div>
        </div>
      </div>
    </section>`;

  return renderShell(ctx, {
    title: '404 — Page Not Found',
    description: 'The requested page could not be found on sanchitalekh.in.',
    canonicalPath: '/404.html',
    activeNav: '',
    defaultHeaderTheme: 'coral',
    body,
  });
}
