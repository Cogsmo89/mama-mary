import type { Metadata } from "next";
import { Oswald, Poppins } from "next/font/google";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mama Mary — A Marian Devotional",
    template: "%s · Mama Mary",
  },
  description:
    "A devotional companion to the Blessed Virgin Mary — devotions, apparitions, miracles, and prayers. Behold your Mother (John 19:27).",
  keywords: [
    "Mama Mary",
    "Blessed Virgin Mary",
    "Marian devotion",
    "Rosary",
    "Apparitions",
    "Catholic prayer",
    "Our Lady",
  ],
  authors: [{ name: "Mama Mary Devotional" }],
  openGraph: {
    title: "Mama Mary — A Marian Devotional",
    description:
      "Devotions, apparitions, miracles, and prayers honoring the Mother of God.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${poppins.variable}`}>
      <body className="font-sans">
        <AnimatedBackground />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
