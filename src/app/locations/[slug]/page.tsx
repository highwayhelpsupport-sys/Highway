import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { locations, getLocationBySlug } from "@/data/locations";
import { services } from "@/data/services";
import { buildLocationJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
import { EmergencyBookingForm } from "@/components/EmergencyBookingForm";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};

  return {
    title: { absolute: loc.seoTitle },
    description: loc.seoDescription,
    keywords: loc.seoKeywords,
    alternates: { canonical: `/locations/${loc.slug}` },
    openGraph: {
      title: loc.seoTitle,
      description: loc.seoDescription,
      url: `${siteConfig.url}/locations/${loc.slug}`,
      images: [
        {
          url: "/images/hero-highway-rescue.jpg",
          width: 1200,
          height: 630,
          alt: `HighwayHelp 24x7 Roadside Assistance in ${loc.shortName}`,
        },
      ],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) notFound();

  const relatedLocations = locations
    .filter((l) => l.slug !== loc.slug && l.type === loc.type)
    .slice(0, 6);

  return (
    <>
      <JsonLd data={buildLocationJsonLd(loc)} />

      <section className="bg-white bg-telemetry-grid pt-8 pb-16 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-semibold text-slate-500 mb-6 flex flex-wrap items-center gap-1.5"
          >
            <Link href="/" className="hover:text-[#0b0f17]">
              Home
            </Link>
            <span>/</span>
            <Link href="/locations" className="hover:text-[#0b0f17]">
              Highways &amp; Cities
            </Link>
            <span>/</span>
            <span className="text-[#ff5a00]">{loc.shortName}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  24×7 Dispatch Active
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#0b0f17] px-3 py-1 text-xs font-bold text-[#ffb800]">
                  <Clock className="h-3.5 w-3.5" />
                  AVG ETA: {loc.eta}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-[#0b0f17] tracking-tight">
                24×7 Roadside Assistance &amp; Towing — {loc.name}
              </h1>

              <p className="text-sm font-bold text-[#ff5a00]">
                {loc.stateOrCorridor} · {loc.distanceOrCoverage}
              </p>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {loc.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={siteConfig.phoneHref}
                  className="signal-pulse inline-flex items-center justify-center gap-2 rounded-full bg-[#ff5a00] hover:bg-[#e65000] px-7 py-4 text-sm sm:text-base font-extrabold text-white shadow-lg transition"
                >
                  <Phone className="h-5 w-5 fill-current" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl(
                    `Hi HighwayHelp, I need urgent 24x7 roadside assistance near ${loc.shortName}. Sending my live GPS pin now.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#10b981] hover:bg-[#059669] px-7 py-4 text-sm sm:text-base font-bold text-white transition"
                >
                  <MessageCircle className="h-5 w-5 fill-current" />
                  <span>WhatsApp {loc.shortName} Desk</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EmergencyBookingForm defaultLocation={loc.shortName} compact />
            </div>
          </div>
        </div>
      </section>

      {/* Covered Zones & Frequent Local Issues */}
      <section className="bg-[#f4f6fa] py-16 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-[28px] bg-white border border-slate-200/90 p-7">
            <div className="flex items-center gap-2 text-[#ff5a00] text-xs font-bold uppercase tracking-wider mb-2">
              <MapPin className="h-4 w-4" />
              <span>Dispatch Hubs &amp; Toll Plazas</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0b0f17]">
              Areas Covered Around {loc.shortName}
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {loc.landmarks.map((lm) => (
                <div
                  key={lm}
                  className="flex items-center gap-2 rounded-2xl bg-[#f4f6fa] px-3.5 py-2.5 text-sm font-semibold text-[#0b0f17]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10b981]" />
                  <span>{lm}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-white border border-slate-200/90 p-7">
            <div className="flex items-center gap-2 text-amber-600 text-xs font-bold uppercase tracking-wider mb-2">
              <AlertTriangle className="h-4 w-4" />
              <span>Frequent Local Breakdowns</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0b0f17]">
              Common Emergencies on {loc.shortName}
            </h2>
            <ul className="mt-5 space-y-3">
              {loc.commonIssues.map((issue) => (
                <li
                  key={issue}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                >
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#ff5a00] shrink-0" />
                  <span>{issue}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* All 9 Services Available Here */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f17] mb-8">
            24×7 Emergency Services Available in {loc.shortName}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-3xl border border-slate-200/90 bg-[#f4f6fa]/60 hover:bg-white hover:border-[#ff5a00]/50 hover:shadow-lg p-5 transition"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#0b0f17] text-[#ffb800] group-hover:bg-[#ff5a00] group-hover:text-white transition">
                    <ServiceIcon name={s.iconName} className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-bold text-[#0b0f17] group-hover:text-[#ff5a00]">
                    {s.shortTitle} in {loc.shortName}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {s.summary}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <h3 className="text-base font-bold text-[#0b0f17] mb-4">
              Other {loc.type === "highway" ? "National Highways" : "Indian Cities"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedLocations.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/locations/${rel.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-[#f4f6fa]/60 hover:bg-white hover:border-[#ff5a00]/50 px-4 py-3 text-sm font-bold text-[#0b0f17] hover:text-[#ff5a00] transition"
                >
                  <span>{rel.shortName}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#ff5a00]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EmergencyBanner
        title={`Stuck Around ${loc.shortName}? Live Rescue in ${loc.eta}!`}
        subtitle={`Call ${siteConfig.phoneDisplay} or WhatsApp your live GPS pin for immediate flatbed towing, battery jump start, flat tyre, fuel delivery, or mobile mechanic.`}
      />
    </>
  );
}
