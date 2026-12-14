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

      <section className="bg-[#0a182e] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-semibold text-slate-400 mb-4">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-[#ffc20e]">Contact &amp; Dispatch</span>
          </nav>
          <p className="eyebrow-dash text-[#ffc20e]">LIVE 24×7 HIGHWAY CONTROL ROOM</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white">
            Immediate Roadside Dispatch &amp; Support
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            For the fastest rescue on a highway or city road, call{" "}
            <a
              href={siteConfig.phoneHref}
              className="font-black text-[#ffc20e] underline"
            >
              {siteConfig.phoneDisplay}
            </a>{" "}
            directly or auto-detect your GPS pin below.
          </p>
        </div>
      </section>

      <section className="bg-[#f5f0e6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-4 rounded-2xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] p-5 text-white shadow-xl"
            >
              <Phone className="h-7 w-7 fill-current shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase opacity-90">
                  24×7 Emergency Helpline
                </p>
                <p className="text-2xl font-black">{siteConfig.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-[#22c55e] p-5 text-white shadow-lg"
            >
              <MessageCircle className="h-7 w-7 fill-current shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase opacity-90">
                  WhatsApp Live Location SOS
                </p>
                <p className="text-xl font-black">{siteConfig.phoneDisplay}</p>
              </div>
            </a>

            <div className="rounded-2xl bg-white border border-[#e5dcc9] p-6 space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#ff6b00] shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-[#0a182e]">Operating Hours</p>
                  <p>Open 24 Hours × 7 Days × 365 Days (No Holidays)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#e6172a] shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-[#0a182e]">
                    Central Dispatch Hub
                  </p>
                  <p>
                    {siteConfig.headquarters.streetAddress},{" "}
                    {siteConfig.headquarters.addressLocality},{" "}
                    {siteConfig.headquarters.addressRegion} –{" "}
                    {siteConfig.headquarters.postalCode}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#0a182e] shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-[#0a182e]">
                    Support &amp; B2B Fleet Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-[#e6172a] font-semibold hover:underline"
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
