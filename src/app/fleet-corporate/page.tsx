import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Truck,
  Building2,
  FileCheck2,
  Clock,
  Check,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "Corporate Fleet & B2B Highway Roadside Assistance India",
  description:
    "24×7 Pan-India B2B Roadside Assistance & Flatbed Towing for corporate car fleets, employee transport, self-drive rentals, car dealerships & intercity travel agencies. Call +91 76689 66708.",
  alternates: { canonical: "/fleet-corporate" },
};

const b2bBenefits = [
  {
    icon: Clock,
    title: "Dedicated Priority SLA Desk",
    desc: "Fast-track dispatch for company vehicles, executives, and passenger cabs with live WhatsApp ETA updates for fleet managers.",
  },
  {
    icon: FileCheck2,
    title: "Consolidated Monthly GST Billing",
    desc: "Single itemized monthly GST invoice with vehicle registration logs, GPS pickup/drop coordinates, and digital job sheets.",
  },
  {
    icon: Truck,
    title: "Multi-Class Fleet Coverage",
    desc: "Sedans, Tempo Travellers, luxury executive cars, EV fleets, and light commercial vans covered across 500+ Indian cities.",
  },
  {
    icon: ShieldCheck,
    title: "Custom Per-Vehicle Annual Pricing",
    desc: "Volume-discounted annual RSA retainers or zero-retainer corporate pay-per-use agreements tailored to your fleet size.",
  },
];

export default function FleetCorporatePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Corporate & Fleet RSA", path: "/fleet-corporate" },
        ])}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="text-xs font-medium text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>{" "}
            / <span className="text-slate-900">Corporate &amp; Fleet RSA</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            B2B &amp; Enterprise Mobility
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900 max-w-2xl">
            24×7 Pan-India Roadside Assistance for Fleets, Rentals &amp; Dealerships
          </h1>
          <p className="mt-4 max-w-2xl text-slate-600 text-base leading-relaxed">
            Minimize vehicle downtime and protect your passengers across Indian
            cities and expressways with dedicated SLA-backed flatbed towing,
            on-spot mechanics, and consolidated GST billing.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-6 py-3 text-sm font-semibold text-white transition"
            >
              <Phone className="h-4 w-4 fill-current" />
              <span>Talk to Fleet Desk: {siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.getWhatsAppUrl(
                "Hi HighwayHelp B2B Team, I would like a Corporate / Fleet RSA proposal for our vehicles."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 hover:border-emerald-600 px-6 py-3 text-sm font-semibold text-slate-800 transition"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              <span>Request Proposal on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {b2bBenefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl bg-white border border-slate-200 p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 mb-4">
                  <b.icon className="h-5 w-5" />
                </span>
                <h2 className="text-lg font-bold text-slate-900">{b.title}</h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-600 mb-2">
              <Building2 className="h-4 w-4" />
              <span>Who We Partner With</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              Industries Powered by HighwayHelp Pan-India RSA
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-slate-700">
              {[
                "Corporate Employee Transport Fleets",
                "Self-Drive & Chauffeur Car Rentals",
                "Intercity Taxi & Airport Cab Operators",
                "Authorized Car Dealerships & EV Showrooms",
                "Pre-Owned Car Platforms & Auctions",
                "Motor Insurance & Warranty Partners",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-100 px-3.5 py-2.5"
                >
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EmergencyBanner
        title="Ready to Onboard Your Fleet?"
        subtitle="Get custom Pan-India RSA coverage for 5 to 1,000+ vehicles with zero onboarding delay."
      />
    </>
  );
}
