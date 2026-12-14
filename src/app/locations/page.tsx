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

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="text-xs font-medium text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>{" "}
            / <span className="text-slate-900">Highways &amp; Cities</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            Pan-India Coverage
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900 max-w-2xl">
            National Highways, Expressways &amp; Major Cities
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 text-base">
            Search your highway or city below. Even if your location isn&apos;t
            listed, call{" "}
            <strong className="text-slate-900">{siteConfig.phoneDisplay}</strong>{" "}
            for Pan-India dispatch.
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
              <span>Share Live Location</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <CoverageExplorer />
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
