import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import RichTextRenderer from "@/components/content/RichTextRenderer";

/** Article body: the rich text written in the admin editor, in the journal typography. */
export default function BlogArticle({ article, emptyNote = null }) {
  return (
    <article aria-label={article.title} className="min-w-0">
      <div className="max-w-[46rem]">
        <RichTextRenderer html={article.content} className="[&>p:first-child]:text-[#0F2A24]/85 sm:[&>p:first-child]:text-lg" />
        {emptyNote}

        <div className="mt-14 border-t border-[#0F2A24]/10 pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2A24] transition-colors hover:text-[#2F7A55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B441]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to All Blogs
          </Link>
        </div>
      </div>
    </article>
  );
}
