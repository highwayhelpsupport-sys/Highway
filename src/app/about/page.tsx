import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  ShieldCheck,
  Truck,
  Users,
  Globe,
  Clock,
  Wrench,
  Award,
  Phone,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "About HighwayHelp — India's 24×7 Pan-India Roadside Assistance Network",
  description:
    "Discover HighwayHelp's mission, 1,200+ GPS-tracked flatbed & mechanic fleet, safety protocols, and 24×7 roadside assistance across 500+ Indian cities and National Highways.",
  alternates: { canonical: "/about" },
};

const standards = [
  {
    icon: Truck,
    title: "Zero-Damage Flatbed Standards",
    desc: "Hydraulic tilt-beds with soft nylon wheel-chock straps built specifically for luxury sedans, AWD SUVs, automatic gearboxes, and Electric Vehicles.",
  },
  {
    icon: Wrench,
    title: "OEM-Grade Mobile Diagnostics",
    desc: "Every roadside mechanic van carries OBD-II fault scanners, surge-protected lithium jump starters, cordless impact wrenches, and safety cones.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Crew & Upfront Quotes",
    desc: "Background-checked operators with fixed pre-dispatch pricing, live WhatsApp tracking, and GST invoices accepted by motor insurers.",
  },
  {
    icon: Clock,
    title: "24×7×365 Central Highway Desk",
    desc: "Direct human coordinators monitoring major expressway toll corridors and metro zones around the clock—including midnight and heavy monsoons.",
  },
];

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
            / <span className="text-slate-900">About Us</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            About HighwayHelp
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900 max-w-2xl leading-tight">
            Built So No Indian Driver Ever Feels Helpless on a Highway or City Road
          </h1>
          <p className="mt-4 max-w-2xl text-slate-600 text-base leading-relaxed">
            HighwayHelp operates a centralized 24×7 roadside rescue network
            spanning <strong>500+ Indian cities and every major National Highway</strong>.
            From 15-minute urban jump starts to high-speed expressway flatbed
            recovery, we combine fast GPS dispatch with transparent, honest
            service.
          </p>

          {/* Key Footprint Numbers */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-slate-200">
            {siteConfig.stats.map((st) => (
              <div key={st.label}>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {st.value}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story & Promise */}
      <section className="bg-slate-50 py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Why We Started HighwayHelp
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every Indian motorist has experienced or feared the same moment: a
              dead battery inside a late-night basement parking, a sudden tyre
              burst on Yamuna Expressway or NH-48, or an overheating engine
              hundreds of kilometers from home—followed by unverified numbers,
              hours of waiting, and unfair last-minute pricing.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We built <strong>HighwayHelp</strong> to fix roadside assistance
              at its core: one reliable 24×7 helpline (
              <a
                href={siteConfig.phoneHref}
                className="font-semibold text-slate-900 underline"
              >
                {siteConfig.phoneDisplay}
              </a>
              ), live human dispatchers, GPS-staged flatbed trucks near toll
              plazas, and trained multi-brand mechanics who fix over 70% of
              breakdowns right on the spot.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 pt-2">
              {[
                "15–25 min average arrival in metro hubs & 20–35 min on major expressways",
                "Zero hidden night, highway, or luxury-vehicle surprise fees",
                "Insured handling for Maruti, Hyundai, Tata, Mahindra, Toyota, VW, BMW, Mercedes & EVs",
                "Both instant on-demand service and ₹999–₹2,999/yr Annual RSA Memberships",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
              <Award className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-bold text-slate-900">
                4.9★ Rated Across {siteConfig.reviewCount} Rescues
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Read real midnight and expressway rescue stories shared by car
                owners across Delhi NCR, Gurgaon, Mumbai, Pune, Bengaluru,
                Hyderabad, and Jaipur.
              </p>
              <Link
                href="/reviews"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
              >
                <span>Read customer reviews</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
              <Users className="h-6 w-6 text-orange-600" />
              <h3 className="text-lg font-bold text-slate-900">
                Corporate Fleets &amp; Travel Partners
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Operating employee cabs, intercity taxis, or company car pools?
                Partner with our B2B highway rescue desk for priority SLA
                dispatch.
              </p>
              <Link
                href="/fleet-corporate"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
              >
                <span>Explore Fleet RSA</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Operating & Safety Standards */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
              Our Standards
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
              How We Keep Every Vehicle &amp; Passenger Safe
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {standards.map((st) => (
              <div
                key={st.title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 mb-4">
                  <st.icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {st.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 pt-6 border-t border-slate-200">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-3 text-sm font-semibold text-white transition"
            >
              <Phone className="h-4 w-4 fill-current" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 hover:border-slate-400 px-5 py-3 text-sm font-semibold text-slate-800 transition"
            >
              <Globe className="h-4 w-4 text-orange-600" />
              <span>View Pan-India Coverage</span>
            </Link>
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
