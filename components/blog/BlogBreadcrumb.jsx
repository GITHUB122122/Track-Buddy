import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function BlogBreadcrumb({ title }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-6 sm:px-8 lg:pt-8">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#0F2A24]/55">
        <li>
          <Link href="/" className="transition-colors hover:text-[#2F7A55]">
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5" />
        </li>
        <li>
          <Link href="/blog" className="transition-colors hover:text-[#2F7A55]">
            Blog
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5" />
        </li>
        <li aria-current="page" className="min-w-0 font-medium text-[#0F2A24]">
          {title}
        </li>
      </ol>
    </nav>
  );
}
