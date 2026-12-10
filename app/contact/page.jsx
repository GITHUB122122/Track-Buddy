import ContactHero from "@/components/contact/ContactHero";
import ContactMethods from "@/components/contact/ContactMethods";
import ContactInformation from "@/components/contact/ContactInformation";
import ContactForm from "@/components/contact/ContactForm";
import ContactCTA from "@/components/contact/ContactCTA";
import { buildContactInfo, buildContactMethods, contactCta, contactDetails, contactHero, enquiryForm } from "@/data/contact";
import { getPublicSettings } from "@/lib/content/public";

export const metadata = {
  title: "Contact Us | Tripophile",
  description:
    "Get in touch with Tripophile to discuss Himalayan treks, destination tours, group travel and your next adventure.",
};

export default async function ContactPage() {
  // Phone, email, address and WhatsApp come from the admin Settings (defaults: data/contact.js).
  const { contact } = await getPublicSettings();
  const details = { ...contactDetails, ...Object.fromEntries(Object.entries(contact).filter(([, v]) => v)) };
  const contactMethods = buildContactMethods(details);
  const contactInfo = buildContactInfo(details);
  return (
    <>
      <ContactHero content={contactHero} />
      <ContactMethods methods={contactMethods} />

      <section aria-label="Contact information and enquiry form" className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:gap-16">
          <ContactInformation content={contactInfo} />
          <ContactForm content={enquiryForm} />
        </div>
      </section>

      <ContactCTA content={contactCta} />
    </>
  );
}
