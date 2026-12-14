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
  ArrowRight,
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

      <section className="bg-[#0a182e] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-semibold text-slate-400 mb-5 flex flex-wrap items-center gap-1.5"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/locations" className="hover:text-white">
              Highways &amp; Cities
            </Link>
            <span>/</span>
            <span className="text-[#ffc20e]">{loc.shortName}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-extrabold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  24×7 DISPATCH ACTIVE
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ffc20e] px-3 py-1 text-xs font-black text-[#061121]">
                  <Clock className="h-3.5 w-3.5" />
                  AVG ETA: {loc.eta}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black leading-tight text-white">
                24×7 Roadside Assistance &amp; Towing — {loc.name}
              </h1>

              <p className="text-sm font-bold text-[#ffc20e]">
                {loc.stateOrCorridor} · {loc.distanceOrCoverage}
              </p>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {loc.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={siteConfig.phoneHref}
                  className="pulse-emergency inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-7 py-4 text-base font-black text-white shadow-xl"
                >
                  <Phone className="h-5 w-5 fill-current" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl(
                    `Hi HighwayHelp, I need urgent 24x7 roadside assistance near ${loc.shortName}. Sending my live GPS location now.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#22c55e] px-7 py-4 text-base font-extrabold text-white hover:bg-[#16a34a] transition"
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

      {/* Covered Landmarks & Common Local Breakdowns */}
      <section className="bg-[#f5f0e6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white border border-[#e5dcc9] p-7">
            <div className="flex items-center gap-2 text-[#ff6b00] text-xs font-extrabold uppercase tracking-wider mb-2">
              <MapPin className="h-4 w-4" />
              <span>Key Dispatch Zones &amp; Toll Plazas</span>
            </div>
            <h2 className="text-2xl font-black text-[#0a182e]">
              Areas Covered Around {loc.shortName}
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {loc.landmarks.map((lm) => (
                <div
                  key={lm}
                  className="flex items-center gap-2 rounded-xl bg-[#fcfaf5] border border-[#e5dcc9] px-3.5 py-2.5 text-sm font-bold text-[#0a182e]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16a34a]" />
                  <span>{lm}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-[#e5dcc9] p-7">
            <div className="flex items-center gap-2 text-[#e6172a] text-xs font-extrabold uppercase tracking-wider mb-2">
              <AlertTriangle className="h-4 w-4" />
              <span>Frequent Local Emergencies Handled</span>
            </div>
            <h2 className="text-2xl font-black text-[#0a182e]">
              Common Breakdowns on {loc.shortName}
            </h2>
            <ul className="mt-5 space-y-3">
              {loc.commonIssues.map((issue) => (
                <li
                  key={issue}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                >
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#e6172a] shrink-0" />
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
          <div className="mb-10">
            <p className="eyebrow-dash text-[#e6172a]">ALL 9 SERVICES ACTIVE 24×7</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black text-[#0a182e]">
              Emergency Services Available in {loc.shortName}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 hover:border-[#ff6b00] hover:bg-white hover:shadow-lg transition"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0a182e] text-[#ffc20e]">
                    <ServiceIcon name={s.iconName} className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-extrabold text-[#0a182e] group-hover:text-[#e6172a]">
                    {s.shortTitle} in {loc.shortName}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {s.summary}
                </p>
              </Link>
            ))}
          </div>

          {/* Nearby / Related Corridors */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <h3 className="text-base font-extrabold text-[#0a182e] mb-4">
              Explore Other {loc.type === "highway" ? "National Highways" : "Indian Cities"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedLocations.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/locations/${rel.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#fcfaf5] px-4 py-3 text-sm font-bold text-[#0a182e] hover:border-[#ff6b00] hover:text-[#e6172a]"
                >
                  <span>{rel.shortName}</span>
                  <ArrowRight className="h-4 w-4 text-[#ff6b00]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EmergencyBanner
        title={`Stuck Around ${loc.shortName}? Help Dispatches in ${loc.eta}!`}
        subtitle={`Call ${siteConfig.phoneDisplay} or WhatsApp your live GPS pin for immediate flatbed towing, battery jump start, flat tyre, fuel delivery, or mobile mechanic.`}
      />
    </>
  );
}
