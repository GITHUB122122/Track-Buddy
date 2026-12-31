/** Structured data for search engines. Empty values are left out; "<" is escaped so text cannot close the script. */
export default function JsonLd({ data }) {
  const clean = Object.fromEntries(Object.entries(data).filter(([, v]) => v && !(Array.isArray(v) && !v.length)));
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clean).replace(/</g, "\\u003c") }} />;
}
