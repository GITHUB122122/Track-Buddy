import SafeImage from "@/components/destinations/SafeImage";
import AboutHeading from "@/components/about/AboutHeading";

// Asymmetric grid: one large feature tile with four smaller tiles around it.
const tiles = [
  { className: "col-span-2 aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto", sizes: "(min-width: 1280px) 640px, (min-width: 768px) 50vw, 100vw" },
  { className: "aspect-square md:aspect-auto", sizes: "(min-width: 1280px) 320px, (min-width: 768px) 25vw, 50vw" },
  { className: "aspect-square md:aspect-auto", sizes: "(min-width: 1280px) 320px, (min-width: 768px) 25vw, 50vw" },
  { className: "aspect-square md:aspect-auto", sizes: "(min-width: 1280px) 320px, (min-width: 768px) 25vw, 50vw" },
  { className: "aspect-square md:aspect-auto", sizes: "(min-width: 1280px) 320px, (min-width: 768px) 25vw, 50vw" },
];

export default function AboutGallery({ content }) {
  return (
    <section aria-labelledby="about-gallery-heading" className="py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <AboutHeading
          id="about-gallery-heading"
          align="center"
          eyebrow={content.eyebrow}
          title={content.title}
          accent={content.accent}
          text={content.text}
        />

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:grid-rows-[repeat(2,minmax(200px,260px))] lg:grid-rows-[repeat(2,290px)]">
          {content.images.map((image, i) => (
            <li key={image.src} className={`group relative overflow-hidden rounded-2xl sm:rounded-[20px] ${tiles[i]?.className ?? "aspect-square"}`}>
              <SafeImage
                src={image.src}
                alt={image.alt}
                fill
                sizes={tiles[i]?.sizes ?? "50vw"}
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
