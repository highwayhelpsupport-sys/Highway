import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  MessageCircle,
  Check,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { seoLandingPages, getSeoLandingBySlug } from "@/data/seo-landing";
import { services } from "@/data/services";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EmergencyBookingForm } from "@/components/EmergencyBookingForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export function generateStaticParams() {
  return seoLandingPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoLandingBySlug(slug);
  if (!page) return {};

  return {
    title: { absolute: page.seoTitle },
    description: page.seoDescription,
    keywords: page.seoKeywords,
    alternates: { canonical: `/help/${page.slug}` },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: `${siteConfig.url}/help/${page.slug}`,
    },
  };
}

export default async function SeoLandingRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getSeoLandingBySlug(slug);
  if (!page) notFound();

  const relatedServices = services.filter((s) =>
    page.relatedServiceSlugs.includes(s.slug)
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: page.keywordLabel, path: `/help/${page.slug}` },
        ])}
      />
      <JsonLd data={faqSchema} />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600">
              <ShieldCheck className="h-4 w-4" />
              {page.etaBadge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight text-slate-900">
              {page.h1}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {page.intro}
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
                  `Hi HighwayHelp, I need urgent assistance (${page.keywordLabel}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white transition"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Location</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EmergencyBookingForm compact />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-6">
          {page.sections.map((sec) => (
            <div
              key={sec.heading}
              className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7"
            >
              <h2 className="text-xl font-bold text-slate-900">
                {sec.heading}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {sec.body}
              </p>
              {sec.bullets && (
                <ul className="mt-4 space-y-2.5">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-10">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={page.faqs} />
          </div>

          {relatedServices.length > 0 && (
            <div className="pt-6 border-t border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Related Emergency Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedServices.map((rs) => (
                  <Link
                    key={rs.slug}
                    href={`/services/${rs.slug}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-orange-500 px-4 py-3 text-sm font-semibold text-slate-800 hover:text-orange-600 transition"
                  >
                    <span>{rs.title}</span>
                    <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
