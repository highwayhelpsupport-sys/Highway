import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Check,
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

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500 mb-6 flex flex-wrap items-center gap-1.5"
          >
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <span>/</span>
            <Link href="/locations" className="hover:text-slate-900">
              Highways &amp; Cities
            </Link>
            <span>/</span>
            <span className="text-slate-900">{loc.shortName}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="text-emerald-700">24×7 Active</span>
                <span className="text-slate-300">·</span>
                <span className="inline-flex items-center gap-1 text-orange-600">
                  <Clock className="h-3.5 w-3.5" />
                  Avg ETA {loc.eta}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight text-slate-900">
                24×7 Roadside Assistance &amp; Towing — {loc.name}
              </h1>

              <p className="text-sm font-semibold text-slate-500">
                {loc.stateOrCorridor} · {loc.distanceOrCoverage}
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                {loc.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-6 py-3.5 text-sm font-semibold text-white transition"
                >
                  <Phone className="h-4 w-4 fill-current" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl(
                    `Hi HighwayHelp, I need urgent 24x7 roadside assistance near ${loc.shortName}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white transition"
                >
                  <MessageCircle className="h-4 w-4" />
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

      <section className="bg-slate-50 py-14 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-600 mb-2">
              <MapPin className="h-4 w-4" />
              <span>Covered Zones &amp; Toll Plazas</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Areas Covered Around {loc.shortName}
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {loc.landmarks.map((lm) => (
                <div
                  key={lm}
                  className="flex items-center gap-2 rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 text-sm text-slate-800"
                >
                  <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{lm}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 mb-2">
              <AlertTriangle className="h-4 w-4" />
              <span>Frequent Breakdowns</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Common Issues on {loc.shortName}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {loc.commonIssues.map((issue) => (
                <li
                  key={issue}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-600 shrink-0" />
                  <span>{issue}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
            Services Available in {loc.shortName}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-xl border border-slate-200 bg-white hover:border-orange-500 p-4 transition"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                    <ServiceIcon name={s.iconName} className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-orange-600">
                    {s.shortTitle} in {loc.shortName}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {s.summary}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Other {loc.type === "highway" ? "National Highways" : "Cities"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedLocations.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/locations/${rel.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-orange-500 px-4 py-3 text-sm font-medium text-slate-800 hover:text-orange-600 transition"
                >
                  <span>{rel.shortName}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EmergencyBanner
        title={`Stuck Around ${loc.shortName}? Help Dispatches in ${loc.eta}`}
        subtitle={`Call ${siteConfig.phoneDisplay} or WhatsApp your live GPS pin for immediate flatbed towing, battery jump start, flat tyre, fuel delivery, or mobile mechanic.`}
      />
    </>
  );
}
