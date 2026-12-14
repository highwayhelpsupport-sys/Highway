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
  ArrowUpRight,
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
      images: [
        { url: service.image, width: 1200, height: 630, alt: service.title },
      ],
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

      {/* Clean Editorial Hero */}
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
            <Link href="/services" className="hover:text-[#0b0f17]">
              Services
            </Link>
            <span>/</span>
            <span className="text-[#ff5a00]">{service.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0b0f17] px-3.5 py-1.5 text-xs font-bold text-white">
                <ServiceIcon
                  name={service.iconName}
                  className="h-3.5 w-3.5 text-[#ffb800]"
                />
                <span>
                  SERVICE #{service.number} · AVG ETA {service.eta.toUpperCase()}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-[#0b0f17] tracking-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f6fa] border border-slate-200 px-3.5 py-1 text-xs font-bold text-[#0b0f17]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#10b981]" />
                    {h}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={siteConfig.phoneHref}
                  className="signal-pulse inline-flex items-center justify-center gap-2 rounded-full bg-[#ff5a00] hover:bg-[#e65000] px-7 py-4 text-sm sm:text-base font-extrabold text-white shadow-lg transition"
                >
                  <Phone className="h-5 w-5 fill-current" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl(service.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#10b981] hover:bg-[#059669] px-7 py-4 text-sm sm:text-base font-bold text-white transition"
                >
                  <MessageCircle className="h-5 w-5 fill-current" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>

              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-[28px] border border-slate-200 shadow-lg mt-4">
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

      {/* Service Checklist & Supported Vehicles */}
      <section className="bg-[#f4f6fa] py-16 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-[28px] bg-white border border-slate-200/90 p-7 sm:p-8 shadow-xs">
            <span className="inline-block rounded-full bg-[#ff5a00]/10 px-3 py-1 text-xs font-bold text-[#ff5a00] mb-3">
              Service Specifications
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f17]">
              What&apos;s Included in {service.shortTitle}
            </h2>
            <ul className="mt-6 space-y-3.5">
              {service.whatsIncluded.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#10b981] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[28px] bg-[#0b0f17] text-white p-7 shadow-xl">
              <div className="flex items-center gap-2 text-[#ffb800] mb-3">
                <Car className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Supported Vehicles
                </span>
              </div>
              <h3 className="text-xl font-bold">
                Hatchbacks, SUVs, Luxury &amp; EVs
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {service.vehicleTypes.map((vt) => (
                  <li key={vt} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a00]" />
                    <span>{vt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[28px] bg-white border border-slate-200/90 p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#0b0f17] font-bold text-sm">
                <Clock className="h-4 w-4 text-[#ff5a00]" />
                <span>Average Arrival: {service.eta}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <ShieldCheck className="h-4 w-4" />
                <span>Pricing: {service.startingHint}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Dispatch Flow */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f17] mb-8">
            How {service.shortTitle} Dispatch Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.processSteps.map((st, idx) => (
              <div
                key={st.title}
                className="rounded-3xl border border-slate-200 bg-[#f4f6fa]/60 p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0b0f17] text-xs font-bold text-[#ffb800] mb-4">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-[#0b0f17]">{st.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="bg-[#f4f6fa] py-16 border-y border-slate-200/80">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0b0f17] mb-8">
            {service.shortTitle} — FAQs
          </h2>
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      {/* Internal SEO Links */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="text-base font-bold text-[#0b0f17] mb-4">
              Available 24×7 Across Major Highways &amp; Cities
            </h2>
            <div className="flex flex-wrap gap-2">
              {[...highwayLocations.slice(0, 6), ...cityLocations.slice(0, 6)].map(
                (loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="rounded-full border border-slate-200 bg-[#f4f6fa] hover:bg-[#0b0f17] hover:text-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition"
                  >
                    {service.shortTitle} in {loc.shortName}
                  </Link>
                )
              )}
            </div>
          </div>

          <div>
            <h2 className="text-base font-bold text-[#0b0f17] mb-4">
              Other 24×7 Emergency Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {otherServices.slice(0, 4).map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-[#f4f6fa]/60 hover:bg-white hover:border-[#ff5a00]/50 p-4 text-sm font-bold text-[#0b0f17] hover:text-[#ff5a00] transition"
                >
                  <span>{rel.shortTitle}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#ff5a00]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EmergencyBanner
        title={`Need Urgent ${service.shortTitle} Right Now?`}
        subtitle={`Our nearest GPS-tracked unit reaches you in ${service.eta}. Call ${siteConfig.phoneDisplay} for instant dispatch.`}
      />
    </>
  );
}
