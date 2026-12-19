import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SiteChrome from "@/components/layout/SiteChrome";
import Affiliations from "@/components/layout/Affiliations";
import { devAffiliations, liveAffiliations } from "@/lib/content/sitePages";
import { getDestinationNav, getPublicSettings, getSitePage, getTrekNav } from "@/lib/content/public";
import { siteUrl } from "@/lib/siteUrl";

const fraunces = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

// Default title and description come from the admin Settings (built in defaults if none are saved).
export async function generateMetadata() {
  const { website } = await getPublicSettings();
  // Relative canonical and social image addresses on each page resolve against the site address.
  return {
    metadataBase: new URL(await siteUrl()),
    title: website.metaTitle,
    description: website.metaDescription,
    openGraph: { siteName: "Tripophile", type: "website", title: website.metaTitle, description: website.metaDescription },
  };
}

export const viewport = {
  themeColor: "#0F2A24",
};

export default async function RootLayout({ children }) {
  const { contact, social } = await getPublicSettings();
  // Published treks and destinations for the header menus. If either cannot be loaded, that menu is
  // left out instead of breaking every page or showing dead links.
  const [trekNav, destinationNav, chrome] = await Promise.all([getTrekNav().catch(() => null), getDestinationNav().catch(() => null), getSitePage("header-footer")]);
  // Menu labels, footer text and link groups from the admin Header & Footer page.
  const { navLinks, footerLinks, footerText, copyright, credit, affiliations } = chrome.content;
  // Recognitions and affiliations: only visible, verified entries with an uploaded logo appear here.
  // In local development (next dev) the visible sample placeholders are added, labelled as such.
  const liveLogos = process.env.NODE_ENV === "development" ? devAffiliations(affiliations?.logos) : liveAffiliations(affiliations?.logos);
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="font-sans">
        <SiteChrome
          header={<Header contact={contact} trekNav={trekNav} destinationNav={destinationNav} navLinks={navLinks} />}
          beforeFooter={liveLogos.length ? <Affiliations content={{ ...affiliations, logos: liveLogos }} /> : null}
          footer={<Footer contact={contact} social={social} links={footerLinks} text={footerText} copyright={copyright} credit={credit} />}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}