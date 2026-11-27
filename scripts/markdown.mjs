/**
 * Zero-dependency Node 24 ESM Markdown, Frontmatter & Date utilities.
 *
 * Designed specifically for sanchitalekh.in:
 * - Handles multiline YAML scalars (>- / > / |- / |), arrays, quotes, and bare colons
 * - Timezone-safe YYYY-MM-DD parsing (eliminates UTC off-by-one display bug)
 * - Balanced-parentheses Markdown link/image parser (handles URLs containing parentheses)
 * - Semantic HTML output (<figure>/<figcaption> for standalone images, anchored headings,
 *   fenced code blocks, GFM tables, blockquotes, lists, bold+italic, strikethrough)
 */

const MONTHS_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function slugify(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';
}

/**
 * Parse a YYYY-MM-DD date string without timezone drift.
 */
export function parseIsoDate(dateStr) {
  const match = String(dateStr ?? '').trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) {
    throw new Error(`Invalid ISO date string (expected YYYY-MM-DD): "${dateStr}"`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    throw new Error(`Out-of-range ISO date string: "${dateStr}"`);
  }
  return {
    year,
    month,
    day,
    iso: `${match[1]}-${match[2]}-${match[3]}`,
  };
}

/**
 * Format YYYY-MM-DD deterministically in UTC-independent calendar form.
 * @param {string} dateStr
 * @param {'long'|'short'|'monthYear'|'iso'} [style='long']
 */
export function formatDate(dateStr, style = 'long') {
  const { year, month, day, iso } = parseIsoDate(dateStr);
  if (style === 'iso') return iso;
  if (style === 'short') return `${MONTHS_SHORT[month - 1]} ${day}, ${year}`;
  if (style === 'monthYear') return `${MONTHS_LONG[month - 1]} ${year}`;
  return `${MONTHS_LONG[month - 1]} ${day}, ${year}`;
}

/**
 * Format YYYY-MM-DD as RFC 822 UTC date for RSS feeds.
 */
export function formatRfc822Date(dateStr) {
  const { year, month, day } = parseIsoDate(dateStr);
  const dt = new Date(Date.UTC(year, month - 1, day, 0, 0, 0));
  const dow = DAYS_SHORT[dt.getUTCDay()];
  const dd = String(day).padStart(2, '0');
  const mon = MONTHS_SHORT[month - 1];
  return `${dow}, ${dd} ${mon} ${year} 00:00:00 +0000`;
}

function parseYamlScalar(raw) {
  const trimmed = raw.trim();
  if (trimmed === '') return '';
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (trimmed === 'null' || trimmed === '~') return null;

  // Inline array: [a, b, "c"]
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    const inner = trimmed.slice(1, -1).trim();
    if (!inner) return [];
    const items = [];
    let cur = '';
    let quote = null;
    for (let i = 0; i < inner.length; i++) {
      const ch = inner[i];
      if (quote) {
        if (ch === '\\' && quote === '"' && i + 1 < inner.length) {
          cur += inner[++i];
        } else if (ch === quote) {
          quote = null;
        } else {
          cur += ch;
        }
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === ',') {
        items.push(parseYamlScalar(cur));
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim() !== '') items.push(parseYamlScalar(cur));
    return items;
  }

  // Quoted string
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2)
  ) {
    const q = trimmed[0];
    const inner = trimmed.slice(1, -1);
    if (q === '"') {
      return inner
        .replaceAll('\\n', '\n')
        .replaceAll('\\r', '\r')
        .replaceAll('\\t', '\t')
        .replaceAll('\\"', '"')
        .replaceAll('\\\\', '\\');
    }
    return inner.replaceAll("''", "'");
  }

  // Keep ISO dates as strings so they never coerce oddly
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;

  // Plain numbers
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);

  return trimmed;
}

/**
 * Parse YAML frontmatter block delimited by --- lines.
 */
