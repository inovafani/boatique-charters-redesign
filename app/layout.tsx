import type { Metadata } from "next";
import { Marcellus } from "next/font/google";
import "./ds/tokens/fonts.css";
import "./ds/tokens/colors.css";
import "./ds/tokens/typography.css";
import "./ds/tokens/spacing.css";
import "./ds/tokens/elevation.css";
import "./ds/tokens/base.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { MotionRoot } from "@/components/motion";
import { Enquire } from "@/components/sections/Enquire";
import { Footer } from "@/components/sections/Footer";

const marcellus = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-marcellus", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://boatique-charters.com"),
  title: { default: "Luxury Yacht Charters & Liveaboards in Indonesia · Boatique Charters", template: "%s · Boatique Charters" },
  description:
    "Curated private yacht charters and liveaboards across Raja Ampat, Komodo, the Spice Islands and beyond. Operated by Indonesia charter specialists since 2014.",
  alternates: { canonical: "/" },
};

// Flags JS + motion-OK before first paint so split headings can start hidden without a flash (see .js [data-split]).
const boot = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={marcellus.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <MotionRoot>
          <Header />
          {children}
          {/* every page ends on the enquiry form, so "#enquire" links work site-wide */}
          <Enquire />
          <Footer />
        </MotionRoot>
      </body>
    </html>
  );
}
