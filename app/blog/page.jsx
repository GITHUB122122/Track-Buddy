import BlogHero from "@/components/blog/BlogHero";
import BlogGrid from "@/components/blog/BlogGrid";
import AboutHeading from "@/components/about/AboutHeading";
import { blogCategories, blogListing, orderedArticles } from "@/data/blog";

export const metadata = {
  title: "Travel Journal | Tripophile",
  description:
    "Travel stories, destination guides and mountain travel tips from the Tripophile journal.",
};

// Only the fields a card needs are sent to the browser, not the full article text.
const cards = orderedArticles.map(({ slug, title, category, excerpt, coverImage, publicationDate, readingTime }) => ({
  slug,
  title,
  category,
  excerpt,
  coverImage,
  publicationDate,
  readingTime,
}));

export default function BlogPage() {
  const { hero, intro, emptyState } = blogListing;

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
