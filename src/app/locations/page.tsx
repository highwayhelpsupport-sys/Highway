import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CoverageExplorer } from "@/components/CoverageExplorer";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "Pan-India National Highways, Expressways & Cities Coverage",
  description:
    "HighwayHelp 24×7 Roadside Assistance & Flatbed Towing coverage across NH-48, NH-44, Yamuna Expressway, Delhi–Mumbai Expressway, Mumbai–Pune Expressway, KMP, Delhi NCR, Gurgaon, Noida, Mumbai, Pune, Bengaluru, Hyderabad, Jaipur & Chandigarh. Call +91 76689 66708.",
  alternates: { canonical: "/locations" },
};

export default function LocationsIndexPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Highways & Cities", path: "/locations" },
        ])}
      />

      <section className="bg-white bg-telemetry-grid pt-10 pb-14 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-semibold text-slate-500 mb-4">
            <Link href="/" className="hover:text-[#0b0f17]">
              Home
            </Link>{" "}
            / <span className="text-[#ff5a00]">Highways &amp; Cities</span>
          </nav>
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 mb-3">
            500+ Indian Cities &amp; National Highways
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#0b0f17] max-w-3xl tracking-tight">
            Pan-India 24×7 Highway &amp; Metro City Rescue Network
          </h1>
          <p className="mt-4 max-w-2xl text-slate-600 text-base sm:text-lg">
            Search any expressway, toll plaza, or metro city below. Even if your
            town isn&apos;t listed, dial{" "}
            <strong className="text-[#0b0f17]">{siteConfig.phoneDisplay}</strong>{" "}
            for live Pan-India dispatch.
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
              <span>Share Live Location</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f6fa] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CoverageExplorer />
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
