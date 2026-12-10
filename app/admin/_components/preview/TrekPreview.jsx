"use client";

import TrekDetailPage from "@/components/treks/TrekDetailPage";
import { EmptyPreviewNote } from "@/app/admin/_components/preview/previewBlocks";

/** Trek preview: the public trek page template rendering the unsaved editor values. */
export default function TrekPreview({ data }) {
  return <TrekDetailPage data={data} emptyNote={<EmptyPreviewNote singular="trek" />} />;
}
