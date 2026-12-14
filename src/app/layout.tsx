import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingEmergencyControls } from "@/components/FloatingEmergencyControls";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b0f17",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "HighwayHelp — 24×7 Pan-India Car Roadside Assistance & Highway Towing in 15 Mins",
    template: "%s | HighwayHelp 24×7 RSA",
  },
  description:
    "24×7 Pan-India Car Roadside Assistance & Flatbed Towing in 15–25 minutes across Delhi NCR, Gurgaon, Noida, Mumbai, Pune, Bengaluru, Hyderabad & all Indian National Highways. Call +91 76689 66708 for jump start, flat tyre, fuel delivery, key lockout & mobile mechanic.",
  keywords: [
    "HighwayHelp",
    "24x7 roadside assistance india",
    "car towing service near me",
    "flatbed car towing india",
    "highway roadside assistance",
    "battery jump start service 24x7",
    "car battery replacement doorstep",
    "flat tyre puncture repair highway",
    "emergency fuel delivery india",
    "car key lockout service",
    "on spot car mechanic near me",
    "roadside assistance delhi ncr gurgaon",
    "nh 48 yamuna expressway towing",
    "annual rsa membership india",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "HighwayHelp — 24×7 Pan-India Roadside Assistance & Emergency Highway Towing",
    description:
      "Stranded on a highway or city road? 15–25 min dispatch for flatbed car towing, battery jump start, flat tyre, fuel delivery, car lockout & mobile mechanic across India. Call +91 76689 66708.",
    images: [
      {
        url: "/images/hero-highway-rescue.jpg",
        width: 1200,
        height: 630,
        alt: "HighwayHelp 24x7 Pan-India Flatbed Towing & Roadside Assistance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HighwayHelp — 24×7 Pan-India Roadside Assistance (+91 76689 66708)",
    description:
      "15-min emergency car towing, battery jump start, flat tyre, petrol/diesel delivery & mobile mechanic across Indian cities & National Highways.",
    images: ["/images/hero-highway-rescue.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
  category: "Automotive Roadside Assistance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#0b0f17] antialiased selection:bg-[#ff5a00]/15 selection:text-[#ff5a00]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingEmergencyControls />
      </body>
    </html>
  );
}