export function parseFrontmatter(rawText) {
  const normalized = String(rawText ?? '').replace(/\r\n?/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) {
    return { data: {}, content: normalized.trim() };
  }

  const yamlBlock = match[1];
  const content = normalized.slice(match[0].length).trim();
  const lines = yamlBlock.split('\n');
  const data = {};

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      i++;
      continue;
    }

    const keyMatch = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!keyMatch) {
      i++;
      continue;
    }

    const key = keyMatch[1];
    const rest = keyMatch[2].trim();

    // Multiline block scalar: >, >-, |, |-
    if (/^[>|][+-]?$/.test(rest)) {
      const isFolded = rest.startsWith('>');
      const chompStrip = rest.endsWith('-');
      const blockLines = [];
      let baseIndent = null;
      i++;
      while (i < lines.length) {
        const nextLine = lines[i];
        if (nextLine.trim() === '') {
          blockLines.push('');
          i++;
          continue;
        }
        const indentMatch = nextLine.match(/^(\s+)/);
        if (!indentMatch) break;
        const indent = indentMatch[1].length;
        if (baseIndent === null) baseIndent = indent;
        if (indent < baseIndent) break;
        blockLines.push(nextLine.slice(baseIndent));
        i++;
      }

      // Trim trailing blank lines for strip chomping
      while (chompStrip && blockLines.length > 0 && blockLines[blockLines.length - 1] === '') {
        blockLines.pop();
      }

      if (isFolded) {
        const paragraphs = [];
        let buf = [];
        for (const bl of blockLines) {
          if (bl === '') {
            if (buf.length) {
              paragraphs.push(buf.join(' '));
              buf = [];
            }
          } else {
            buf.push(bl.trim());
          }
        }
        if (buf.length) paragraphs.push(buf.join(' '));
        data[key] = paragraphs.join('\n\n');
      } else {
        data[key] = blockLines.join('\n');
      }
      continue;
    }

    // Possible block array on following lines
    if (rest === '') {
      const arr = [];
      let j = i + 1;
      while (j < lines.length) {
        const itemMatch = lines[j].match(/^\s+-\s+(.*)$/);
        if (itemMatch) {
          arr.push(parseYamlScalar(itemMatch[1]));
          j++;
        } else if (lines[j].trim() === '') {
          j++;
        } else {
          break;
        }
      }
      if (arr.length > 0) {
        data[key] = arr;
        i = j;
        continue;
      }
      data[key] = '';
      i++;
      continue;
    }

    data[key] = parseYamlScalar(rest);
    i++;
  }

  return { data, content };
}

/**
 * Find matching closing delimiter taking nested parentheses into account.
 */
