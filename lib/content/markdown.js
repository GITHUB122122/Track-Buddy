// Markdown to rich text, used by the admin editor when Markdown is pasted and by its "Convert Markdown"
// action for content that already contains literal Markdown. No DOM is needed, and every result is
// passed through sanitizeRichText, so the output follows the same allowlist as everything else.
//
// Supported: # to #### headings, **bold**, __bold__, *italic*, _italic_, ***both***, ~~strike~~,
// <u>underline</u>, [links](url), ![images](url), - * + bulleted and 1. numbered lists (nested by
// indentation), > quotes, ``` fenced blocks (kept as plain text) and backslash escapes.

import { escapeHtml, sanitizeRichText } from "./richText";

const BLOCK_HINT = /^ {0,3}(#{1,6}\s+\S|[-*+]\s+\S|\d{1,9}[.)]\s+\S|>\s?\S|```)/m;
const INLINE_HINT = /\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|!?\[[^\]\n]+\]\([^)\s]+\)|(^|[^\w*])\*[^*\s][^*\n]*\*(?!\w)/m;

/** True when plain text contains Markdown syntax worth converting. */
export const looksLikeMarkdown = (text) => typeof text === "string" && (BLOCK_HINT.test(text) || INLINE_HINT.test(text));

// Text is already HTML escaped here, so quotes appear as &quot; and ">" as &gt;.
const LINK_TITLE = String.raw`(?:\s+&quot;.*?&quot;)?`;
const URL_PART = String.raw`((?:[^()\s]|\([^()\s]*\))+)`; // allows one level of parentheses, e.g. Wikipedia links
const IMAGE = new RegExp(String.raw`!\[([^\]]*)\]\(${URL_PART}${LINK_TITLE}\)`, "g");
const LINK = new RegExp(String.raw`\[([^\]]+)\]\(${URL_PART}${LINK_TITLE}\)`, "g");

