import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { homeFaqs } from "@/data/content";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "FAQs & Help Center — 24×7 Car Roadside Assistance India",
  description:
    "Answers to common questions about HighwayHelp 24×7 roadside assistance: dispatch ETA, flatbed towing for EVs & luxury cars, highway coverage, transparent pricing, GST insurance invoices & annual RSA plans.",
  alternates: { canonical: "/faq" },
};

const pricingInsuranceFaqs = [
  {
    question: "How do I know the price before a tow truck or mechanic arrives?",
    answer:
      "Our dispatch coordinator always quotes a fixed upfront price over call or WhatsApp based on your service type, vehicle class, and distance before assigning the unit. There are zero hidden midnight or highway surcharges.",
  },
  {
    question: "Will I get a GST invoice for motor insurance reimbursement?",
    answer:
      "Yes. Every completed rescue or flatbed tow receives a clean digital GST invoice mentioning your vehicle number, date, location, and distance—ready for insurance RSA reimbursement.",
  },
  {
    question: "Is there any cancellation fee if my car starts before dispatch?",
    answer:
      "If you cancel before the technician or tow truck leaves our hub, cancellation is completely free. Once a vehicle is en route or has reached your spot, a nominal mobilization fee applies.",
  },
];

const membershipExtraFaqs = [
  {
    question: "Can I call HighwayHelp without buying an annual membership?",
    answer:
      "Yes! Anyone can call +91 76689 66708 anytime for instant on-demand pay-per-use assistance across India.",
  },
  {
    question: "What does the ₹1,599/year Platinum Pan-India Plan include?",
    answer:
      "It includes 6 free RSA visits (jump start, stepney change, fuel delivery, car key lockout), 2 free flatbed/wheel-lift tows (up to 40 km each), 10% partner garage discount, and Pan-India city + highway coverage for 1 full year.",
  },
];

export default function FaqPage() {
  const allFaqs = [...homeFaqs, ...pricingInsuranceFaqs, ...membershipExtraFaqs];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((f) => ({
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
          { name: "FAQs", path: "/faq" },
        ])}
      />
      <JsonLd data={faqJsonLd} />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav className="text-xs font-medium text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>{" "}
            / <span className="text-slate-900">FAQs &amp; Help Center</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            Help Center
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-slate-600 text-base">
            Clear answers about arrival times, flatbed safety, pricing, and
            Pan-India coverage. Need urgent assistance? Call{" "}
            <a
              href={siteConfig.phoneHref}
              className="font-semibold text-slate-900 underline"
            >
              {siteConfig.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-12">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-4">
              Emergency Dispatch, Towing &amp; Coverage
            </h2>
            <div className="rounded-2xl bg-white border border-slate-200 px-6 py-2">
              <FaqAccordion items={homeFaqs} />
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-4">
              Pricing, Payments &amp; Insurance Billing
            </h2>
            <div className="rounded-2xl bg-white border border-slate-200 px-6 py-2">
              <FaqAccordion items={pricingInsuranceFaqs} />
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-4">
              Annual RSA Memberships
            </h2>
            <div className="rounded-2xl bg-white border border-slate-200 px-6 py-2">
              <FaqAccordion items={membershipExtraFaqs} />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Didn&apos;t find your answer?
              </h3>
              <p className="text-sm text-slate-600">
                Our 24×7 highway dispatch coordinators are happy to help over
                call or WhatsApp.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-2.5 text-xs font-semibold text-white transition"
              >
                <Phone className="h-3.5 w-3.5 fill-current" />
                <span>Call Now</span>
              </a>
              <a
                href={siteConfig.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 hover:border-emerald-600 px-4 py-2.5 text-xs font-semibold text-slate-800 transition"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
