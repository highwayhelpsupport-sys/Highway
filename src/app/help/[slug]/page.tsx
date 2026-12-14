import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, MessageCircle, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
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

      <section className="bg-[#0a182e] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ffc20e]/15 border border-[#ffc20e]/40 px-3.5 py-1 text-xs font-extrabold text-[#ffc20e]">
              <ShieldCheck className="h-4 w-4" />
              {page.eyebrow} · {page.etaBadge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight text-white">
              {page.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {page.intro}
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
                  `Hi HighwayHelp, I found your "${page.keywordLabel}" page and need urgent assistance.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#22c55e] px-7 py-4 text-base font-extrabold text-white"
              >
                <MessageCircle className="h-5 w-5 fill-current" />
                <span>WhatsApp Live Pin</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EmergencyBookingForm compact />
          </div>
        </div>
      </section>

      <section className="bg-[#f5f0e6] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          {page.sections.map((sec) => (
            <div
              key={sec.heading}
              className="rounded-3xl bg-white border border-[#e5dcc9] p-7 sm:p-8"
            >
              <h2 className="text-2xl font-black text-[#0a182e]">
                {sec.heading}
              </h2>
              <p className="mt-3 text-slate-600 leading-relaxed">{sec.body}</p>
              {sec.bullets && (
                <ul className="mt-5 space-y-3">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16a34a] mt-0.5" />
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
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="text-2xl font-black text-[#0a182e] mb-6 text-center">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={page.faqs} />
          </div>

          {relatedServices.length > 0 && (
            <div className="pt-6 border-t border-slate-200">
              <h3 className="text-lg font-extrabold text-[#0a182e] mb-4">
                Related 24×7 Emergency Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedServices.map((rs) => (
                  <Link
                    key={rs.slug}
                    href={`/services/${rs.slug}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#fcfaf5] px-4 py-3.5 text-sm font-bold text-[#0a182e] hover:border-[#ff6b00] hover:text-[#e6172a]"
                  >
                    <span>{rs.title}</span>
                    <ArrowRight className="h-4 w-4 text-[#ff6b00] shrink-0" />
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
