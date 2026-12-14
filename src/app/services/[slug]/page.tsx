import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Car,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services, getServiceBySlug } from "@/data/services";
import { highwayLocations, cityLocations } from "@/data/locations";
import { buildServiceJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
import { EmergencyBookingForm } from "@/components/EmergencyBookingForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: { absolute: service.seoTitle },
    description: service.seoDescription,
    keywords: service.seoKeywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${siteConfig.url}/services/${service.slug}`,
      images: [{ url: service.image, width: 1200, height: 630, alt: service.title }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd data={buildServiceJsonLd(service)} />

      {/* Amber Marquee Bar (Omzee detail page inspired) */}
      <div className="bg-[#ffc20e] text-[#061121] py-2 border-b border-[#061121] text-center text-xs font-black uppercase tracking-wider px-4">
        24×7 {service.shortTitle} · ETA {service.eta} · Pan-India Highways &amp; Cities · Helpline:{" "}
        <a href={siteConfig.phoneHref} className="underline">
          {siteConfig.phoneDisplay}
        </a>
      </div>

      {/* Hero Section */}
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
            <Link href="/services" className="hover:text-white">
              Services
            </Link>
            <span>/</span>
            <span className="text-[#ffc20e]">{service.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-extrabold text-[#ffc20e]">
                <ServiceIcon name={service.iconName} className="h-4 w-4" />
                <span>
                  SERVICE {service.number} · {service.eta.toUpperCase()} ETA
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black leading-tight text-white">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3.5 py-1 text-xs font-bold text-emerald-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {h}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={siteConfig.phoneHref}
                  className="pulse-emergency inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-7 py-4 text-base font-black text-white shadow-xl"
                >
                  <Phone className="h-5 w-5 fill-current" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl(service.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#22c55e] px-7 py-4 text-base font-extrabold text-white hover:bg-[#16a34a] transition"
                >
                  <MessageCircle className="h-5 w-5 fill-current" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>

              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-3xl border border-white/15 mt-4">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <EmergencyBookingForm defaultService={service.shortTitle} compact />
            </div>
          </div>
        </div>
      </section>

      {/* What's Included & Supported Vehicles */}
      <section className="bg-[#f5f0e6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#e5dcc9] p-7 sm:p-8 shadow-xs">
            <p className="eyebrow-dash text-[#e6172a]">SERVICE CHECKLIST</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black text-[#0a182e]">
              What&apos;s Included in Our {service.shortTitle} Service
            </h2>
            <ul className="mt-6 space-y-3.5">
              {service.whatsIncluded.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16a34a] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#0a182e] text-white p-7 shadow-lg">
              <div className="flex items-center gap-2 text-[#ffc20e] mb-3">
                <Car className="h-5 w-5" />
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  Supported Vehicles
                </span>
              </div>
              <h3 className="text-xl font-black">
                All Brands, SUVs, Luxury &amp; EVs Covered
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                {service.vehicleTypes.map((vt) => (
                  <li key={vt} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ffc20e]" />
                    <span>{vt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-[#e5dcc9] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#e6172a] font-extrabold text-sm">
                <Clock className="h-4 w-4" />
                <span>Response Time: {service.eta}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-sm">
                <ShieldCheck className="h-4 w-4" />
                <span>Pricing: {service.startingHint} (Zero Hidden Fees)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="eyebrow-dash text-[#ff6b00]">HOW DISPATCH WORKS</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black text-[#0a182e]">
              Fast 4-Step {service.shortTitle} Dispatch
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.processSteps.map((st, idx) => (
              <div
                key={st.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0a182e] text-sm font-black text-[#ffc20e] mb-3">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-extrabold text-[#0a182e]">
                  {st.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="bg-[#f5f0e6] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0a182e] text-center mb-8">
            {service.shortTitle} — Frequently Asked Questions
          </h2>
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      {/* Internal SEO Links: Available Corridors + Related Services */}
      <section className="bg-white py-14 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="text-lg font-extrabold text-[#0a182e] mb-4">
              Available 24×7 Across Major Highways &amp; Indian Cities
            </h2>
            <div className="flex flex-wrap gap-2">
              {[...highwayLocations.slice(0, 6), ...cityLocations.slice(0, 6)].map(
                (loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-[#0a182e] hover:border-[#ff6b00] hover:text-[#e6172a]"
                  >
                    {service.shortTitle} in {loc.shortName}
                  </Link>
                )
              )}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#0a182e] mb-4">
              Other 24×7 Emergency Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {otherServices.slice(0, 4).map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#fcfaf5] p-4 text-sm font-bold text-[#0a182e] hover:border-[#ff6b00] hover:text-[#e6172a]"
                >
                  <span>{rel.shortTitle}</span>
                  <ArrowRight className="h-4 w-4 text-[#ff6b00]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EmergencyBanner
        title={`Need Urgent ${service.shortTitle} Right Now?`}
        subtitle={`Our nearest GPS-tracked unit will reach you in ${service.eta}. Call ${siteConfig.phoneDisplay} for instant dispatch.`}
      />
    </>
  );
}
