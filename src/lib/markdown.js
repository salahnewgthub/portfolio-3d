/**
 * A small, dependency-free Markdown subset parser for the portfolio assistant.
 *
 * It never builds HTML. It returns a plain data tree that React renders as
 * elements, so model output can never inject markup or script.
 *
 * Supported: paragraphs, line breaks, bold, italic, inline code, fenced code,
 * headings, ordered lists, unordered lists, blockquotes, inline links and bare
 * http(s) URLs. Anything unrecognised is kept as literal text.
 */

const MAX_INPUT_LENGTH = 20000;
const MAX_INLINE_DEPTH = 6;
const MAX_URL_LENGTH = 2048;

const ALLOWED_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);
const ABSOLUTE_URL = /^[a-z][a-z0-9+.-]*:/i;
// Intentional: matching control characters is the point here, they are what
// let through scheme-splitting tricks such as java<newline>script:. The match
// blocks the URL rather than being rendered.
// oxlint-disable-next-line eslint/no-control-regex
const CONTROL_CHARS = /[\u0000-\u001F\u007F-\u009F]/;

const ORDERED_ITEM = /^\s*\d{1,3}[.)]\s+/;
const UNORDERED_ITEM = /^\s*[-*+\u2022]\s+/;
const HEADING = /^\s*(#{1,6})\s+(.*)$/;
const FENCE = /^\s*(```|~~~)/;
const BLOCKQUOTE = /^\s*>\s?/;
const RULE = /^\s*([-*_])\s*(?:\1\s*){2,}$/;

/**
 * Returns a safe absolute href, or null when the URL must not be linked.
 * Rejects javascript:, data:, vbscript:, file:, protocol-relative and relative
 * targets, and anything carrying control characters.
 */
export function sanitizeUrl(raw) {
  if (typeof raw !== 'string') return null;
  const value = raw.trim();
  if (!value || value.length > MAX_URL_LENGTH) return null;
  if (CONTROL_CHARS.test(value)) return null;
  if (!ABSOLUTE_URL.test(value)) return null;

  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return null;
  }
  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) return null;
  return parsed.href;
}

function isBlockStart(line) {
  return (
    !line.trim()
    || HEADING.test(line)
    || ORDERED_ITEM.test(line)
    || UNORDERED_ITEM.test(line)
    || FENCE.test(line)
    || BLOCKQUOTE.test(line)
  );
}

/**
 * Tokenises one line of inline Markdown into a flat list of nodes.
 * Nested emphasis recurses, bounded by MAX_INLINE_DEPTH.
 */
export function parseInline(text, depth = 0) {
  const source = typeof text === 'string' ? text : '';
  if (!source) return [];
  if (depth > MAX_INLINE_DEPTH) return [{ type: 'text', value: source }];

  const nodes = [];
  let buffer = '';
  let index = 0;

  const flush = () => {
    if (buffer) {
      nodes.push({ type: 'text', value: buffer });
      buffer = '';
    }
  };

  while (index < source.length) {
    const char = source[index];

    // Inline code span: `code`
    if (char === '`') {
      const end = source.indexOf('`', index + 1);
      if (end > index + 1) {
        flush();
        nodes.push({ type: 'code', value: source.slice(index + 1, end) });
        index = end + 1;
        continue;
      }
    }

    // Bold: **text** or __text__
    if ((char === '*' || char === '_') && source[index + 1] === char) {
      const marker = char + char;
      const end = source.indexOf(marker, index + 2);
      if (end > index + 2) {
        flush();
        nodes.push({
          type: 'strong',
          children: parseInline(source.slice(index + 2, end), depth + 1),
        });
        index = end + 2;
        continue;
      }
    }

    // Italic: *text* or _text_
    if (char === '*' || char === '_') {
      const end = source.indexOf(char, index + 1);
      if (end > index + 1) {
        const inner = source.slice(index + 1, end);
        const opensInWord = char === '_' && index > 0 && /\w/.test(source[index - 1]);
        const opensOnSpace = /\s/.test(inner[0] || '');
        if (!opensInWord && !opensOnSpace) {
          flush();
          nodes.push({ type: 'em', children: parseInline(inner, depth + 1) });
          index = end + 1;
          continue;
        }
      }
    }

    // Link: [label](target)
    if (char === '[') {
      const closeLabel = source.indexOf(']', index + 1);
      if (closeLabel > index + 1 && source[closeLabel + 1] === '(') {
        const closeTarget = source.indexOf(')', closeLabel + 2);
        if (closeTarget > closeLabel + 2) {
          flush();
          nodes.push({
            type: 'link',
            label: source.slice(index + 1, closeLabel),
            href: source.slice(closeLabel + 2, closeTarget),
          });
          index = closeTarget + 1;
          continue;
        }
      }
    }

    // Bare URL: https://example.com
    if ((char === 'h' || char === 'H') && /^https?:\/\//i.test(source.slice(index, index + 8))) {
      const match = /^https?:\/\/[^\s<>()[\]]+/i.exec(source.slice(index));
      if (match) {
        flush();
        nodes.push({ type: 'link', label: match[0], href: match[0] });
        index += match[0].length;
        continue;
      }
    }

    buffer += char;
    index += 1;
  }

  flush();
  return nodes;
}

/**
 * Parses a full answer into block nodes.
 * Returns [] for anything that is not a string.
 */
export function parseMarkdown(input) {
  if (typeof input !== 'string') return [];
  const text = input.replace(/\r\n?/g, '\n').slice(0, MAX_INPUT_LENGTH);
  const lines = text.split('\n');
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      index += 1;
      continue;
    }

    // Fenced code block
    const fence = FENCE.exec(line);
    if (fence) {
      const marker = fence[1];
      const body = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith(marker)) {
        body.push(lines[index]);
        index += 1;
      }
      index += 1;
      blocks.push({ type: 'code', value: body.join('\n') });
      continue;
    }

    // Horizontal rule: render nothing, it carries no meaning here
    if (RULE.test(line)) {
      index += 1;
      continue;
    }

    // Heading
    const heading = HEADING.exec(line);
    if (heading) {
      blocks.push({
        type: 'heading',
        level: heading[1].length,
        children: parseInline(heading[2].trim()),
      });
      index += 1;
      continue;
    }

    // Ordered list
    if (ORDERED_ITEM.test(line)) {
      const items = [];
      while (index < lines.length && ORDERED_ITEM.test(lines[index])) {
        items.push(parseInline(lines[index].replace(ORDERED_ITEM, '')));
        index += 1;
      }
      blocks.push({ type: 'ordered', items });
      continue;
    }

    // Unordered list
    if (UNORDERED_ITEM.test(line)) {
      const items = [];
      while (index < lines.length && UNORDERED_ITEM.test(lines[index])) {
        items.push(parseInline(lines[index].replace(UNORDERED_ITEM, '')));
        index += 1;
      }
      blocks.push({ type: 'unordered', items });
      continue;
    }

    // Blockquote: flattened into a paragraph, which reads the same
    if (BLOCKQUOTE.test(line)) {
      const body = [];
      while (index < lines.length && BLOCKQUOTE.test(lines[index])) {
        body.push(lines[index].replace(BLOCKQUOTE, ''));
        index += 1;
      }
      blocks.push({ type: 'paragraph', children: parseInline(body.join('\n')) });
      continue;
    }

    // Paragraph: run until a blank line or the start of another block
    const body = [line];
    index += 1;
    while (index < lines.length && !isBlockStart(lines[index])) {
      body.push(lines[index]);
      index += 1;
    }
    blocks.push({ type: 'paragraph', children: parseInline(body.join('\n')) });
  }

  return blocks;
}