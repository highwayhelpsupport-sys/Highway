import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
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

      <section className="bg-white bg-telemetry-grid pt-10 pb-14 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-semibold text-slate-500 mb-4">
            <Link href="/" className="hover:text-[#0b0f17]">
              Home
            </Link>{" "}
            / <span className="text-[#ff5a00]">Dispatch Desk &amp; Contact</span>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700 mb-3">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Live 24×7 Highway Control Room
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#0b0f17] tracking-tight">
            Immediate Roadside Dispatch &amp; Support
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            For the fastest rescue on a highway or city road, dial{" "}
            <a
              href={siteConfig.phoneHref}
              className="font-bold text-[#0b0f17] underline decoration-[#ff5a00] decoration-2 underline-offset-4"
            >
              {siteConfig.phoneDisplay}
            </a>{" "}
            directly or lock your live GPS pin below.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f6fa] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center justify-between rounded-3xl bg-[#ff5a00] hover:bg-[#e65000] p-5 text-white shadow-lg transition"
            >
              <div className="flex items-center gap-4">
                <Phone className="h-7 w-7 fill-current shrink-0" />
                <div>
                  <p className="text-xs font-bold uppercase opacity-90">
                    24×7 Emergency Helpline
                  </p>
                  <p className="text-2xl font-extrabold">
                    {siteConfig.phoneDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5" />
            </a>

            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-3xl bg-[#0b0f17] hover:bg-[#10b981] p-5 text-white shadow-md transition"
            >
              <div className="flex items-center gap-4">
                <MessageCircle className="h-7 w-7 text-[#10b981] shrink-0" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400">
                    WhatsApp Live Location SOS
                  </p>
                  <p className="text-xl font-bold">{siteConfig.phoneDisplay}</p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5" />
            </a>

            <div className="rounded-3xl bg-white border border-slate-200/90 p-6 space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#ff5a00] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#0b0f17]">Operating Hours</p>
                  <p>Open 24 Hours × 7 Days × 365 Days (No Holidays)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#ff5a00] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#0b0f17]">Central Dispatch Hub</p>
                  <p>
                    {siteConfig.headquarters.streetAddress},{" "}
                    {siteConfig.headquarters.addressLocality},{" "}
                    {siteConfig.headquarters.addressRegion} –{" "}
                    {siteConfig.headquarters.postalCode}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#0b0f17] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#0b0f17]">
                    Support &amp; B2B Fleet Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-[#ff5a00] font-semibold hover:underline"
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
