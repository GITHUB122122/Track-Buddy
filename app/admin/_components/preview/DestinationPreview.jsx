"use client";

import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import DestinationHero from "@/components/destinations/DestinationHero";
import DestinationHeading from "@/components/destinations/DestinationHeading";
import { sectionRegistry } from "@/components/destinations/sectionRegistry";
import { formatINR } from "@/utils/formatters";
import { EmptyPreviewNote, GallerySection, OverviewSection, PreviewHero, filled, filledItems } from "@/app/admin/_components/preview/previewBlocks";

const toCards = (items, name) =>
  filledItems(items, "title").map((item) => ({
    id: item._id,
    title: item.title,
    text: item.text,
    image: item.image?.url,
    imageAlt: item.image?.alt || `${item.title}, ${name}`,
  }));

/**
 * Destination page preview. The hero and the mapped sections go through the same components
 * and section registry as the public destination template; overview, gallery and custom sections
 * are preview-only blocks until the public template gains matching section types.
 */
export default function DestinationPreview({ data }) {
  const name = filled(data.name) ? data.name.trim() : "Untitled destination";
  const heading = filled(data.heroHeading) ? data.heroHeading.trim() : `Explore ${name}`;
  const price = Number(data.heroPrice);
  const originalPrice = Number(data.heroOriginalPrice);
  const cta = filled(data.heroCta) ? data.heroCta : "Explore Treks";

  const sections = [];
  const quickFacts = filledItems(data.quickFacts, "label");
  if (quickFacts.length) sections.push({ type: "quick-facts", id: "quick-facts", label: `${name} at a glance`, items: quickFacts });
  sections.push({ type: "overview" });
  const attractions = toCards(data.attractions, name);
  if (attractions.length)
    sections.push({ type: "experience-grid", id: "attractions", title: { lead: "Popular ", highlight: "attractions", tail: "" }, items: attractions });
  const seasons = filledItems(data.seasons, "name").map((s) => ({
    id: s._id,
    name: s.name,
    months: s.months,
    text: s.text,
    image: s.image?.url,
    imageAlt: s.image?.alt || `${name} in ${s.name}`,
  }));
  if (seasons.length) sections.push({ type: "seasons", id: "seasons", title: { lead: "Best time to ", highlight: "visit", tail: "" }, items: seasons });
  const experiences = toCards(data.experiences, name);
  if (experiences.length)
    sections.push({ type: "experience-grid", id: "experiences", title: { lead: "Featured ", highlight: "experiences", tail: "" }, items: experiences });
  sections.push({ type: "gallery" }, { type: "custom" });
  const faqs = filledItems(data.faqs, "question");
  if (faqs.length) sections.push({ type: "faq", id: "faq", title: { lead: "Frequently asked ", highlight: "questions", tail: "" }, items: faqs, defaultOpen: 0 });

  const customSections = data.customSections.filter((s) => filled(s.heading) || filled(s.body));
  const hasContent = quickFacts.length || attractions.length || seasons.length || experiences.length || faqs.length || data.gallery.length || filled(data.summary);

  // The public hero always shows a price and an original price, so it is used once both are set.
  const canUsePublicHero = price > 0 && originalPrice > 0;

  return (
    <>
      {canUsePublicHero ? (
        <DestinationHero
          heading={heading}
          label={`Featured ${name} journeys`}
          slides={[
            {
              id: "preview",
              heading,
              accent: filled(data.heroAccent) ? data.heroAccent.trim() : undefined,
              description: data.heroSubtitle,
              price,
              originalPrice,
              cta,
              image: data.heroImage?.url,
              imageAlt: data.heroImage?.alt || name,
            },
          ]}
        />
      ) : (
        <PreviewHero image={data.heroImage} eyebrow={[data.region, data.location].filter(filled).join(", ")} title={heading} accent={data.heroAccent?.trim()} description={data.heroSubtitle}>
          {price > 0 && (
            <p className="mt-6 flex flex-wrap items-baseline gap-x-3 text-white">
              <span className="text-sm font-medium text-white/80">Starting from</span>
              <span className="text-[28px] leading-none font-bold text-[#F2B441] sm:text-[34px]">{formatINR(price)}</span>
            </p>
          )}
          <Button type="button" size="md" className="mt-7">
            {cta}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </PreviewHero>
      )}

      {sections.map((section, i) => {
        let content = null;
        if (section.type === "overview") {
          content = <OverviewSection title={{ lead: "Discover ", highlight: name, tail: "" }} summary={data.summary} introduction={data.introduction} />;
        } else if (section.type === "gallery") {
          content = <GallerySection images={data.gallery} name={name} title={{ lead: `${name} in `, highlight: "pictures", tail: "" }} />;
        } else if (section.type === "custom") {
          content = customSections.map((s, j) => (
            <section key={s._id} aria-labelledby={`custom-${j}-heading`} className="py-10 lg:py-12">
              <div className="mx-auto max-w-3xl px-5 sm:px-8">
                {filled(s.heading) && (
                  <DestinationHeading id={`custom-${j}-heading`} title={{ lead: s.heading, highlight: "", tail: "" }} />
                )}
                {filled(s.body) && <p className="mt-5 text-base leading-relaxed whitespace-pre-line text-[#0F2A24]/75 sm:text-[17px]">{s.body}</p>}
              </div>
            </section>
          ));
        } else {
          content = sectionRegistry[section.type](section);
        }
        return <Fragment key={section.id ?? `${section.type}-${i}`}>{content}</Fragment>;
      })}

      {!hasContent && <EmptyPreviewNote singular="destination" />}
    </>
  );
}
