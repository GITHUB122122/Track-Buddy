// Allowlist sanitizer for rich text written in the admin editors. Runs in the browser (DOMParser).
// Keep this as the single place that decides which HTML may be rendered; a future server should
// apply an equivalent sanitizer before storing content.

const ALLOWED = new Set(["P", "BR", "STRONG", "B", "EM", "I", "U", "S", "STRIKE", "DEL", "H2", "H3", "H4", "UL", "OL", "LI", "BLOCKQUOTE", "A", "IMG", "SPAN", "DIV"]);
const DROP = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "TEMPLATE", "SVG", "MATH", "VIDEO", "AUDIO", "FORM", "INPUT", "BUTTON", "TEXTAREA", "SELECT", "LINK", "META"]);

const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;
const SAFE_SRC = /^(https:\/\/|blob:|data:image\/(png|jpe?g|gif|webp|avif);base64,|\/(?!\/))/i;
const SAFE_COLOR = /^(#[0-9a-f]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(,\s*[\d.]+\s*)?\))$/i;
const SAFE_SIZE = /^(x-small|small|medium|large|x-large|xx-large|\d{1,2}(\.\d+)?(px|rem|em))$/i;
const SAFE_ALIGN = /^(left|right|center|justify|start|end)$/i;

const cleanStyle = (el) => {
  const keep = [];
  const { color, fontSize, textAlign } = el.style;
  if (color && SAFE_COLOR.test(color.replace(/\s+/g, " ").trim())) keep.push(`color: ${color}`);
  if (fontSize && SAFE_SIZE.test(fontSize)) keep.push(`font-size: ${fontSize}`);
  if (textAlign && SAFE_ALIGN.test(textAlign)) keep.push(`text-align: ${textAlign}`);
  return keep.join("; ");
};

/** Returns HTML that only contains basic formatting, safe links, images and a few inline styles. */
export function sanitizeHtml(html) {
  if (!html || typeof window === "undefined") return "";
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");

  const clean = (node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) return;
      if (child.nodeType !== Node.ELEMENT_NODE || DROP.has(child.tagName)) return child.remove();
      clean(child);

      // Legacy tags produced by some browsers' editing commands.
      if (child.tagName === "FONT") {
        const span = doc.createElement("span");
        const color = child.getAttribute("color");
        if (color && SAFE_COLOR.test(color)) span.style.color = color;
        span.append(...child.childNodes);
        child.replaceWith(span);
        return;
      }
      if (child.tagName === "H1") {
        const h = doc.createElement("h2");
        h.append(...child.childNodes);
        child.replaceWith(h);
        return;
      }
      if (!ALLOWED.has(child.tagName)) return child.replaceWith(...child.childNodes);

      const href = child.getAttribute("href");
      const src = child.getAttribute("src");
      const alt = child.getAttribute("alt");
      const style = cleanStyle(child);
      Array.from(child.attributes).forEach((attr) => child.removeAttribute(attr.name));
      if (style) child.setAttribute("style", style);

      if (child.tagName === "A") {
        if (href && SAFE_HREF.test(href.trim())) {
          child.setAttribute("href", href.trim());
          if (/^https?:/i.test(href.trim())) {
            child.setAttribute("target", "_blank");
            child.setAttribute("rel", "noopener noreferrer");
          }
        } else child.replaceWith(...child.childNodes);
      }
      if (child.tagName === "IMG") {
        if (!src || !SAFE_SRC.test(src.trim())) return child.remove();
        child.setAttribute("src", src.trim());
        child.setAttribute("alt", alt ?? "");
        child.setAttribute("loading", "lazy");
      }
    });
  };

  const root = doc.body.firstElementChild;
  clean(root);
  return root.innerHTML;
}

/** Plain text of an HTML string, for excerpts, search and reading time. */
export const htmlToText = (html = "") => html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
