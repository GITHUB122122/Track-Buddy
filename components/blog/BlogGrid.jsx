"use client";

import { useState } from "react";
import BlogFilters from "@/components/blog/BlogFilters";
import BlogCard from "@/components/blog/BlogCard";

/** Category filters and the article grid. Filtering happens in the browser without a reload. */
export default function BlogGrid({ articles, categories, emptyState }) {
  const [active, setActive] = useState(categories[0]);
  const visible = active === categories[0] ? articles : articles.filter((a) => a.category === active);

  return (
    <>
      <BlogFilters categories={categories} active={active} onChange={setActive} />

      <p aria-live="polite" className="sr-only">
        {visible.length} {visible.length === 1 ? "article" : "articles"} shown
      </p>

      {visible.length > 0 ? (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-7">
          {visible.map((article) => (
            <li key={article.slug}>
              <BlogCard article={article} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mx-auto mt-10 max-w-xl rounded-[20px] border border-dashed border-[#0F2A24]/20 bg-white/70 px-6 py-12 text-center lg:mt-12">
          <p className="text-base leading-relaxed text-[#0F2A24]/70">{emptyState}</p>
          <button
            type="button"
            onClick={() => setActive(categories[0])}
            className="mt-5 text-sm font-semibold text-[#2F7A55] underline underline-offset-4 hover:text-[#0F2A24]"
          >
            Show {categories[0]}
          </button>
        </div>
      )}
    </>
  );
}
