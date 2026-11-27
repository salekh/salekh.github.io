/**
 * Sanchit Alekh — Geometric Devanagari Monogram ("सं" / Saṁ)
 *
 * Mathematically reconstructed from public/images/logo-black.png on a clean
 * 6 x 8.5 modular unit grid (1 unit = 100 SVG units, viewBox="0 0 600 850").
 * Uses fill="currentColor" so it adapts crisply across Coral, Oat, Lime,
 * and Deep Earth surfaces at any scale (16px favicon to monumental footer mark).
 */

export const MONOGRAM_VIEWBOX = '0 0 600 850';

/** Circular bindu centered directly above the right vertical stem. */
export const MONOGRAM_BINDU = { cx: 450, cy: 50, r: 50 };

/**
 * Single crisp compound path (outer contour clockwise, interior rectangular
 * counter counter-clockwise) — works cleanly under both nonzero and evenodd fill rules.
 */
export const MONOGRAM_PATH = [
  'M 0 150',
  'H 600',
  'V 250',
  'H 500',
  'V 850',
  'A 100 100 0 0 1 400 750',
  'V 550',
  'H 350',
  'A 100 100 0 0 1 275 516.14',
  'A 100 100 0 0 1 200 550',
  'H 150',
  'V 750',
  'H 300',
  'V 850',
  'H 100',
  'A 50 50 0 0 1 50 800',
  'V 550',
  'A 50 50 0 0 1 0 500',
  'V 450',
  'H 200',
  'V 250',
  'H 0',
  'Z',
  'M 300 250',
  'V 450',
  'H 400',
  'V 250',
  'Z',
].join(' ');

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/**
 * Render the inline SVG monogram.
 *
 * @param {object} [options]
 * @param {string} [options.className] CSS classes applied to <svg>.
 * @param {string} [options.label] Accessible label when decorative is false.
 * @param {boolean} [options.decorative=true] If true, marks aria-hidden="true".
 * @param {number|string} [options.width] Optional width attribute.
 * @param {number|string} [options.height] Optional height attribute.
 * @param {string} [options.id] Optional id attribute.
 * @returns {string} Inline SVG markup.
 */
export function renderMonogram({
  className = '',
  label = 'Sanchit Alekh monogram (सं)',
  decorative = true,
  width,
  height,
  id,
} = {}) {
  const attrs = [
    `viewBox="${MONOGRAM_VIEWBOX}"`,
    'fill="currentColor"',
    'xmlns="http://www.w3.org/2000/svg"',
    'focusable="false"',
  ];

  if (id) attrs.push(`id="${escapeAttr(id)}"`);
  if (className) attrs.push(`class="${escapeAttr(className)}"`);
  if (width !== undefined) attrs.push(`width="${escapeAttr(width)}"`);
  if (height !== undefined) attrs.push(`height="${escapeAttr(height)}"`);

  if (decorative) {
    attrs.push('aria-hidden="true"');
  } else {
    attrs.push('role="img"');
    attrs.push(`aria-label="${escapeAttr(label)}"`);
  }

  return `<svg ${attrs.join(' ')}><circle cx="${MONOGRAM_BINDU.cx}" cy="${MONOGRAM_BINDU.cy}" r="${MONOGRAM_BINDU.r}"/><path fill-rule="evenodd" d="${MONOGRAM_PATH}"/></svg>`;
}

/**
 * Render a standalone favicon SVG string with light/dark Equator palette styling.
 */
export function renderFaviconSvg({
  lightBg = '#FF9D69',
  lightFg = '#3E2002',
  darkBg = '#3E2002',
  darkFg = '#C8FDAB',
} = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
  <style>
    .bg { fill: ${lightBg}; }
    .fg { fill: ${lightFg}; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: ${darkBg}; }
      .fg { fill: ${darkFg}; }
    }
  </style>
  <rect class="bg" width="1000" height="1000" rx="160"/>
  <g class="fg" transform="translate(236 125) scale(0.88)">
    <circle cx="${MONOGRAM_BINDU.cx}" cy="${MONOGRAM_BINDU.cy}" r="${MONOGRAM_BINDU.r}"/>
    <path fill-rule="evenodd" d="${MONOGRAM_PATH}"/>
  </g>
</svg>
`;
}
