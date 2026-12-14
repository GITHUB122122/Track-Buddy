import Link from "next/link";
import { ChevronRight } from "lucide-react";
import PageHeader from "@/app/admin/_components/PageHeader";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";
import { SITE_PAGES } from "@/lib/content/sitePages";
import { connectToDatabase } from "@/lib/mongodb";
import SitePage from "@/models/SitePage";

export const metadata = adminMetadata({ title: "Pages & Policies" });

const GROUPS = [
  { id: "Pages", text: "Headings, copy, images and search settings of the standalone pages." },
  { id: "Policies", text: "Policy wording and approval. Draft policies stay out of search results." },
  { id: "Site", text: "Menu labels, footer text and footer links shown on every page." },
];

export default async function AdminPagesPage() {
  await requireAdmin();
  await connectToDatabase();
  const saved = new Map((await SitePage.find().select("key updatedAt").lean()).map((d) => [d.key, d.updatedAt]));
  return (
    <>
      <PageHeader title="Pages & Policies" description="Edit the website pages that are not treks, destinations or blogs. Until a page is saved here it shows its current content." />
      <div className="space-y-8">
        {GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`group-${group.id}`}>
            <h2 id={`group-${group.id}`} className="font-display text-lg font-bold text-[#0F2A24]">
              {group.id}
            </h2>
            <p className="mt-1 text-sm text-[#0F2A24]/60">{group.text}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {Object.entries(SITE_PAGES)
                .filter(([, page]) => page.group === group.id)
                .map(([key, page]) => {
                  const updated = saved.get(key);
                  return (
                    <li key={key}>
                      <Link
                        href={`/admin/pages/${key}`}
                        className="group flex items-center justify-between gap-4 rounded-2xl border border-[#0F2A24]/10 bg-white p-5 transition-colors hover:border-[#2F7A55]/40"
                      >
                        <span>
                          <span className="block font-semibold text-[#0F2A24]">{page.label}</span>
                          <span className="mt-1 block text-xs text-[#0F2A24]/55">
                            {page.path ?? "Every page"} ·{" "}
                            {updated ? `Edited ${new Date(updated).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}` : "Current content"}
                          </span>
                        </span>
                        <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[#0F2A24]/40 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