function findMatchingParen(str, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    const ch = str[i];
    if (ch === '\\') {
      i++;
      continue;
    }
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Find matching closing bracket ']' for a link/image label starting at '['.
 */
function findMatchingBracket(str, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    const ch = str[i];
    if (ch === '\\') {
      i++;
      continue;
    }
    if (ch === '[') depth++;
    else if (ch === ']') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function parseLinkTarget(rawTarget) {
  const trimmed = rawTarget.trim();
  // Optional title: url "title" or url 'title'
  const titleMatch = trimmed.match(/^(\S+)\s+(?:"([^"]*)"|'([^']*)')$/);
  if (titleMatch) {
    return {
      url: titleMatch[1].replace(/^<|>$/g, ''),
      title: titleMatch[2] ?? titleMatch[3] ?? '',
    };
  }
  return {
    url: trimmed.replace(/^<|>$/g, ''),
    title: '',
  };
}

function isExternalUrl(url) {
  return /^https?:\/\//i.test(url);
}

/**
 * Parse inline markdown (code spans, images, links with balanced parens,
 * bold+italic, bold, italic, strikethrough).
 */
export function renderInlineMarkdown(text) {
  if (!text) return '';

  const tokens = [];
  const stash = (html) => {
    const id = `\u0000TOK${tokens.length}\u0000`;
    tokens.push(html);
    return id;
  };

  // 1. Protect inline code spans first
  let out = '';
  let idx = 0;
  while (idx < text.length) {
    if (text[idx] === '`') {
      let tickCount = 0;
      while (idx + tickCount < text.length && text[idx + tickCount] === '`') tickCount++;
      const delim = '`'.repeat(tickCount);
      const endIdx = text.indexOf(delim, idx + tickCount);
      if (endIdx !== -1) {
        const code = text.slice(idx + tickCount, endIdx).trim();
        out += stash(`<code>${escapeHtml(code)}</code>`);
        idx = endIdx + tickCount;
        continue;
      }
    }
    out += text[idx++];
  }

  // 2. Parse inline images ![alt](url) and links [label](url) with balanced parens
  let parsed = '';
  idx = 0;
  while (idx < out.length) {
    const isImg = out[idx] === '!' && out[idx + 1] === '[';
    const isLink = out[idx] === '[';
    if (isImg || isLink) {
      const bracketStart = isImg ? idx + 1 : idx;
      const bracketEnd = findMatchingBracket(out, bracketStart);
      if (bracketEnd !== -1 && out[bracketEnd + 1] === '(') {
        const parenEnd = findMatchingParen(out, bracketEnd + 1);
        if (parenEnd !== -1) {
          const labelRaw = out.slice(bracketStart + 1, bracketEnd);
          const targetRaw = out.slice(bracketEnd + 2, parenEnd);
          const { url, title } = parseLinkTarget(targetRaw);
          if (isImg) {
            const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
            parsed += stash(
              `<img src="${escapeHtml(url)}" alt="${escapeHtml(labelRaw)}"${titleAttr} loading="lazy" decoding="async">`
            );
          } else {
            const labelHtml = renderInlineFormattingOnly(labelRaw);
            const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
            const extAttrs = isExternalUrl(url)
              ? ' target="_blank" rel="noopener noreferrer"'
              : '';
            parsed += stash(
              `<a href="${escapeHtml(url)}"${titleAttr}${extAttrs}>${labelHtml}</a>`
            );
          }
          idx = parenEnd + 1;
          continue;
        }
      }
    }
    parsed += out[idx++];
  }

  // 3. Apply inline emphasis/strikethrough to remaining text
  let html = renderInlineFormattingOnly(parsed);

  // 4. Restore stashed HTML tokens (iteratively in case links wrapped code tokens)
  let guard = 0;
  while (html.includes('\u0000TOK') && guard++ < 5) {
    html = html.replace(/\u0000TOK(\d+)\u0000/g, (_, num) => tokens[Number(num)] ?? '');
  }
  return html;
}

function renderInlineFormattingOnly(str) {
  let s = escapeHtml(str);

  // Bold + Italic: ***text*** or ___text___
  s = s.replace(/\*\*\*([^\s*](?:[\s\S]*?[^\s*])?)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/(^|[^\w])___([^\s_](?:[\s\S]*?[^\s_])?)___(?=$|[^\w])/g, '$1<strong><em>$2</em></strong>');

  // Bold: **text** or __text__
  s = s.replace(/\*\*([^\s*](?:[\s\S]*?[^\s*])?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^\w])__([^\s_](?:[\s\S]*?[^\s_])?)__(?=$|[^\w])/g, '$1<strong>$2</strong>');

  // Italic: *text* or _text_
  s = s.replace(/\*([^\s*](?:[^*]*?[^\s*])?)\*/g, '<em>$1</em>');
  s = s.replace(/(^|[^\w])_([^\s_](?:[^_]*?[^\s_])?)_(?=$|[^\w])/g, '$1<em>$2</em>');

  // Strikethrough: ~~text~~
  s = s.replace(/~~([^\s~](?:[\s\S]*?[^\s~])?)~~/g, '<del>$1</del>');

  return s;
}

function isTableSeparator(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
  return trimmed.split('|').map((cell) => cell.trim());
}

/**
 * Convert full Markdown document body to clean semantic HTML.
 */
export function renderMarkdown(markdown) {
  const normalized = String(markdown ?? '').replace(/\r\n?/g, '\n');
  const lines = normalized.split('\n');
  const htmlBlocks = [];
  const usedIds = new Map();

  const uniqueId = (rawHeading) => {
    const base = slugify(rawHeading);
    const count = usedIds.get(base) ?? 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Skip blank lines
    if (trimmed === '') {
      i++;
      continue;
    }

    // Fenced code blocks
    const fenceMatch = line.match(/^(`{3,}|~{3,})\s*([A-Za-z0-9_+-]*)\s*$/);
    if (fenceMatch) {
      const fence = fenceMatch[1];
      const lang = fenceMatch[2];
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith(fence)) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // consume closing fence
      const cls = lang ? ` class="language-${escapeHtml(lang)}"` : '';
      htmlBlocks.push(`<pre><code${cls}>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    // Horizontal rule
    if (/^(?:[-*_]\s*){3,}$/.test(trimmed)) {
      htmlBlocks.push('<hr>');
      i++;
      continue;
    }

    // ATX Headings (# .. ######)
    const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawTitle = headingMatch[2];
      const id = uniqueId(stripMarkdownToText(rawTitle));
      htmlBlocks.push(`<h${level} id="${id}">${renderInlineMarkdown(rawTitle)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      htmlBlocks.push(`<blockquote>\n${renderMarkdown(quoteLines.join('\n'))}\n</blockquote>`);
      continue;
    }

    // GFM Table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      const alignments = splitTableRow(lines[i + 1]).map((cell) => {
        if (cell.startsWith(':') && cell.endsWith(':')) return 'center';
        if (cell.endsWith(':')) return 'right';
        if (cell.startsWith(':')) return 'left';
        return '';
      });
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim() !== '' && lines[i].includes('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const thead = headers
        .map((cell, col) => {
          const align = alignments[col] ? ` style="text-align:${alignments[col]}"` : '';
          return `<th${align}>${renderInlineMarkdown(cell)}</th>`;
        })
        .join('');
      const tbody = rows
        .map((row) => {
          const tds = headers
            .map((_, col) => {
              const align = alignments[col] ? ` style="text-align:${alignments[col]}"` : '';
              return `<td${align}>${renderInlineMarkdown(row[col] ?? '')}</td>`;
            })
            .join('');
          return `<tr>${tds}</tr>`;
        })
        .join('\n');
      htmlBlocks.push(
        `<div class="table-wrap"><table><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`
      );
      continue;
    }

    // Unordered list
    if (/^\s*[-*+]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        let itemText = lines[i].replace(/^\s*[-*+]\s+/, '').trim();
        i++;
        while (
          i < lines.length &&
          lines[i].trim() !== '' &&
          !/^\s*[-*+]\s+/.test(lines[i]) &&
          !/^\s*\d+\.\s+/.test(lines[i]) &&
          !/^(#{1,6})\s+/.test(lines[i])
        ) {
          itemText += ' ' + lines[i].trim();
          i++;
        }
        items.push(`<li>${renderInlineMarkdown(itemText)}</li>`);
      }
      htmlBlocks.push(`<ul>\n${items.join('\n')}\n</ul>`);
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        let itemText = lines[i].replace(/^\s*\d+\.\s+/, '').trim();
        i++;
        while (
          i < lines.length &&
          lines[i].trim() !== '' &&
          !/^\s*\d+\.\s+/.test(lines[i]) &&
          !/^\s*[-*+]\s+/.test(lines[i]) &&
          !/^(#{1,6})\s+/.test(lines[i])
        ) {
          itemText += ' ' + lines[i].trim();
          i++;
        }
        items.push(`<li>${renderInlineMarkdown(itemText)}</li>`);
      }
      htmlBlocks.push(`<ol>\n${items.join('\n')}\n</ol>`);
      continue;
    }

    // Standalone image -> semantic <figure> + <figcaption>
    if (trimmed.startsWith('![') && trimmed.endsWith(')')) {
      const bracketEnd = findMatchingBracket(trimmed, 1);
      if (bracketEnd !== -1 && trimmed[bracketEnd + 1] === '(') {
        const parenEnd = findMatchingParen(trimmed, bracketEnd + 1);
        if (parenEnd === trimmed.length - 1) {
          const alt = trimmed.slice(2, bracketEnd);
          const { url, title } = parseLinkTarget(trimmed.slice(bracketEnd + 2, parenEnd));
          const captionText = title || alt;
          const caption = captionText
            ? `\n  <figcaption>${escapeHtml(captionText)}</figcaption>`
            : '';
          htmlBlocks.push(
            `<figure class="prose-figure">\n  <img src="${escapeHtml(url)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">${caption}\n</figure>`
          );
          i++;
          continue;
        }
      }
    }

    // Paragraph (collect consecutive text lines until blank line or block starter)
    const paraLines = [];
    while (i < lines.length) {
      const cur = lines[i];
      const curTrim = cur.trim();
      if (
        curTrim === '' ||
        /^(`{3,}|~{3,})/.test(cur) ||
        /^(#{1,6})\s+/.test(cur) ||
        curTrim.startsWith('>') ||
        /^\s*[-*+]\s+/.test(cur) ||
        /^\s*\d+\.\s+/.test(cur) ||
        /^(?:[-*_]\s*){3,}$/.test(curTrim) ||
        (curTrim.startsWith('![') && curTrim.endsWith(')'))
      ) {
        break;
      }
      paraLines.push(curTrim);
      i++;
    }
    if (paraLines.length > 0) {
      htmlBlocks.push(`<p>${renderInlineMarkdown(paraLines.join(' '))}</p>`);
    }
  }

  return htmlBlocks.join('\n\n');
}

/**
 * Strip Markdown syntax to clean plain text for excerpts, word counts, and RSS.
 */
export function stripMarkdownToText(markdown) {
  let text = String(markdown ?? '').replace(/\r\n?/g, '\n');
  // Remove fenced code blocks
  text = text.replace(/```[\s\S]*?```/g, ' ');
  // Remove standalone images
  text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  // Replace links [label](url) with label (handling nested parens)
  let cleaned = '';
  let idx = 0;
  while (idx < text.length) {
    if (text[idx] === '[') {
      const bEnd = findMatchingBracket(text, idx);
      if (bEnd !== -1 && text[bEnd + 1] === '(') {
        const pEnd = findMatchingParen(text, bEnd + 1);
        if (pEnd !== -1) {
          cleaned += text.slice(idx + 1, bEnd);
          idx = pEnd + 1;
          continue;
        }
      }
    }
    cleaned += text[idx++];
  }
  return cleaned
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/[*_~`]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function calculateReadingTime(markdown, wordsPerMinute = 200) {
  const plain = stripMarkdownToText(markdown);
  const words = plain ? plain.split(/\s+/).filter(Boolean).length : 0;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return {
    words,
    minutes,
    text: `${minutes} min read`,
  };
}

export function generateExcerpt(markdown, maxLength = 190) {
  const plain = stripMarkdownToText(markdown);
  if (plain.length <= maxLength) return plain;
  const cut = plain.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  const trimmed = (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\-\s]+$/, '');
  return `${trimmed}…`;
}
