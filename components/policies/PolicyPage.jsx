import SupportHero from "@/components/support/SupportHero";
import ContactCTA from "@/components/contact/ContactCTA";
import RichTextRenderer from "@/components/content/RichTextRenderer";
import { policyAssistance, policyDraftNote } from "@/data/policies";
import { isRichTextEmpty } from "@/lib/content/richText";
import { seoMetadata } from "@/lib/content/seo";

const TOC_MIN_SECTIONS = 5;

/** Builds metadata for a policy page. Drafts are kept out of search engines until approved. */
export function policyMetadata(policy, seo = {}) {
  return seoMetadata(seo, {
    path: `/${policy.slug}`,
    fallback: { title: `${policy.title} | Tripophile`, description: policy.intro },
    robots: policy.status === "approved" ? undefined : { index: false, follow: true },
  });
}

const hasWording = (section) => !isRichTextEmpty(section.body ?? "");

/**
 * Shared layout for every policy page. policy: see data/policies.js.
 * Sections show approved `paragraphs` when supplied, otherwise the draft `covers` outline.
 */
export default function PolicyPage({ policy }) {
  const isDraft = policy.status !== "approved";
  const showToc = policy.sections.length >= TOC_MIN_SECTIONS;

  return (
    <>
      <SupportHero
        content={{ label: "Policies", heading: policy.heading, accent: policy.accent, description: policy.intro }}
        breadcrumb={[{ label: "Home", href: "/" }, { label: policy.title }]}
      />

      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:py-16">
        {/* Discreet status line; drafts are also noindex (see policyMetadata). */}
        {isDraft ? (
          <p className="text-sm text-[#0F2A24]/50">Pending approval. This policy is not yet final.</p>
        ) : (
          policy.lastUpdated && <p className="text-sm text-[#0F2A24]/50">Last updated: {policy.lastUpdated}</p>
        )}

        {showToc && (
          <nav aria-labelledby="policy-toc" className="mt-5 rounded-2xl border border-[#0F2A24]/10 bg-white p-6">
            <h2 id="policy-toc" className="text-xs font-bold tracking-[0.25em] text-[#2F7A55] uppercase">
              On this page
            </h2>
            <ol className="mt-4 grid gap-2 text-[15px] sm:grid-cols-2">
              {policy.sections.map((section, i) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-[#0F2A24]/75 transition-colors hover:text-[#2F7A55]">
                    {i + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="mt-10 space-y-10">
          {policy.sections.map((section, i) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28">
              <h2 id={`${section.id}-title`} className="flex gap-3 font-display text-xl font-bold tracking-tight text-[#0F2A24] sm:text-2xl">
                <span className="text-[#2F7A55]">{i + 1}.</span>
                {section.title}
              </h2>
              {!isDraft && hasWording(section) ? (
                <RichTextRenderer html={section.body} className="mt-3 !text-[15px] sm:!text-base" />
              ) : section.paragraphs?.length ? (
                <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-[#0F2A24]/75 sm:text-base">
                  {section.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              ) : (
                <div className="mt-3 text-[15px] leading-relaxed text-[#0F2A24]/65 sm:text-base">
                  <p className="italic">{policyDraftNote}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-[#2F7A55]">
                    {section.covers.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>

      <ContactCTA content={policyAssistance} />
    </>
  );
}