/** Inline Markdown on one piece of escaped text (no tags inside). */
function inlineText(text) {
  const held = [];
  const hold = (html) => `\u0001${held.push(html) - 1}\u0001`;
  let s = text
    .replace(/\\([\\`*_{}[\]()#+\-.!~>|])/g, (_, ch) => hold(ch)) // escaped characters stay literal
    .replace(/`([^`]+)`/g, (_, code) => hold(code.replace(/[*_~[\]]/g, (c) => `&#${c.charCodeAt(0)};`)))
    .replace(IMAGE, (_, alt, src) => hold(`<img src="${src}" alt="${alt}">`))
    .replace(LINK, (_, label, href) => `${hold(`<a href="${href}">`)}${label}${hold("</a>")}`)
    .replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, (_, url) => hold(`<a href="${url}">${url}</a>`))
    .replace(/&lt;(\/?)(u|ins|b|strong|i|em|s|del|br)\s*\/?&gt;/gi, (_, close, tag) => hold(`<${close}${tag.toLowerCase() === "ins" ? "u" : tag.toLowerCase()}>`));
  s = s
    .replace(/\*\*\*(?=\S)([\s\S]*?\S)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^\w])__(?=\S)([\s\S]*?\S)__(?!\w)/g, "$1<strong>$2</strong>")
    .replace(/~~(?=\S)([\s\S]*?\S)~~/g, "<s>$1</s>")
    .replace(/(^|[^\w*])\*(?=[^\s*])([^*]*?[^\s*])\*(?![\w*])/g, "$1<em>$2</em>")
    .replace(/(^|[^\w])_(?=[^\s_])([^_]*?[^\s_])_(?!\w)/g, "$1<em>$2</em>");
  return s.replace(/\u0001(\d+)\u0001/g, (_, i) => held[Number(i)]);
}

/** Inline Markdown on a line of HTML: only the text between tags is changed. */
const inline = (html) =>
  html
    .split(/(<[^>]*>)/)
    .map((part, i) => (i % 2 ? part : inlineText(part)))
    .join("");

// Leading non-breaking spaces (the editor writes them for indentation) count as spaces.
const plain = (line) => line.replace(/^(?:&nbsp;| |\s)+/, (m) => " ".repeat(m.replace(/&nbsp;/g, " ").length));
const isBlank = (line) => !line.replace(/&nbsp;| |<br\s*\/?>|\s/gi, "");
const HEADING = /^ {0,3}(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/;
const RULE = /^ {0,3}([-*_])(?:\s*\1){2,}\s*$/;
const QUOTE = /^ {0,3}&gt;\s?(.*)$/;
const ITEM = /^( *)([-*+]|\d{1,9}[.)])\s+(.*)$/;
const FENCE = /^ {0,3}```/;
const headingTag = (hashes) => (hashes.length <= 2 ? "h2" : hashes.length === 3 ? "h3" : "h4");

function renderList(items) {
  let out = "";
  const stack = []; // { indent, tag }
  for (const item of items) {
    const tag = /\d/.test(item.marker) ? "ol" : "ul";
    while (stack.length > 1 && item.indent < stack.at(-1).indent) out += `</li></${stack.pop().tag}>`;
    const top = stack.at(-1);
    if (!top || item.indent > top.indent) {
      out += `<${tag}><li>`;
      stack.push({ indent: item.indent, tag });
    } else if (top.tag !== tag) {
      out += `</li></${top.tag}><${tag}><li>`;
      top.tag = tag;
    } else out += "</li><li>";
    out += item.lines.map(inline).join("<br>");
  }
  while (stack.length) out += `</li></${stack.pop().tag}>`;
  return out;
}

/** Turns lines of escaped text or inline HTML into block HTML. Lines inside a paragraph keep their breaks. */
function renderLines(lines) {
  let out = "";
  let paragraph = [];
  const flush = () => {
    if (paragraph.length) out += `<p>${paragraph.map(inline).join("<br>")}</p>`;
    paragraph = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = plain(lines[i]);
    if (isBlank(line)) {
      flush();
      continue;
    }
    if (FENCE.test(line)) {
      flush();
      const code = [];
      while (++i < lines.length && !FENCE.test(plain(lines[i]))) code.push(lines[i]);
      if (code.length) out += `<p>${code.join("<br>")}</p>`;
      continue;
    }
    const heading = line.match(HEADING);
    if (heading) {
      flush();
      const tag = headingTag(heading[1]);
      out += `<${tag}>${inline(heading[2])}</${tag}>`;
      continue;
    }
    if (RULE.test(line)) {
      flush();
      continue;
    }
    if (QUOTE.test(line)) {
      flush();
      const quote = [];
      for (; i < lines.length && QUOTE.test(plain(lines[i])); i++) quote.push(plain(lines[i]).match(QUOTE)[1]);
      i--;
      out += `<blockquote>${quote.map(inline).join("<br>")}</blockquote>`;
      continue;
    }
    if (ITEM.test(line)) {
      flush();
      const items = [];
      for (; i < lines.length; i++) {
        const next = plain(lines[i]);
        const m = next.match(ITEM);
        if (m && !RULE.test(next)) items.push({ indent: m[1].length, marker: m[2], lines: [m[3]] });
        else if (!isBlank(next) && /^ {2,}\S/.test(next) && items.length) items.at(-1).lines.push(next.trim());
        else break;
      }
      i--;
      out += renderList(items);
      continue;
    }
    paragraph.push(line.trim());
  }
  flush();
  return out;
}

/** Converts pasted Markdown text into sanitized rich text HTML. */
export function markdownToHtml(text) {
  if (typeof text !== "string" || !text.trim()) return "";
  return sanitizeRichText(renderLines(text.replace(/\r\n?/g, "\n").split("\n").map(escapeHtml)));
}

// Splits sanitized editor HTML into top level pieces: loose lines of inline HTML, and finished blocks.
const LINE_BLOCKS = new Set(["p", "div"]);
const KEEP_BLOCKS = new Set(["h2", "h3", "h4", "ul", "ol", "blockquote"]);
const TAG = /<(\/?)([a-z0-9]+)[^>]*>/g;

function collect(html, pieces) {
  let buffer = "";
  const pushLine = () => {
    pieces.push({ line: buffer });
    buffer = "";
  };
  let last = 0;
  let depth = 0;
  let open = null; // { tag, start, contentStart } of the top level block being read
  for (const m of html.matchAll(TAG)) {
    const [whole, close, tag] = m;
    if (!open) {
      buffer += html.slice(last, m.index);
      last = m.index + whole.length;
      if (!close && (LINE_BLOCKS.has(tag) || KEEP_BLOCKS.has(tag))) {
        if (buffer) pushLine();
        open = { tag, start: m.index, contentStart: last };
        depth = 1;
      } else if (tag === "br") pushLine();
      else buffer += whole;
      continue;
    }
    if (tag === open.tag) depth += close ? -1 : 1;
    if (depth === 0) {
      const inner = html.slice(open.contentStart, m.index);
      if (KEEP_BLOCKS.has(open.tag)) pieces.push({ block: html.slice(open.start, m.index + whole.length) });
      else {
        const before = pieces.length;
        collect(inner, pieces);
        if (pieces.length === before) pieces.push({ line: "" });
        // The editor writes each typed line as a <div>; a <p> is a whole paragraph.
        if (open.tag === "p") pieces.push({ line: "" });
      }
      open = null;
      last = m.index + whole.length;
    }
  }
  if (open) buffer += html.slice(open.start);
  else buffer += html.slice(last);
  if (buffer) pushLine();
}

/**
 * Converts literal Markdown inside existing editor content. Headings, lists and quotes that are
 * already formatted are kept (only inline Markdown inside them is converted).
 */
export function convertMarkdownInHtml(html) {
  const safe = sanitizeRichText(html);
  if (!safe) return "";
  const pieces = [];
  collect(safe, pieces);
  let out = "";
  let lines = [];
  for (const piece of pieces) {
    if ("block" in piece) {
      out += renderLines(lines) + inline(piece.block);
      lines = [];
    } else lines.push(piece.line);
  }
  return sanitizeRichText(out + renderLines(lines));
}
