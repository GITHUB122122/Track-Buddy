import ContactHero from "@/components/contact/ContactHero";
import ContactMethods from "@/components/contact/ContactMethods";
import ContactInformation from "@/components/contact/ContactInformation";
import ContactForm from "@/components/contact/ContactForm";
import ContactCTA from "@/components/contact/ContactCTA";
import { buildContactInfo, buildContactMethods, contactDetails } from "@/data/contact";
import { getOpenDeparture, getPublicSettings, getSitePage } from "@/lib/content/public";
import { seoMetadata } from "@/lib/content/seo";

// Copy, image and SEO from the admin Pages & Policies section (defaults: data/contact.js).
export async function generateMetadata() {
  const { seo, content } = await getSitePage("contact");
  return seoMetadata(seo, { path: "/contact", fallback: { image: content.contactHero.image } });
}

export default async function ContactPage({ searchParams }) {
  // Phone, email, address and WhatsApp come from the admin Settings (defaults: data/contact.js).
  const { contact } = await getPublicSettings();
  const { contactHero, contactInfo: intro, enquiryForm, contactCta } = (await getSitePage("contact")).content;
  // "Book seat" and "Enquire" links pass a departure; only one still taking bookings is preselected.
  const { departure: departureId } = await searchParams;
  const open = typeof departureId === "string" && /^[a-f0-9]{24}$/.test(departureId) ? await getOpenDeparture(departureId).catch(() => null) : null;
  const departure = open && { id: open.id, label: open.label, price: open.finalPrice, seatsLeft: open.seatsLeft, availability: open.availability };
  const details = { ...contactDetails, ...Object.fromEntries(Object.entries(contact).filter(([, v]) => v)) };
  const contactMethods = buildContactMethods(details);
  const contactInfo = { ...buildContactInfo(details), ...intro };
  return (
    <>
      <ContactHero content={contactHero} />
      <ContactMethods methods={contactMethods} />

      <section aria-label="Contact information and enquiry form" className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:gap-16">
          <ContactInformation content={contactInfo} />
          <ContactForm content={enquiryForm} departure={departure} departureClosed={!!departureId && !open} />
        </div>
      </section>

      <ContactCTA content={contactCta} />
    </>
  );
}
