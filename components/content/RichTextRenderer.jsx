import { sanitizeRichText } from "@/lib/content/richText";

// Article typography for rich text written in the admin editor. Shared by the public website and the
// admin preview, so both render content identically. Inline colour, size and alignment chosen in the
// editor are kept; everything else follows the Tripophile article style (components/blog/BlogArticle.jsx).
export const richTextClass =
  "text-base leading-[1.8] text-[#0F2A24]/75 sm:text-[1.0625rem] [&_a]:font-medium [&_a]:text-[#2F7A55] [&_a]:underline [&_a]:underline-offset-2 [&_b]:font-semibold [&_b]:text-[#0F2A24] [&_blockquote]:mt-8 [&_blockquote]:border-l-4 [&_blockquote]:border-[#F2B441] [&_blockquote]:pl-5 [&_blockquote]:font-display [&_blockquote]:text-xl [&_blockquote]:leading-relaxed [&_blockquote]:text-[#0F2A24] [&_blockquote]:italic [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-[1.625rem] [&_h2]:leading-tight [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-[#0F2A24] sm:[&_h2]:text-[1.875rem] lg:[&_h2]:mt-14 lg:[&_h2]:text-[2rem] [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#0F2A24] [&_h4]:mt-6 [&_h4]:font-bold [&_h4]:text-[#0F2A24] [&_img]:mt-8 [&_img]:aspect-[16/10] [&_img]:w-full [&_img]:rounded-[20px] [&_img]:object-cover [&_li]:mt-1.5 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-5 [&_strong]:font-semibold [&_strong]:text-[#0F2A24] [&_ul]:mt-5 [&_ul]:list-disc [&_ul]:pl-6 [&>*:first-child]:mt-0 [&_h2+p]:mt-5 [&_h2+*]:mt-5";

/**
 * Renders stored rich text. The HTML is sanitized again here with the same allowlist used when it
 * was saved, so content is safe even if it reached the database another way.
 */
export default function RichTextRenderer({ html, className = "", as: Tag = "div" }) {
  const safe = sanitizeRichText(html);
  if (!safe) return null;
  return <Tag className={`${richTextClass} ${className}`} dangerouslySetInnerHTML={{ __html: safe }} />;
}
