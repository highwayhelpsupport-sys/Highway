import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "All 24×7 Car Roadside Assistance & Towing Services Across India",
  description:
    "Explore all 9 Pan-India 24×7 roadside assistance services by HighwayHelp: flatbed car towing, battery jump start, doorstep battery replacement, flat tyre repair, fuel delivery, car lockout, mobile mechanic & accident recovery. Call +91 76689 66708.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="bg-white bg-telemetry-grid pt-10 pb-14 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-semibold text-slate-500 mb-4">
            <Link href="/" className="hover:text-[#0b0f17]">
              Home
            </Link>{" "}
            / <span className="text-[#ff5a00]">Services</span>
          </nav>
          <span className="inline-block rounded-full bg-[#ff5a00]/10 px-3 py-1 text-xs font-bold text-[#ff5a00] mb-3">
            9 Full-Spectrum Emergency Services
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#0b0f17] max-w-3xl tracking-tight">
            24×7 Pan-India Roadside Assistance &amp; Flatbed Car Towing
          </h1>
          <p className="mt-4 max-w-2xl text-slate-600 text-base sm:text-lg">
            Every mechanical, electrical, tyre, fuel, lockout, or highway
            accident scenario covered in 15–25 minutes across 500+ Indian cities
            and National Highways.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#ff5a00] hover:bg-[#e65000] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition"
            >
              <Phone className="h-4 w-4 fill-current" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0b0f17] hover:bg-[#10b981] px-6 py-3.5 text-sm font-bold text-white transition"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Live Pin</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f6fa] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServiceShowcase />
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
