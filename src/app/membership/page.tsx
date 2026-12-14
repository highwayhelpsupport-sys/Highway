import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Phone, Sparkles, ShieldCheck } from "lucide-react";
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
      "Your digital membership card activates within 24 hours of confirmation on WhatsApp (instant activation option available for existing customers).",
  },
  {
    question: "Does the Platinum Plan cover National Highways and outstation road trips?",
    answer:
      "Yes! The Platinum Pan-India Plan (₹1,599/year) and Highway Pro Plan (₹2,999/year) cover 500+ Indian cities and all major National Highways & Expressways nationwide.",
  },
  {
    question: "Can I add two family cars or a corporate fleet?",
    answer:
      "Yes, Highway Pro covers up to 2 family cars (including SUVs, EVs & luxury sedans). For 5+ fleet vehicles, call +91 76689 66708 for custom B2B rates.",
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

      <section className="bg-[#0a182e] text-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <nav className="text-xs font-semibold text-slate-400 mb-4">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-[#ffc20e]">RSA Membership Plans</span>
          </nav>
          <p className="eyebrow-dash text-[#ffc20e] justify-center">
            ANNUAL PAN-INDIA ROADSIDE PROTECTION
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">
            Drive Every City &amp; National Highway Worry-Free
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-slate-300 text-base sm:text-lg">
            One breakdown flatbed tow costs ₹3,000–₹6,000+. Lock in 365 days of
            cashless 24×7 Pan-India Roadside Assistance starting at just ₹83/month.
          </p>
        </div>
      </section>

      <section className="bg-[#f5f0e6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {membershipPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-7 ${
                  plan.popular
                    ? "bg-[#0a182e] text-white ring-4 ring-[#ffc20e] shadow-2xl"
                    : "bg-white text-[#0a182e] border border-[#e5dcc9] shadow-sm"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3.5 left-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-3.5 py-1 text-[11px] font-black uppercase text-white shadow">
                    <Sparkles className="h-3 w-3" />
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h2 className="text-2xl font-black">{plan.name}</h2>
                  <p
                    className={`mt-1 text-xs ${
                      plan.popular ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {plan.subtitle}
                  </p>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-4xl font-black">{plan.priceYearly}</span>
                    <span
                      className={`text-sm font-bold ${
                        plan.popular ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      / year ({plan.priceMonthlyHint})
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs font-bold ${
                      plan.popular ? "text-[#ffc20e]" : "text-[#e6172a]"
                    }`}
                  >
                    {plan.validity}
                  </p>
                  <ul className="mt-6 space-y-3 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            plan.popular ? "text-[#ffc20e]" : "text-[#16a34a]"
                          }`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-2.5">
                  <a
                    href={siteConfig.getWhatsAppUrl(plan.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] py-3.5 text-sm font-black text-white shadow-lg hover:brightness-110 transition"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Get Membership on WhatsApp →</span>
                  </a>
                  <a
                    href={siteConfig.phoneHref}
                    className={`flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold border ${
                      plan.popular
                        ? "border-white/20 text-white hover:bg-white/10"
                        : "border-slate-300 text-[#0a182e] hover:bg-slate-100"
                    }`}
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call {siteConfig.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-white border border-[#e5dcc9] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0a182e] text-[#ffc20e]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-[#0a182e]">
                  Corporate Fleets, Travel Agencies &amp; Cab Operators
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Manage 5 to 500+ vehicles? Get dedicated priority highway
                  response, centralized GST billing, and bulk annual discounts.
                </p>
              </div>
            </div>
            <a
              href={siteConfig.phoneHref}
              className="shrink-0 rounded-xl bg-[#0a182e] px-6 py-3.5 text-sm font-black text-[#ffc20e] hover:bg-[#17345e]"
            >
              Talk to Fleet Desk
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0a182e] text-center mb-8">
            Membership FAQs
          </h2>
          <FaqAccordion items={membershipFaqs} />
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
