// Rich text sanitizer shared by the server (before content is stored), the public website and the
// admin preview. It does not depend on a DOM, so the same rules apply everywhere.
//
// The input is tokenised and the output is REBUILT from scratch: only allowlisted tags and
// attributes are written back, every attribute value and text node is re-escaped, and tags are
// balanced so content cannot break out of its container. Anything unrecognised becomes plain text
// or is dropped. Supported formatting (matches components/admin RichTextEditor):
//   paragraphs, line breaks, headings (h2 to h4), bold, italic, underline, strikethrough,
//   font size, text colour, alignment, ordered and unordered lists, links, blockquotes, images.

const ALLOWED = new Set(["p", "br", "strong", "b", "em", "i", "u", "s", "strike", "del", "h2", "h3", "h4", "ul", "ol", "li", "blockquote", "a", "img", "span", "div"]);
const VOID = new Set(["br", "img"]);
// Removed together with everything inside them.
const DROP_WITH_CONTENT = new Set(["script", "style", "iframe", "object", "embed", "template", "svg", "math", "video", "audio", "form", "textarea", "select", "noscript", "title", "head", "button", "canvas", "frameset", "frame", "noembed", "xmp", "plaintext"]);
const RENAME = { h1: "h2", h5: "h4", h6: "h4", font: "span" };

