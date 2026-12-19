"use client";

import PackageDetailPage from "@/components/packages/PackageDetailPage";
import { destinationPackageCards } from "@/lib/content/packageView";
import { EmptyPreviewNote } from "@/app/admin/_components/preview/previewBlocks";

const titleCase = (slug = "") => slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/** Package preview: the public package template rendering the unsaved editor values. */
export default function PackagePreview({ data }) {
  const { previewContext, ...values } = data;
  const found = (previewContext?.destinations ?? []).find((d) => d.slug === values.destination);
  const destination = values.destination ? { name: found?.name || titleCase(values.destination), slug: values.destination } : null;
  const others = values.destination ? destinationPackageCards(values.destination, previewContext?.packages ?? [], { exclude: values.slug }) : [];
  return <PackageDetailPage data={values} destination={destination} others={others} emptyNote={<EmptyPreviewNote singular="package" />} />;
}
