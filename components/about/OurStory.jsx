import SafeImage from "@/components/destinations/SafeImage";
import AboutHeading from "@/components/about/AboutHeading";

export default function OurStory({ content }) {
  return (
    <section aria-labelledby="our-story-heading" className="py-16 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <AboutHeading id="our-story-heading" eyebrow={content.eyebrow} title={content.title} accent={content.accent} />
          <div className="mt-7 space-y-5 text-base leading-relaxed text-[#0F2A24]/70 sm:text-lg">
            {content.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_40px_80px_-50px_rgba(15,42,36,0.6)] lg:aspect-[4/5]">
          <SafeImage
            src={content.image.src}
            alt={content.image.alt}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
