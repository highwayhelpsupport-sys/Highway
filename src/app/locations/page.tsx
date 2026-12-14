import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle, MapPin, Navigation, ArrowUpRight, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { highwayLocations, cityLocations } from "@/data/locations";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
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

      <section className="bg-[#0a182e] text-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-semibold text-slate-400 mb-4">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-[#ffc20e]">Highways &amp; Cities</span>
          </nav>
          <p className="eyebrow-dash text-[#ffc20e]">500+ CITIES &amp; NATIONAL HIGHWAYS</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white max-w-3xl">
            Pan-India 24×7 Highway &amp; Metro City Rescue Network
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-base sm:text-lg">
            GPS-staged flatbed trucks and mobile mechanics along India&apos;s
            busiest expressways, toll plazas, and metropolitan hubs. Even if
            your town isn&apos;t listed below, call{" "}
            <strong className="text-[#ffc20e]">{siteConfig.phoneDisplay}</strong>{" "}
            for instant Pan-India dispatch.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-6 py-3.5 text-sm font-black text-white"
            >
              <Phone className="h-4 w-4 fill-current" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#22c55e] px-6 py-3.5 text-sm font-extrabold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Share Live Location</span>
            </a>
          </div>
        </div>
      </section>

      {/* Expressways & National Highways */}
      <section className="bg-[#f5f0e6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-8">
            <Navigation className="h-6 w-6 text-[#e6172a]" />
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a182e]">
              National Highways &amp; Expressways ({highwayLocations.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {highwayLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-[#e5dcc9] bg-[#fcfaf5] p-6 hover:border-[#ff6b00] hover:bg-white hover:shadow-xl transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-extrabold text-[#e6172a]">
                      Expressway / NH
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                      <Clock className="h-3.5 w-3.5 text-[#ff6b00]" />
                      ETA {loc.eta}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#0a182e] group-hover:text-[#e6172a] transition">
                    {loc.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    {loc.stateOrCorridor}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 line-clamp-2">
                    {loc.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#e5dcc9] flex items-center justify-between text-xs font-extrabold text-[#0a182e] group-hover:text-[#e6172a]">
                  <span>View Toll Plazas &amp; Rescue Desk</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Major Indian Cities */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-8">
            <MapPin className="h-6 w-6 text-[#ff6b00]" />
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a182e]">
              Major Indian Cities &amp; Metro Hubs ({cityLocations.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cityLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-6 hover:border-[#ff6b00] hover:bg-white hover:shadow-xl transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                      24×7 Metro Hub
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                      <Clock className="h-3.5 w-3.5 text-[#ff6b00]" />
                      ETA {loc.eta}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#0a182e] group-hover:text-[#e6172a] transition">
                    {loc.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    {loc.stateOrCorridor}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 line-clamp-2">
                    {loc.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-extrabold text-[#0a182e] group-hover:text-[#e6172a]">
                  <span>View Local Coverage Areas</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
