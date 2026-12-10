"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  FileType2,
  Heading3,
  ImagePlus,
  Loader2,
  Italic,
  Link2,
  List,
  ListOrdered,
  Pilcrow,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
  Unlink,
} from "lucide-react";
import { ACCEPTED_IMAGES, MAX_IMAGE_MB, inputClass } from "@/app/admin/_components/editor/editorUtils";
import { useAdminStore } from "@/app/admin/_lib/AdminStore";
import { pasteContent } from "@/app/admin/_components/editor/pasteContent";
import { convertMarkdownInHtml } from "@/lib/content/markdown";
import { sanitizeRichText } from "@/lib/content/richText";

// Uses the browser's built in editing commands, so no editor library is needed. The HTML it
// produces is sanitized by lib/content/richText.js on the server before saving and again when rendered.

const basicTools = [
  { label: "Bold", icon: Bold, command: "bold", state: true },
  { label: "Italic", icon: Italic, command: "italic", state: true },
  { label: "Subheading", icon: Heading3, command: "formatBlock", arg: "<h3>" },
  { label: "Paragraph", icon: Pilcrow, command: "formatBlock", arg: "<p>" },
  { label: "Bulleted list", icon: List, command: "insertUnorderedList", state: true },
  { label: "Numbered list", icon: ListOrdered, command: "insertOrderedList", state: true },
];

const fullGroups = [
  [
    { label: "Undo", icon: Undo2, command: "undo" },
    { label: "Redo", icon: Redo2, command: "redo" },
  ],
  [
    { label: "Bold", icon: Bold, command: "bold", state: true },
    { label: "Italic", icon: Italic, command: "italic", state: true },
    { label: "Underline", icon: Underline, command: "underline", state: true },
    { label: "Strikethrough", icon: Strikethrough, command: "strikeThrough", state: true },
  ],
  [
    { label: "Align left", icon: AlignLeft, command: "justifyLeft", state: true },
    { label: "Align center", icon: AlignCenter, command: "justifyCenter", state: true },
    { label: "Align right", icon: AlignRight, command: "justifyRight", state: true },
    { label: "Justify", icon: AlignJustify, command: "justifyFull", state: true },
  ],
  [
    { label: "Bulleted list", icon: List, command: "insertUnorderedList", state: true },
    { label: "Numbered list", icon: ListOrdered, command: "insertOrderedList", state: true },
  ],
];

const blockFormats = [
  { value: "p", label: "Paragraph" },
  { value: "h2", label: "Heading" },
  { value: "h3", label: "Subheading" },
  { value: "blockquote", label: "Quote" },
];

const fontSizes = [
  { value: "2", label: "Small" },
  { value: "3", label: "Normal" },
  { value: "5", label: "Large" },
  { value: "6", label: "Extra large" },
];

const swatches = [
  { value: "#0F2A24", label: "Forest green" },
  { value: "#2F7A55", label: "Accent green" },
  { value: "#C8901A", label: "Golden" },
  { value: "#B42318", label: "Red" },
  { value: "#5B6B66", label: "Grey" },
];

const normalizeUrl = (raw) => {
  const url = raw.trim();
  if (!url) return "";
  if (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(url)) return url;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(url)) return `mailto:${url}`;
  return `https://${url}`;
};

const isBlank = (el) => !el?.textContent.trim() && !el?.querySelector("img");

const btnClass = (active) =>
  `grid h-8 w-8 place-items-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B441] ${
    active ? "bg-[#0F2A24] text-white" : "text-[#0F2A24]/70 hover:bg-white hover:text-[#0F2A24]"
  }`;
const selectClass = "h-8 rounded-md border border-[#0F2A24]/12 bg-white px-2 text-xs font-medium text-[#0F2A24] outline-none focus:border-[#2F7A55]";

/**
 * Rich text field. toolbar "basic": bold, italic, subheading, lists. toolbar "full" adds block
 * formats, font size, underline, strikethrough, alignment, text color, links, quotes, inline images,
 * undo and redo. value is an HTML string. Pasted Word, Google Docs and web content keeps its supported
 * formatting, pasted Markdown is converted, and "Convert Markdown" converts Markdown already in the field.
 */
