import { sanitizeRichText } from "@/lib/content/richText";
import { looksLikeMarkdown, markdownToHtml } from "@/lib/content/markdown";

// Turns clipboard content into editor HTML. Word, Google Docs and web pages express much of their
// formatting through inline styles (font-weight, font-style, text-decoration) or Office specific
// markup; this maps it to the tags the editor supports, then the shared sanitizer removes the rest.
// Browser only (uses DOMParser).

const STRUCTURE = /<(p|h[1-6]|ul|ol|li|blockquote|table)[\s>]|mso-/i;
const INLINE_FORMAT = /<(strong|b|em|i|u|s|a|img)[\s>]|font-weight|font-style|text-decoration/i;
// Body text colours (black, greys, the site's own dark green) come with almost every paste and would
// override the article style; only real accent colours are kept. The browser reports colours as rgb().
const isTextColor = (color) => {
  const [r, g, b] = (color.match(/[\d.]+/g) ?? []).map(Number);
  if (![r, g, b].every(Number.isFinite)) return true;
  return Math.max(r, g, b) - Math.min(r, g, b) <= 40 || Math.max(r, g, b) < 70;
};
const HEADING_OR_BOLD = /^(H[1-6]|B|STRONG|TH)$/;

const unwrap = (el) => el.replaceWith(...el.childNodes);
const wrapContents = (el, tag) => {
  const wrapper = el.ownerDocument.createElement(tag);
  wrapper.append(...el.childNodes);
  el.append(wrapper);
};

/** Maps style based formatting to tags and keeps only the colour and alignment worth preserving. */
function normalizeStyles(el) {
  const style = el.style;
  const weight = style.fontWeight;
  const bold = weight === "bold" || weight === "bolder" || Number(weight) >= 600;
  const notBold = weight === "normal" || (Number(weight) > 0 && Number(weight) < 600);
  const decoration = `${style.textDecoration} ${style.textDecorationLine}`;
  const inLink = !!el.closest("a"); // links keep the site's link style

  // Google Docs wraps the whole paste in <b style="font-weight:normal">.
  if ((el.tagName === "B" || el.tagName === "STRONG") && notBold) return unwrap(el);
  if (bold && !HEADING_OR_BOLD.test(el.tagName)) wrapContents(el, "strong");
  if (style.fontStyle === "italic" && !/^(I|EM)$/.test(el.tagName)) wrapContents(el, "em");
  if (/underline/.test(decoration) && el.tagName !== "U" && !inLink) wrapContents(el, "u");
  if (/line-through/.test(decoration) && !/^(S|DEL|STRIKE)$/.test(el.tagName)) wrapContents(el, "s");

  const keep = [];
  const color = style.color.trim();
  if (color && !inLink && !isTextColor(color)) keep.push(`color: ${color}`);
  const align = style.textAlign;
  if (/^(center|right|justify)$/.test(align)) keep.push(`text-align: ${align}`);
  if (keep.length) el.setAttribute("style", keep.join("; "));
  else el.removeAttribute("style");
}

/** Word list paragraphs (class MsoListParagraph..., style mso-list) become real lists. */
function convertWordLists(body) {
  const isItem = (n) => n?.nodeType === 1 && n.tagName === "P" && (/MsoListParagraph/i.test(n.className) || /mso-list/i.test(n.getAttribute("style") ?? ""));
  const listId = (n) => (n.getAttribute("style") ?? "").match(/mso-list:\s*(l\d+)/i)?.[1] ?? "";
  for (const first of [...body.querySelectorAll("p")]) {
    if (!first.isConnected || !isItem(first)) continue;
    const items = [];
    for (let n = first; isItem(n) && listId(n) === listId(first); n = n.nextElementSibling) items.push(n);
    const marker = items[0].querySelector('[style*="mso-list" i]')?.textContent.trim() ?? "";
    const list = body.ownerDocument.createElement(/^[\dA-Za-z]{1,3}[.)]$/.test(marker) ? "ol" : "ul");
    for (const p of items) {
      p.querySelectorAll('[style*="mso-list:ignore" i], [style*="mso-list: ignore" i]').forEach((m) => m.remove());
      const li = body.ownerDocument.createElement("li");
      li.append(...p.childNodes);
      list.append(li);
    }
    items[0].before(list);
    items.forEach((p) => p.remove());
  }
}

/** Cleans rich clipboard HTML into editor HTML. Returns { html, skippedImages }. */
export function cleanPastedHtml(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const body = doc.body;
  body.querySelectorAll("style, meta, link, script, title, xml").forEach((n) => n.remove());
  [...body.querySelectorAll("*")].filter((el) => el.tagName.includes(":")).forEach(unwrap); // <o:p> and similar Office tags
  convertWordLists(body);
  [...body.querySelectorAll("[style]")].reverse().forEach(normalizeStyles);
  // A paragraph inside a list item would add paragraph spacing to every item.
  body.querySelectorAll("li > p").forEach((p) => {
    if (p.nextElementSibling) p.after(doc.createElement("br"));
    unwrap(p);
  });
  // Table rows become paragraphs with their cells separated, since tables are not supported.
  body.querySelectorAll("tr").forEach((tr) => {
    const p = doc.createElement("p");
    p.textContent = [...tr.children].map((cell) => cell.textContent.trim()).filter(Boolean).join(" | ");
    tr.closest("table")?.before(p);
  });
  body.querySelectorAll("table").forEach((t) => t.remove());
  // Images from other documents (Google, Word, data or blob addresses) cannot be stored permanently.
  let skippedImages = 0;
  body.querySelectorAll("img").forEach((img) => {
    if (!sanitizeRichText(img.outerHTML)) {
      img.remove();
      skippedImages++;
    }
  });
  body.querySelectorAll("br.Apple-interchange-newline").forEach((br) => br.remove());
  // Blocks left empty (e.g. after removing an image) are dropped.
  [...body.querySelectorAll("p, div, span, h1, h2, h3, h4, h5, h6, li")].reverse().forEach((el) => {
    if (!el.textContent.replace(/\u00a0/g, " ").trim() && !el.querySelector("img, br")) el.remove();
  });
  return { html: sanitizeRichText(body.innerHTML), skippedImages };
}

/**
 * Decides how to paste: rich HTML (Word, Google Docs, web pages), Markdown text, or plain text.
 * Returns { html, skippedImages } or null to paste as plain text.
 */
export function pasteContent(clipboard) {
  const html = clipboard.getData("text/html");
  const text = clipboard.getData("text/plain");
  // Code editors put syntax coloured HTML on the clipboard, so HTML with only inline styling defers to
  // Markdown when the text is Markdown.
  if (html && (STRUCTURE.test(html) || (INLINE_FORMAT.test(html) && !looksLikeMarkdown(text)))) {
    const result = cleanPastedHtml(html);
    if (result.html) return result;
  }
  if (looksLikeMarkdown(text)) return { html: markdownToHtml(text), skippedImages: 0 };
  return null;
}
