import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DestinationHeading from "@/components/destinations/DestinationHeading";
import PackageCard from "@/components/destinations/PackageCard";

/**
 * Grid of a destination's tour packages (admin Packages), using the shared package card.
 * content: { id, title, subtitle, packages: [card], moreHref?, moreLabel? }
 * Used on destination pages, the package list page and below a package as "more packages".
 */
export default function PackageListing({ content }) {
  const { id = "packages", title, subtitle, packages = [], moreHref, moreLabel = "View all packages" } = content;
  if (!packages.length) return null;
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={`${id}-heading`} title={title} subtitle={subtitle} />
        {/* One or two packages are centred at card width instead of leaving empty columns. */}
        <ul className={`mx-auto mt-6 grid gap-5 ${packages.length === 1 ? "max-w-sm" : packages.length === 2 ? "max-w-3xl sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {packages.map((pkg) => (
            <li key={pkg.id}>
              <PackageCard pkg={pkg} />
            </li>
          ))}
        </ul>
        {moreHref && (
          <p className="mt-6 text-center">
            <Link href={moreHref} className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F7A55] underline-offset-4 hover:underline">
              {moreLabel}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
