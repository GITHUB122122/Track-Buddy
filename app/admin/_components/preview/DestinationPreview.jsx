"use client";

import DestinationPage from "@/components/destinations/DestinationPage";
import { buildDestination } from "@/lib/content/destinationView";
import { EmptyPreviewNote } from "@/app/admin/_components/preview/previewBlocks";

/** Destination preview: the public destination template rendering the unsaved editor values. */
export default function DestinationPreview({ data }) {
  const destination = buildDestination(data);
  return (
    <>
      <DestinationPage destination={destination} />
      {destination.isEmpty && <EmptyPreviewNote singular="destination" />}
    </>
  );
}
