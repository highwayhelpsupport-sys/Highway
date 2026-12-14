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

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="text-xs font-medium text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>{" "}
            / <span className="text-slate-900">Services</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            9 Emergency Services
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900 max-w-2xl">
            24×7 Pan-India Roadside Assistance &amp; Car Towing
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 text-base">
            Every mechanical, electrical, tyre, fuel, lockout, or highway
            recovery service delivered in 15–25 minutes across India.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-3 text-sm font-semibold text-white transition"
            >
              <Phone className="h-4 w-4 fill-current" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 hover:border-emerald-600 px-5 py-3 text-sm font-semibold text-slate-800 transition"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              <span>WhatsApp Location</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ServiceShowcase />
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
