"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, GripVertical, ImagePlus, Loader2, RefreshCw, Trash2 } from "lucide-react";
import { ACCEPTED_IMAGES, MAX_IMAGE_MB, iconButtonClass, inputClass, mediaToImage } from "@/app/admin/_components/editor/editorUtils";
import { useAdminStore } from "@/app/admin/_lib/AdminStore";

/* eslint-disable @next/next/no-img-element -- previews of stored images */

const hasFiles = (e) => Array.from(e.dataTransfer?.types ?? []).includes("Files");

/**
 * Drag and drop image picker. Picked files are uploaded to the media library right away and the
 * value keeps their permanent address.
 * Single mode: value is { id, url, name, alt } or null, with Replace, Remove and alt text.
 * Multiple mode: value is an array; images can be reordered by dragging or with the arrow buttons.
 */
export default function ImageManager({ id, value, onChange, multiple = false, compact = false, large = false, invalid = false, describedBy }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const { uploadMedia } = useAdminStore();
  const images = multiple ? value ?? [] : value ? [value] : [];

  const addFiles = async (fileList) => {
    if (uploading) return;
    const files = Array.from(fileList ?? []);
    const valid = files.filter((f) => ACCEPTED_IMAGES.split(",").includes(f.type) && f.size <= MAX_IMAGE_MB * 1024 * 1024);
    setError(
      valid.length < files.length ? `Some files were skipped. Use JPG, PNG, WebP, AVIF or GIF images under ${MAX_IMAGE_MB} MB.` : ""
    );
    if (valid.length === 0) return;
    setUploading(true);
    try {
      const { items, errors } = await uploadMedia(multiple ? valid : valid.slice(0, 1));
      if (errors?.length) setError(errors.join(" "));
      const uploaded = items.map(mediaToImage);
      if (uploaded.length === 0) return;
      if (multiple) onChange([...images, ...uploaded]);
      else onChange({ ...uploaded[0], alt: value?.alt || uploaded[0].alt });
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const removeAt = (index) => onChange(multiple ? images.filter((_, i) => i !== index) : null);

  const move = (from, to) => {
    if (to < 0 || to >= images.length || from === to) return;
    const next = [...images];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };

  const dropZoneEvents = {
    onDragOver: (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      setDragOver(true);
    },
    onDragLeave: () => setDragOver(false),
    onDrop: (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      setDragOver(false);
      addFiles(e.dataTransfer.files);
    },
  };

  const fileInput = (
    <input
      ref={inputRef}
      id={id}
      type="file"
      accept={ACCEPTED_IMAGES}
      multiple={multiple}
      disabled={uploading}
      aria-describedby={describedBy}
      className="sr-only"
      onChange={(e) => {
        addFiles(e.target.files);
        e.target.value = "";
      }}
    />
  );

  const dropZone = (
    <label
      htmlFor={id}
      {...dropZoneEvents}
      className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 text-center transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#F2B441] ${
        compact ? "py-5" : large ? "min-h-56 py-12 sm:min-h-72" : "py-8"
      } ${
        dragOver
          ? "border-[#2F7A55] bg-[#2F7A55]/8"
          : invalid
            ? "border-[#B42318]/50 bg-[#B42318]/[0.03]"
            : "border-[#0F2A24]/15 bg-[#F7F9F6] hover:border-[#2F7A55]/60 hover:bg-[#2F7A55]/[0.04]"
      }`}
    >
      {fileInput}
      <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#2F7A55] shadow-sm">
        {uploading ? <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" /> : <ImagePlus aria-hidden="true" className="h-5 w-5" />}
      </span>
      <span className="text-sm font-semibold text-[#0F2A24]" aria-live="polite">
        {uploading ? "Uploading" : dragOver ? "Drop to add" : multiple ? "Drag photos here or browse" : "Drag a photo here or browse"}
      </span>
      <span className="text-xs text-[#0F2A24]/50">JPG, PNG, WebP, AVIF or GIF, up to {MAX_IMAGE_MB} MB</span>
    </label>
  );

  const errorText = error && (
    <p role="alert" className="mt-2 text-xs font-medium text-[#B42318]">
      {error}
    </p>
  );

  // Single image
  if (!multiple) {
    if (!value) return (<div>{dropZone}{errorText}</div>);
    return (
      <div {...dropZoneEvents}>
        <div className={`overflow-hidden rounded-xl border bg-white ${dragOver ? "border-[#2F7A55] ring-4 ring-[#2F7A55]/15" : "border-[#0F2A24]/10"}`}>
          <div className={`relative bg-[#0F2A24]/5 ${compact ? "aspect-[16/9]" : large ? "aspect-[16/9] sm:aspect-[2/1]" : "aspect-[21/9]"}`}>
            <img src={value.url} alt={value.alt || "Selected image preview"} className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center">
            <p className="min-w-0 flex-1 truncate text-xs text-[#0F2A24]/55" title={value.name}>
              {value.name}
            </p>
            <div className="flex gap-2">
              {fileInput}
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={uploading}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#0F2A24]/15 px-3 text-xs font-semibold text-[#0F2A24] hover:bg-[#F7F9F6] disabled:opacity-60"
              >
                {uploading ? <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />}
                {uploading ? "Uploading" : "Replace"}
              </button>
              <button
                type="button"
                onClick={() => removeAt(0)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#B42318]/20 px-3 text-xs font-semibold text-[#B42318] hover:bg-[#B42318]/5"
              >
                <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          </div>
          <div className="border-t border-[#0F2A24]/8 p-3">
            <label htmlFor={`${id}-alt`} className="mb-1 block text-xs font-medium text-[#0F2A24]/60">
              Image description (alt text)
            </label>
            <input
              id={`${id}-alt`}
              type="text"
              value={value.alt}
              onChange={(e) => onChange({ ...value, alt: e.target.value })}
              placeholder="Describe the photo for screen readers"
              className={inputClass}
            />
          </div>
        </div>
        {errorText}
      </div>
    );
  }

  // Gallery
  return (
    <div>
      {dropZone}
      {errorText}
      {images.length > 0 && (
        <>
          <p className="mt-4 mb-2 text-xs text-[#0F2A24]/55">
            {images.length} {images.length === 1 ? "image" : "images"}. Drag to reorder or use the arrows.
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {images.map((image, i) => (
              <li
                key={image.id}
                draggable
                onDragStart={(e) => {
                  setDragIndex(i);
                  e.dataTransfer.effectAllowed = "move";
                  e.dataTransfer.setData("text/plain", image.id);
                }}
                onDragOver={(e) => {
                  if (dragIndex === null) return;
                  e.preventDefault();
                  if (dragIndex !== i) {
                    move(dragIndex, i);
                    setDragIndex(i);
                  }
                }}
                onDrop={(e) => dragIndex !== null && e.preventDefault()}
                onDragEnd={() => setDragIndex(null)}
                className={`group overflow-hidden rounded-xl border bg-white transition-shadow ${
                  dragIndex === i ? "border-[#2F7A55] opacity-60 shadow-lg" : "border-[#0F2A24]/10"
                }`}
              >
                <div className="relative aspect-[4/3] cursor-grab bg-[#0F2A24]/5 active:cursor-grabbing">
                  <img src={image.url} alt={`Gallery image ${i + 1}`} className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute top-2 left-2 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0F2A24] shadow-sm">
                    {i + 1}
                  </span>
                  <GripVertical aria-hidden="true" className="absolute top-2 right-2 h-5 w-5 rounded bg-white/90 p-0.5 text-[#0F2A24]/60" />
                </div>
                <div className="flex items-center justify-between gap-1 px-1.5 py-1">
                  <div className="flex">
                    <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} aria-label={`Move image ${i + 1} earlier`} className={iconButtonClass}>
                      <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(i, i + 1)}
                      disabled={i === images.length - 1}
                      aria-label={`Move image ${i + 1} later`}
                      className={iconButtonClass}
                    >
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeAt(i)}
                    aria-label={`Remove image ${i + 1}`}
                    className={`${iconButtonClass} hover:bg-[#B42318]/8 hover:text-[#B42318]`}
                  >
                    <Trash2 aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
