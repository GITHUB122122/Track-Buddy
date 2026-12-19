import DestinationHeading from "@/components/destinations/DestinationHeading";
import SafeImage from "@/components/destinations/SafeImage";
import RichTextRenderer from "@/components/content/RichTextRenderer";
import { sanitizeRichText } from "@/lib/content/richText";

// Destination and trek sections written in the admin editor: overview (short description plus rich
// text), photo gallery and free text sections. Registered in sectionRegistry.jsx and shared by the
// public pages and the admin preview.

const filled = (text) => typeof text === "string" && text.trim() !== "";

/** Overview: centred heading, short description and the rich text introduction. */
export function OverviewSection({ content }) {
  const { id = "overview", title, summary, introduction } = content;
  if (!filled(summary) && !sanitizeRichText(introduction)) return null;
  return (
    <section aria-labelledby={`${id}-heading`} className="py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={`${id}-heading`} title={title} subtitle={summary} />
        <RichTextRenderer html={introduction} className="mx-auto mt-6 max-w-3xl" />
      </div>
    </section>
  );
}

// Tile sizes for `n` photos so the grid never leaves empty cells: two columns on phones, four on
// large screens, with a large lead photo. Class names are written out in full for Tailwind.
function tileClass(i, n) {
  const mobile = i === 0 ? "col-span-2 row-span-2" : n % 2 === 0 && i === n - 1 ? "col-span-2" : "";
  let large;
  if (n === 1) large = "lg:col-span-4 lg:row-span-2";
  else if (n === 2) large = "lg:col-span-2 lg:row-span-2";
  else if (i === 0) large = "lg:col-span-2 lg:row-span-2";
  else if (n === 3) large = "lg:col-span-2 lg:row-span-1";
  else if (n === 4) large = i === 1 ? "lg:col-span-2 lg:row-span-1" : "lg:col-span-1 lg:row-span-1";
  else if (i <= 4) large = "lg:col-span-1 lg:row-span-1";
  else {
    // Rows of four after the first five photos; a short last row stretches to fill the width.
    const rest = n - 5;
    const short = rest % 4;
    const pos = i - 5 - (rest - short);
    if (!short || pos < 0) large = "lg:col-span-1 lg:row-span-1";
    else if (short === 1) large = "lg:col-span-4 lg:row-span-1";
    else if (short === 2) large = "lg:col-span-2 lg:row-span-1";
    else large = pos === 0 ? "lg:col-span-2 lg:row-span-1" : "lg:col-span-1 lg:row-span-1";
  }
  return `${mobile} ${large}`;
}

/** Rendered width of a tile from its spans: two columns below lg, four from lg (max-w-7xl, 1280px). */
function tileSizes(cls) {
  const mobile = /(^|\s)col-span-2/.test(cls) ? 100 : 50;
  const large = Number(cls.match(/lg:col-span-(\d)/)?.[1] ?? 1) * 25;
  return `(min-width: 1280px) ${Math.round(12.8 * large)}px, (min-width: 1024px) ${large}vw, ${mobile}vw`;
}

/**
 * Photo gallery: a large lead photo with smaller tiles, sized for any number of photos.
 * Repeated photos, and those in `exclude` (the page's hero photo), are shown once at most.
 */
export function GallerySection({ content }) {
  const { id = "gallery", name, title, exclude = [] } = content;
  const seen = new Set(exclude.filter(Boolean));
  const images = (content.images ?? []).filter((img) => img?.url && !seen.has(img.url) && seen.add(img.url));
  if (images.length === 0) return null;
  return (
    <section aria-labelledby={`${id}-heading`} className="py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={`${id}-heading`} title={title} />
        <ul className="mt-6 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:grid-cols-4">
          {images.map((image, i) => (
            <li key={image.id ?? image.url} className={`relative overflow-hidden rounded-2xl bg-[#0F2A24]/10 ${tileClass(i, images.length)}`}>
              <SafeImage
                src={image.url}
                alt={image.alt || `${name} photo ${i + 1}`}
                fill
                sizes={tileSizes(tileClass(i, images.length))}
                className="object-cover transition-transform duration-500 ease-out hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Additional text sections (heading and plain text body). */
export function CustomSections({ content }) {
  const items = (content.items ?? []).filter((s) => filled(s.heading) || filled(s.body));
  return items.map((s, j) => (
    <section key={s._id ?? j} aria-labelledby={`custom-${j}-heading`} className="py-10 lg:py-12">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {filled(s.heading) && <DestinationHeading id={`custom-${j}-heading`} title={{ lead: s.heading, highlight: "", tail: "" }} />}
        {filled(s.body) && <p className="mt-5 text-base leading-relaxed whitespace-pre-line text-[#0F2A24]/75 sm:text-[17px]">{s.body}</p>}
      </div>
    </section>
  ));
}
