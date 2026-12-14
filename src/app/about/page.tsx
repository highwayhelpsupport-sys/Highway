import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck, Truck, Users, Globe } from "lucide-react";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "About HighwayHelp — India's 24×7 Pan-India Roadside Assistance Network",
  description:
    "Learn how HighwayHelp delivers 15–25 minute 24×7 car roadside assistance, hydraulic flatbed towing & mobile mechanic services across 500+ Indian cities and National Highways.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="text-xs font-medium text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>{" "}
            / <span className="text-slate-900">About HighwayHelp</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            About Us
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900 max-w-2xl">
            Dependable 24×7 Roadside Help Across India&apos;s Cities &amp; Highways
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 text-base leading-relaxed">
            HighwayHelp operates a centralized 24×7 dispatch desk backed by
            1,200+ GPS-tracked flatbed tow trucks, recovery cranes, and verified
            mobile car mechanics across 500+ Indian cities and major National
            Highways.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 max-w-3xl space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              Built for Real Indian Driving Conditions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              From midnight dead batteries inside office basements in Delhi NCR,
              Gurgaon, Mumbai, or Bengaluru to high-speed tyre blowouts on
              NH-48, Yamuna Expressway, or Mumbai–Pune Expressway, we focus on
              three essentials: fast arrival, scratch-free vehicle handling, and
              honest upfront quotes.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 pt-1">
              {[
                "Verified multi-brand mechanics & trained flatbed operators",
                "Zero-damage hydraulic flatbeds safe for luxury, AWD & EV cars",
                "Upfront fixed pricing before dispatch—zero hidden surcharges",
                "Digital UPI/Card payments & GST invoices for insurance claims",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Truck,
                title: "1,200+ Active Fleet",
                desc: "Hydraulic flatbeds, wheel-lifts, cranes & mobile mechanic vans.",
              },
              {
                icon: Globe,
                title: "500+ Cities & NHs",
                desc: "Unified Pan-India coverage across major metros and expressways.",
              },
              {
                icon: Users,
                title: "50,000+ Rescues",
                desc: "Rated 4.9★ by daily commuters, highway travellers & fleets.",
              },
              {
                icon: ShieldCheck,
                title: "100% Insured Handling",
                desc: "Soft-strap tie-downs, ECU surge protection & vetted workshops.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl bg-white border border-slate-200 p-5"
              >
                <card.icon className="h-5 w-5 text-orange-600 mb-3" />
                <h3 className="text-base font-bold text-slate-900">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