export default function RichTextEditor({ id, value, onChange, labelledBy, describedBy, invalid = false, toolbar = "basic", placeholder = "Start writing..." }) {
  const ref = useRef(null);
  const range = useRef(null);
  const fileRef = useRef(null);
  const [empty, setEmpty] = useState(!value);
  const [active, setActive] = useState({});
  const [block, setBlock] = useState("p");
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const { uploadMedia, notify } = useAdminStore();
  const full = toolbar === "full";

  // Load the initial value once; after that the DOM is the source of truth while typing.
  useEffect(() => {
    if (ref.current && value) ref.current.innerHTML = value;
    setEmpty(isBlank(ref.current));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Remember the selection inside the editor and reflect formatting in the toolbar.
  useEffect(() => {
    const onSelection = () => {
      const sel = document.getSelection();
      if (!sel?.rangeCount || !ref.current?.contains(sel.anchorNode)) return;
      range.current = sel.getRangeAt(0).cloneRange();
      const states = {};
      [...basicTools, ...fullGroups.flat()].forEach((t) => t.state && (states[t.command] = document.queryCommandState(t.command)));
      setActive(states);
      setBlock(String(document.queryCommandValue("formatBlock") || "p").toLowerCase().replace(/[<>]/g, "") || "p");
    };
    document.addEventListener("selectionchange", onSelection);
    return () => document.removeEventListener("selectionchange", onSelection);
  }, []);

  const emit = () => {
    const el = ref.current;
    setEmpty(isBlank(el));
    onChange(isBlank(el) ? "" : el.innerHTML);
  };

  const restore = () => {
    ref.current?.focus();
    if (range.current) {
      const sel = document.getSelection();
      sel.removeAllRanges();
      sel.addRange(range.current);
    }
  };

  const exec = (command, arg) => {
    restore();
    document.execCommand("styleWithCSS", false, ["foreColor", "fontSize"].includes(command));
    document.execCommand(command, false, arg);
    emit();
  };

  const applyLink = (e) => {
    e.preventDefault();
    const url = normalizeUrl(linkUrl);
    if (url) exec("createLink", url);
    setLinkOpen(false);
    setLinkUrl("");
  };

  // Inline images are uploaded to the media library first; the article stores the permanent address.
  const insertImage = async (file) => {
    if (!file || uploading) return;
    if (!ACCEPTED_IMAGES.split(",").includes(file.type) || file.size > MAX_IMAGE_MB * 1024 * 1024) {
      notify(`Use a JPG, PNG, WebP, AVIF or GIF image under ${MAX_IMAGE_MB} MB.`, "error");
      return;
    }
    setUploading(true);
    try {
      const { items, errors } = await uploadMedia([file]);
      const media = items[0];
      if (!media) throw new Error(errors?.[0] ?? "The image could not be uploaded.");
      exec("insertImage", media.url);
      ref.current?.querySelectorAll(`img[src="${media.url}"]`).forEach((img) => img.setAttribute("alt", media.alt || media.name));
      emit();
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setUploading(false);
    }
  };

  // Rich clipboard content and Markdown are inserted as formatted HTML; anything else as plain text.
  const onPaste = (e) => {
    e.preventDefault();
    const pasted = pasteContent(e.clipboardData);
    if (pasted?.html) document.execCommand("insertHTML", false, pasted.html);
    else document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
    if (pasted?.skippedImages) notify("Pasted images were left out. Add images with the image button so they are stored permanently.", "error");
    emit();
  };

  // Converts literal Markdown already in this field (e.g. content pasted before Markdown support).
  const convertMarkdown = () => {
    const el = ref.current;
    if (!el) return;
    const current = el.innerHTML;
    const converted = convertMarkdownInHtml(current);
    if (converted === sanitizeRichText(current)) {
      notify("No Markdown found in this field.");
      return;
    }
    el.focus();
    document.getSelection().selectAllChildren(el);
    if (!document.execCommand("insertHTML", false, converted)) el.innerHTML = converted;
    emit();
    notify("Markdown converted to formatting. Review it, then save. Use Undo or leave without saving to discard.");
  };

  const toolButton = (tool) => (
    <button
      key={tool.label}
      type="button"
      title={tool.label}
      aria-label={tool.label}
      aria-pressed={tool.state ? !!active[tool.command] : undefined}
      aria-controls={id}
      onMouseDown={(e) => e.preventDefault()} // keep the text selection
      onClick={() => exec(tool.command, tool.arg)}
      className={btnClass(tool.state && active[tool.command])}
    >
      <tool.icon aria-hidden="true" className="h-4 w-4" />
    </button>
  );
  const markdownButton = (
    <button
      type="button"
      title="Convert Markdown (**bold**, ## headings, - lists) in this field to formatting"
      aria-label="Convert Markdown to formatting"
      aria-controls={id}
      onMouseDown={(e) => e.preventDefault()}
      onClick={convertMarkdown}
      className={btnClass(false)}
    >
      <FileType2 aria-hidden="true" className="h-4 w-4" />
    </button>
  );
  const divider = (key) => <span key={key} aria-hidden="true" className="mx-1 h-5 w-px self-center bg-[#0F2A24]/12" />;

  return (
    <div
      className={`overflow-hidden rounded-lg border bg-white transition-colors focus-within:ring-4 ${
        invalid ? "border-[#B42318] focus-within:ring-[#B42318]/15" : "border-[#0F2A24]/15 focus-within:border-[#2F7A55] focus-within:ring-[#2F7A55]/15"
      }`}
    >
      <div role="toolbar" aria-label="Text formatting" className="flex flex-wrap items-center gap-0.5 border-b border-[#0F2A24]/8 bg-[#F7F9F6] p-1.5">
        {!full && basicTools.map(toolButton)}
        {!full && divider("db")}
        {!full && markdownButton}
        {full && (
          <>
            {fullGroups[0].map(toolButton)}
            {divider("d0")}
            <select aria-label="Text style" value={blockFormats.some((f) => f.value === block) ? block : "p"} onChange={(e) => exec("formatBlock", `<${e.target.value}>`)} className={selectClass}>
              {blockFormats.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
            <select aria-label="Font size" defaultValue="" onChange={(e) => (exec("fontSize", e.target.value), (e.target.value = ""))} className={`${selectClass} ml-1`}>
              <option value="" disabled>
                Size
              </option>
              {fontSizes.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
            {divider("d1")}
            {fullGroups[1].map(toolButton)}
            {divider("d2")}
            <div role="group" aria-label="Text color" className="flex items-center gap-1 px-1">
              {swatches.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  title={`Text color: ${s.label}`}
                  aria-label={`Text color: ${s.label}`}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => exec("foreColor", s.value)}
                  className="h-5 w-5 rounded-full ring-1 ring-black/10 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F2B441]"
                  style={{ backgroundColor: s.value }}
                />
              ))}
              <label title="Custom text color" className="relative h-5 w-5 cursor-pointer overflow-hidden rounded-full bg-[conic-gradient(red,yellow,lime,cyan,blue,magenta,red)] ring-1 ring-black/10">
                <span className="sr-only">Custom text color</span>
                <input type="color" onChange={(e) => exec("foreColor", e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" />
              </label>
            </div>
            {divider("d3")}
            {fullGroups[2].map(toolButton)}
            {divider("d4")}
            {fullGroups[3].map(toolButton)}
            {divider("d5")}
            <button
              type="button"
              title="Add link"
              aria-label="Add link"
              aria-expanded={linkOpen}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setLinkOpen((o) => !o)}
              className={btnClass(linkOpen)}
            >
              <Link2 aria-hidden="true" className="h-4 w-4" />
            </button>
            {toolButton({ label: "Remove link", icon: Unlink, command: "unlink" })}
            <button type="button" title={uploading ? "Uploading image" : "Insert image"} aria-label={uploading ? "Uploading image" : "Insert image"} disabled={uploading} onMouseDown={(e) => e.preventDefault()} onClick={() => fileRef.current?.click()} className={btnClass(false)}>
              {uploading ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <ImagePlus aria-hidden="true" className="h-4 w-4" />}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept={ACCEPTED_IMAGES}
              tabIndex={-1}
              aria-hidden="true"
              className="hidden"
              onChange={(e) => {
                insertImage(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            {divider("d6")}
            {markdownButton}
          </>
        )}
      </div>

      {linkOpen && (
        <form onSubmit={applyLink} className="flex flex-wrap items-center gap-2 border-b border-[#0F2A24]/8 bg-white p-2">
          <label htmlFor={`${id}-link`} className="text-xs font-semibold text-[#0F2A24]/70">
            Link address
          </label>
          <input
            id={`${id}-link`}
            type="text"
            autoFocus
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://example.com or /contact"
            className={`${inputClass} h-8 min-w-0 flex-1 py-1`}
          />
          <button type="submit" className="h-8 rounded-md bg-[#0F2A24] px-3 text-xs font-semibold text-white hover:bg-[#1a3d35]">
            Apply
          </button>
          <button type="button" onClick={() => setLinkOpen(false)} className="h-8 rounded-md px-3 text-xs font-semibold text-[#0F2A24]/70 hover:bg-[#0F2A24]/5">
            Cancel
          </button>
          <p className="w-full text-[11px] text-[#0F2A24]/50">Select text first; the link is applied to the selection.</p>
        </form>
      )}

      <div className="relative">
        {empty && (
          <p aria-hidden="true" className="pointer-events-none absolute top-3 left-3.5 text-sm text-[#0F2A24]/35">
            {placeholder}
          </p>
        )}
        <div
          ref={ref}
          id={id}
          role="textbox"
          aria-multiline="true"
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          contentEditable
          suppressContentEditableWarning
          onInput={emit}
          onBlur={emit}
          onPaste={onPaste}
          className={`${full ? "min-h-80 max-h-[70vh] overflow-y-auto" : "min-h-40"} px-3.5 py-3 text-sm leading-relaxed text-[#0F2A24] outline-none [&_a]:text-[#2F7A55] [&_a]:underline [&_blockquote]:my-3 [&_blockquote]:border-l-4 [&_blockquote]:border-[#F2B441] [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mt-4 [&_h2]:mb-1 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-3 [&_h3]:mb-1 [&_h3]:text-base [&_h3]:font-bold [&_img]:my-3 [&_img]:max-w-full [&_img]:rounded-lg [&_li]:my-0.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-1.5 [&_ul]:list-disc [&_ul]:pl-5`}
        />
      </div>
    </div>
  );
}