const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;
// Permanent images only: uploaded media, local project files or the configured photo host.
// blob: and data: URLs are rejected so temporary browser images are never stored.
const SAFE_SRC = /^(\/(?!\/)|https:\/\/images\.unsplash\.com\/)/i;
const SAFE_COLOR = /^(#[0-9a-f]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(,\s*[\d.]+\s*)?\))$/i;
const SAFE_SIZE = /^(xx-small|x-small|small|medium|large|x-large|xx-large|xxx-large|\d{1,2}(\.\d+)?(px|rem|em))$/i;
const SAFE_ALIGN = /^(left|right|center|justify|start|end)$/i;
const MAX_LENGTH = 400_000;

const TOKEN = /<!--[\s\S]*?(?:-->|$)|<![^>]*>?|<\?[^>]*>?|<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*\/?>/g;
const ATTRIBUTE = /([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };

export const escapeHtml = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Decodes character references, so obfuscated values such as "jav&#x61;script:" are seen as they are. */
export function decodeEntities(text) {
  return String(text).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);?/gi, (match, ref) => {
    if (ref[0] === "#") {
      const code = ref[1] === "x" || ref[1] === "X" ? parseInt(ref.slice(2), 16) : parseInt(ref.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
    }
    return NAMED[ref.toLowerCase()] ?? match;
  });
}

// Text between tags: decoded, then escaped again, so stray "<" or broken entities cannot form markup.
const escapeText = (text) => decodeEntities(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\u00a0/g, "&nbsp;");

const cleanUrl = (value) => decodeEntities(value).replace(/[\u0000-\u0020\u007f-\u009f]+/g, "").trim();

function cleanStyle(value) {
  const keep = [];
  for (const declaration of decodeEntities(value).split(";")) {
    const index = declaration.indexOf(":");
    if (index < 0) continue;
    const prop = declaration.slice(0, index).trim().toLowerCase();
    const val = declaration.slice(index + 1).trim().replace(/\s+/g, " ");
    if (/[\\<>"]|url\(|expression/i.test(val)) continue;
    if (prop === "color" && SAFE_COLOR.test(val)) keep.push(`color: ${val}`);
    else if (prop === "font-size" && SAFE_SIZE.test(val)) keep.push(`font-size: ${val}`);
    else if (prop === "text-align" && SAFE_ALIGN.test(val)) keep.push(`text-align: ${val}`);
  }
  return keep.join("; ");
}

function parseAttributes(source) {
  const attrs = {};
  for (const m of source.matchAll(ATTRIBUTE)) {
    const name = m[1].toLowerCase();
    if (!(name in attrs)) attrs[name] = m[2] ?? m[3] ?? m[4] ?? "";
  }
  return attrs;
}

/** Builds the safe opening tag, or null when the element must be unwrapped (e.g. a link with an unsafe URL). */
function openTag(tag, sourceTag, attrs) {
  const out = [];
  let style = attrs.style ? cleanStyle(attrs.style) : "";
  if (sourceTag === "font" && attrs.color && SAFE_COLOR.test(attrs.color.trim())) style = [`color: ${attrs.color.trim()}`, style].filter(Boolean).join("; ");
  if (tag === "a") {
    const href = cleanUrl(attrs.href ?? "");
    if (!href || !SAFE_HREF.test(href)) return null;
    out.push(`href="${escapeHtml(href)}"`);
    if (/^https?:/i.test(href)) out.push('target="_blank" rel="noopener noreferrer"');
  }
  if (tag === "img") {
    const src = cleanUrl(attrs.src ?? "");
    if (!src || !SAFE_SRC.test(src)) return null;
    out.push(`src="${escapeHtml(src)}"`, `alt="${escapeHtml(decodeEntities(attrs.alt ?? "").slice(0, 300))}"`, 'loading="lazy"');
  }
  if (style) out.push(`style="${escapeHtml(style)}"`);
  return `<${tag}${out.length ? " " + out.join(" ") : ""}>`;
}

/** Returns HTML containing only the supported formatting. Safe to render with dangerouslySetInnerHTML. */
export function sanitizeRichText(html) {
  if (typeof html !== "string" || !html) return "";
  const input = html.length > MAX_LENGTH ? html.slice(0, MAX_LENGTH) : html;
  let out = "";
  const stack = []; // { tag, emitted }: emitted is false for unwrapped elements (e.g. unsafe links)
  let dropDepth = 0;
  let dropTag = null;
  let last = 0;

  for (const m of input.matchAll(TOKEN)) {
    const text = input.slice(last, m.index);
    last = m.index + m[0].length;
    if (!dropDepth && text) out += escapeText(text);

    const sourceTag = m[2]?.toLowerCase();
    if (!sourceTag) continue; // comment, doctype or processing instruction
    const closing = m[1] === "/";

    if (dropDepth) {
      if (sourceTag === dropTag) dropDepth += closing ? -1 : 1;
      continue;
    }
    if (DROP_WITH_CONTENT.has(sourceTag)) {
      if (!closing) {
        dropTag = sourceTag;
        dropDepth = 1;
      }
      continue;
    }

    const tag = RENAME[sourceTag] ?? sourceTag;
    if (!ALLOWED.has(tag)) continue; // unknown element: keep its text, drop the tag

    if (closing) {
      if (VOID.has(tag)) continue;
      const index = stack.findLastIndex((entry) => entry.tag === tag);
      if (index < 0) continue;
      while (stack.length > index) {
        const entry = stack.pop();
        if (entry.emitted) out += `</${entry.tag}>`;
      }
      continue;
    }

    const opened = openTag(tag, sourceTag, parseAttributes(m[3] ?? ""));
    if (VOID.has(tag)) {
      if (opened) out += opened;
      continue;
    }
    // Unwrapped elements still get a stack entry so their closing tag is matched and dropped.
    stack.push({ tag, emitted: !!opened });
    if (opened) out += opened;
  }
  if (!dropDepth) out += escapeText(input.slice(last));
  while (stack.length) {
    const entry = stack.pop();
    if (entry.emitted) out += `</${entry.tag}>`;
  }
  return out;
}

/** Plain text of an HTML string, for excerpts, search and reading time. */
export const htmlToText = (html = "") =>
  decodeEntities(String(html ?? "").replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();

export const isRichTextEmpty = (html) => !htmlToText(html) && !/<img\s/i.test(html ?? "");

/** "N min read" at roughly 200 words per minute (the estimate used by data/blog.js). */
export function readingTime(html) {
  const words = htmlToText(html).split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
