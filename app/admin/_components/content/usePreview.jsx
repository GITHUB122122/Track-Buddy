"use client";

import { useCallback, useState } from "react";
import { Eye, ExternalLink } from "lucide-react";
import PreviewPanel from "@/app/admin/_components/editor/PreviewPanel";

const LIVE_STATUSES = ["Published", "Approved", "Active"];

/** True when an item is live and has an existing public page to open. */
export const hasPublicPage = (item) => !!item.publicPath && LIVE_STATUSES.includes(item.status);

/**
 * Full-screen preview for content opened from a table. Returns `open(previewType, item, title)`
 * and the overlay node to render.
 */
export function usePreview() {
  const [preview, setPreview] = useState(null);
  const open = useCallback((type, data, title) => setPreview({ type, data, title }), []);
  const close = useCallback(() => setPreview(null), []);
  const node = preview && <PreviewPanel layout="overlay" type={preview.type} data={preview.data} title={preview.title || "Untitled"} onBack={close} />;
  return { open, node };
}

/**
 * The View action for a table row: the real public page in a new tab when it exists and the item
 * is live; otherwise an internal preview of the current local content.
 */
export function viewAction(item, { previewType, title, openPreview }) {
  if (hasPublicPage(item)) {
    return { label: `View ${title} on the website (opens in a new tab)`, icon: ExternalLink, href: item.publicPath, external: true };
  }
  return { label: `Preview ${title}`, icon: Eye, onClick: () => openPreview(previewType, item, title) };
}
