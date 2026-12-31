import { connection } from "next/server";
import BlogHero from "@/components/blog/BlogHero";
import BlogGrid from "@/components/blog/BlogGrid";
import AboutHeading from "@/components/about/AboutHeading";
import { blogCategories, blogListing } from "@/data/blog";
import { getPublishedArticles } from "@/lib/content/public";
import { seoMetadata } from "@/lib/content/seo";
import { toCard } from "@/lib/content/blogView";

export const metadata = seoMetadata({
  title: "Travel Journal | Tripophile",
  description:
    "Travel stories, destination guides and mountain travel tips from the Tripophile journal.",
}, { path: "/blog" });

export default async function BlogPage() {
  await connection(); // published articles come from MongoDB on each visit (cached until an admin change)
  const { hero, intro, emptyState } = blogListing;
  // Only the fields a card needs are sent to the browser, not the full article text.
  const cards = (await getPublishedArticles()).map(toCard);

  return (
    <>
      <BlogHero content={hero} />

      <section aria-labelledby="blog-intro-heading" className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AboutHeading
            id="blog-intro-heading"
            align="center"
            eyebrow={intro.eyebrow}
            title={intro.title}
            accent={intro.accent}
            text={intro.text}
            className="mb-9 lg:mb-10"
          />
          <BlogGrid articles={cards} categories={blogCategories} emptyState={emptyState} />
        </div>
      </section>
    </>
  );
}
