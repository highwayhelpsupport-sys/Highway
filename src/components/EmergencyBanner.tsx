import { Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function EmergencyBanner({
  title = "Stranded Right Now? Live Rescue Dispatches in 15 Minutes.",
  subtitle = "One direct call connects you to 1,200+ GPS-tracked flatbed tow trucks, battery vans, and mobile mechanics across 500+ Indian cities and every major National Highway.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[36px] bg-[#0b0f17] bg-dark-grid text-white px-6 py-12 sm:px-12 sm:py-16 shadow-2xl border border-white/10">
          {/* Ambient Signal Glow */}
          <div className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#ff5a00]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[#ffb800]/15 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-3.5 py-1 text-xs font-bold text-[#ffb800]">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                24×7×365 Pan-India Highway Control Room
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                {title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <a
                href={siteConfig.phoneHref}
                className="signal-pulse inline-flex items-center justify-center gap-2.5 rounded-full bg-[#ff5a00] hover:bg-[#e65000] px-7 py-4 text-sm sm:text-base font-extrabold text-white shadow-xl transition"
              >
                <Phone className="h-5 w-5 fill-current" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-100 px-7 py-4 text-sm sm:text-base font-bold text-[#0b0f17] transition"
              >
                <MessageCircle className="h-5 w-5 text-[#10b981]" />
                <span>WhatsApp Pin</span>
                <ArrowUpRight className="h-4 w-4 opacity-60" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
