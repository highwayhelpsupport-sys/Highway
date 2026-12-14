import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "All 24×7 Car Roadside Assistance & Towing Services Across India",
  description:
    "Explore all 9 Pan-India 24×7 roadside assistance services by HighwayHelp: flatbed car towing, battery jump start, doorstep battery replacement, flat tyre repair, fuel delivery, car lockout, mobile mechanic & accident recovery. Call +91 76689 66708.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="bg-[#0a182e] text-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-semibold text-slate-400 mb-4">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-[#ffc20e]">Services</span>
          </nav>
          <p className="eyebrow-dash text-[#ffc20e]">
            9 FULL-SPECTRUM EMERGENCY SERVICES
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white max-w-3xl">
            24×7 Pan-India Roadside Assistance &amp; Flatbed Car Towing
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-base sm:text-lg">
            Every mechanical, electrical, tyre, fuel, lockout, or accident
            emergency handled in 15–25 minutes across Indian cities and National
            Highways.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-6 py-3.5 text-sm font-black text-white shadow-lg"
            >
              <Phone className="h-4 w-4 fill-current" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#22c55e] px-6 py-3.5 text-sm font-extrabold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Live Pin</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f0e6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          {services.map((service) => (
            <article
              key={service.slug}
              className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-[#e5dcc9] bg-[#fcfaf5] shadow-sm hover:border-[#ff6b00] hover:shadow-xl transition"
            >
              <div className="relative lg:col-span-4 min-h-56 bg-[#0a182e]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="rounded-lg bg-[#ffc20e] px-2.5 py-1 text-xs font-black text-[#061121]">
                    {service.number}
                  </span>
                  <span className="rounded-lg bg-[#061121]/85 px-2.5 py-1 text-xs font-bold text-white">
                    ETA {service.eta}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0a182e] text-[#ffc20e]">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-[#0a182e]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:text-[#e6172a] transition"
                      >
                        {service.title}
                      </Link>
                    </h2>
                  </div>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.whatsIncluded.slice(0, 4).map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16a34a] mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#e5dcc9]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0a182e] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#ffc20e] hover:bg-[#17345e] transition"
                  >
                    <span>Full Details &amp; FAQs</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white"
                  >
                    <Phone className="h-4 w-4 fill-current" />
                    <span>Call {siteConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={siteConfig.getWhatsAppUrl(service.whatsappPrefill)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#22c55e] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
