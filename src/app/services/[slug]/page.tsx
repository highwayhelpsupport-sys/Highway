import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  MessageCircle,
  Check,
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
            <Link href="/services" className="hover:text-slate-900">
              Services
            </Link>
            <span>/</span>
            <span className="text-slate-900">{service.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-orange-600">
                <ServiceIcon name={service.iconName} className="h-4 w-4" />
                <span>
                  Service {service.number} · Avg ETA {service.eta}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight text-slate-900">
                {service.title}
              </h1>

              <p className="text-base text-slate-600 leading-relaxed">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-700">
                {service.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5"
                  >
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    {h}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-6 py-3.5 text-sm font-semibold text-white transition"
                >
                  <Phone className="h-4 w-4 fill-current" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl(service.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EmergencyBookingForm defaultService={service.shortTitle} compact />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-7">
            <h2 className="text-xl font-bold text-slate-900">
              What&apos;s Included in {service.shortTitle}
            </h2>
            <ul className="mt-5 space-y-3">
              {service.whatsIncluded.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-600 mb-2">
                <Car className="h-4 w-4" />
                <span>Supported Vehicles</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {service.vehicleTypes.map((vt) => (
                  <li key={vt} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                    <span>{vt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5 text-sm">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <Clock className="h-4 w-4 text-orange-600" />
                <span>Average Arrival: {service.eta}</span>
              </div>
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Pricing: {service.startingHint}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
            How {service.shortTitle} Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.processSteps.map((st, idx) => (
              <div
                key={st.title}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-5"
              >
                <span className="text-xs font-bold text-orange-600">
                  Step 0{idx + 1}
                </span>
                <h3 className="mt-1 text-base font-bold text-slate-900">
                  {st.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
            {service.shortTitle} — FAQs
          </h2>
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
              Available Across Highways &amp; Cities
            </h2>
            <div className="flex flex-wrap gap-2">
              {[...highwayLocations.slice(0, 6), ...cityLocations.slice(0, 6)].map(
                (loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="rounded-lg border border-slate-200 bg-slate-50 hover:border-orange-500 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-orange-600 transition"
                  >
                    {service.shortTitle} in {loc.shortName}
                  </Link>
                )
              )}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
              Other Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {otherServices.slice(0, 4).map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white hover:border-orange-500 p-3.5 text-sm font-semibold text-slate-800 hover:text-orange-600 transition"
                >
                  <span>{rel.shortTitle}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EmergencyBanner
        title={`Need ${service.shortTitle} Right Now?`}
        subtitle={`Average dispatch arrival is ${service.eta}. Call ${siteConfig.phoneDisplay} for immediate roadside support.`}
      />
    </>
  );
}
