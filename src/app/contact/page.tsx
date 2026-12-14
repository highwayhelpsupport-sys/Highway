import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EmergencyBookingForm } from "@/components/EmergencyBookingForm";

export const metadata: Metadata = {
  title: "24×7 Emergency Contact & Live GPS Dispatch — +91 76689 66708",
  description:
    "Contact HighwayHelp 24×7 Pan-India Car Roadside Assistance Helpline at +91 76689 66708 or send your live GPS pin via WhatsApp for immediate flatbed towing & mobile mechanic dispatch.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="text-xs font-medium text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>{" "}
            / <span className="text-slate-900">Contact</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            24×7 Dispatch Desk
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Contact HighwayHelp
          </h1>
          <p className="mt-3 max-w-xl text-slate-600 text-base">
            For the fastest rescue on a highway or city road, call{" "}
            <a
              href={siteConfig.phoneHref}
              className="font-bold text-slate-900 underline"
            >
              {siteConfig.phoneDisplay}
            </a>{" "}
            or submit your location below.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3.5">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 p-5 text-white transition"
            >
              <Phone className="h-6 w-6 fill-current shrink-0" />
              <div>
                <p className="text-xs opacity-90">24×7 Emergency Helpline</p>
                <p className="text-xl font-bold">{siteConfig.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-600 p-5 text-slate-900 transition"
            >
              <MessageCircle className="h-6 w-6 text-emerald-600 shrink-0" />
              <div>
                <p className="text-xs text-slate-500">WhatsApp Live Pin</p>
                <p className="text-lg font-bold">{siteConfig.phoneDisplay}</p>
              </div>
            </a>

            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Hours</p>
                  <p className="text-xs text-slate-600">
                    Open 24 Hours × 7 Days × 365 Days
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">
                    Central Dispatch Hub
                  </p>
                  <p className="text-xs text-slate-600">
                    {siteConfig.headquarters.streetAddress},{" "}
                    {siteConfig.headquarters.addressLocality},{" "}
                    {siteConfig.headquarters.addressRegion} –{" "}
                    {siteConfig.headquarters.postalCode}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-xs text-orange-600 hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EmergencyBookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
