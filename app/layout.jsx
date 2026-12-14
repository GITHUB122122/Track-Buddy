import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SiteChrome from "@/components/layout/SiteChrome";
import { getDestinationNav, getPublicSettings, getTrekNav } from "@/lib/content/public";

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
  return { title: website.metaTitle, description: website.metaDescription };
}

export const viewport = {
  themeColor: "#0F2A24",
};

export default async function RootLayout({ children }) {
  const { contact, social } = await getPublicSettings();
  // Published treks and destinations for the header menus. If either cannot be loaded, that menu is
  // left out instead of breaking every page or showing dead links.
  const [trekNav, destinationNav] = await Promise.all([getTrekNav().catch(() => null), getDestinationNav().catch(() => null)]);
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="font-sans">
        <SiteChrome header={<Header contact={contact} trekNav={trekNav} destinationNav={destinationNav} />} footer={<Footer contact={contact} social={social} />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}