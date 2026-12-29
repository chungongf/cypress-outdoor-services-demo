import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StickyCallBar } from "@/components/StickyCallBar";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = "Cypress Outdoor Services Inc | Landscaping in Winter Garden, FL";
const description =
  "Landscaping, irrigation, tree care, pavers, sod and mulch in Winter Garden, FL. Call Cypress Outdoor Services Inc at (321) 310-4533 to request an estimate.";

export const metadata: Metadata = {
  metadataBase: new URL("https://chungongf.github.io"),
  title: {
    default: title,
    template: "%s | Cypress Outdoor Services Inc",
  },
  description,
  applicationName: "Cypress Outdoor Services Inc Demonstration",
  openGraph: {
    title,
    description,
    url: "https://chungongf.github.io/cypress-outdoor-services-demo/",
    siteName: "Cypress Outdoor Services Inc",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/cypress-outdoor-services-demo/images/og-preview.webp",
        width: 1200,
        height: 630,
        alt: "Illustrative Florida home landscape for the Cypress Outdoor Services demonstration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/cypress-outdoor-services-demo/images/og-preview.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1F4D3A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-sand pb-24 text-charcoal md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <DemoBanner />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
