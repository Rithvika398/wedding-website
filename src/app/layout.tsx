import type { Metadata } from "next";
import { Playfair_Display, Jost, Allura } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { getWedding } from "@/lib/sanity/queries";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const script = Allura({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Arundhati & Shubham | January 27, 2026",
  description:
    "Join Arundhati and Shubham as they celebrate their wedding in Rishikesh, Uttarakhand on January 27, 2026.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const wedding = await getWedding();
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jost.variable} ${script.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        <Navigation nav={wedding.nav} coupleInitials="A & S" />
        <main className="flex-1">{children}</main>
        <Footer wedding={wedding} />
      </body>
    </html>
  );
}
