import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { membershipPlans } from "@/data/memberships";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "Annual Pan-India Roadside Assistance (RSA) Membership Plans",
  description:
    "Protect your car across Indian cities & National Highways with HighwayHelp Annual RSA Membership starting at ₹999/yr. Flagship Platinum Plan ₹1,599/yr covers 6 free RSA calls + 2 free flatbed tows. Call +91 76689 66708.",
  alternates: { canonical: "/membership" },
};

const membershipFaqs = [
  {
    question: "When does my HighwayHelp Annual RSA Membership activate?",
    answer:
      "Your digital membership card activates within 24 hours of confirmation on WhatsApp.",
  },
  {
    question:
      "Does the Platinum Plan cover National Highways and outstation road trips?",
    answer:
      "Yes. Both the Platinum Pan-India Plan (₹1,599/year) and Highway Pro Plan (₹2,999/year) cover 500+ Indian cities and all major National Highways & Expressways.",
  },
  {
    question: "Can I add two family cars or a corporate fleet?",
    answer:
      "Yes, Highway Pro covers up to 2 family cars (including SUVs, EVs & luxury sedans). For 5+ fleet vehicles, call +91 76689 66708.",
  },
];

export default function MembershipPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "RSA Membership Plans", path: "/membership" },
        ])}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="text-xs font-medium text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>{" "}
            / <span className="text-slate-900">RSA Membership Plans</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            Annual Pan-India Coverage
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900 max-w-2xl">
            Drive Every City &amp; National Highway Worry-Free
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 text-base">
            One highway flatbed tow typically costs ₹3,000–₹6,000. Lock in 365
            days of cashless roadside assistance starting at ₹83/month.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {membershipPlans.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                  plan.popular
                    ? "border-2 border-slate-900 bg-white shadow-md"
                    : "border border-slate-200 bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h2 className="text-lg font-bold text-slate-900">
                      {plan.name}
                    </h2>
                    {plan.badge && (
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          plan.popular
                            ? "bg-orange-600 text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {plan.subtitle}
                  </p>
                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold text-slate-900">
                      {plan.priceYearly}
                    </span>
                    <span className="text-xs text-slate-500">
                      / year ({plan.priceMonthlyHint})
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-orange-600">
                    {plan.validity}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100 space-y-2">
                  <a
                    href={siteConfig.getWhatsAppUrl(plan.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition ${
                      plan.popular
                        ? "bg-orange-600 hover:bg-orange-700 text-white"
                        : "bg-slate-900 hover:bg-orange-600 text-white"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Activate on WhatsApp</span>
                  </a>
                  <a
                    href={siteConfig.phoneHref}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call {siteConfig.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <ShieldCheck className="h-6 w-6 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Corporate Fleets &amp; Travel Operators
                </h3>
                <p className="text-sm text-slate-600 mt-0.5">
                  Managing 5 to 500+ vehicles? Get priority dispatch, GST
                  billing, and bulk annual pricing.
                </p>
              </div>
            </div>
            <a
              href={siteConfig.phoneHref}
              className="shrink-0 rounded-xl bg-slate-900 hover:bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition"
            >
              Call Fleet Desk
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
            Membership FAQs
          </h2>
          <FaqAccordion items={membershipFaqs} />
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
