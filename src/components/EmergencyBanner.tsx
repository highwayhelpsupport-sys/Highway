import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function EmergencyBanner({
  title = "Need Roadside Help Right Now?",
  subtitle = "Call +91 76689 66708 or share your live location on WhatsApp. Flatbed tow trucks and mobile mechanics reach you in 15–25 minutes across India.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      {/* Subtle 35% Background Image (minimalist, restrained visual weight) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/service-towing-flatbed.jpg"
          alt="HighwayHelp 24x7 highway roadside towing background"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-slate-900/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-6 py-3.5 text-sm font-semibold text-white transition"
            >
              <Phone className="h-4 w-4 fill-current" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 px-6 py-3.5 text-sm font-semibold text-slate-900 transition"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              <span>WhatsApp Location</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
