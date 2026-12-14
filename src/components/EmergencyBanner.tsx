import { Phone, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export function EmergencyBanner({
  title = "Stranded on a Highway or City Road Right Now?",
  subtitle = "Our GPS-tracked flatbed tow trucks and certified mobile mechanics are on standby 24×7 across India. Upfront pricing, zero hidden fees.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#b80f1f] via-[#e6172a] to-[#ff6b00] text-white">
      <div className="hazard-stripe-amber h-3 w-full" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-black/25 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#ffc20e]">
              <ShieldCheck className="h-4 w-4" />
              24×7 Pan-India Emergency Rescue Desk
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-white">
              {title}
            </h2>
            <p className="mt-3 text-base text-white/90 leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0 w-full sm:w-auto">
            <a
              href={siteConfig.phoneHref}
              className="flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-[#0a182e] px-7 py-4 text-base font-black text-[#ffc20e] shadow-2xl hover:bg-[#061121] transition"
            >
              <Phone className="h-5 w-5 fill-current" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-white px-7 py-4 text-base font-extrabold text-[#0a182e] shadow-xl hover:bg-[#f5f0e6] transition"
            >
              <MessageCircle className="h-5 w-5 text-[#16a34a] fill-[#22c55e]/20" />
              <span>WhatsApp Live Pin</span>
            </a>
          </div>
        </div>
      </div>
      <div className="hazard-stripe-amber h-3 w-full" />
    </section>
  );
}
