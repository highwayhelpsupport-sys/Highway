"use client";

import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingEmergencyControls() {
  return (
    <>
      {/* Desktop: Subtle Minimal Corner Buttons */}
      <div className="fixed bottom-5 right-5 z-40 hidden md:flex items-center gap-2">
        <a
          href={siteConfig.getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Live Location"
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href={siteConfig.phoneHref}
          aria-label="Call HighwayHelp Helpline"
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition"
        >
          <Phone className="h-4 w-4 fill-current" />
          <span>{siteConfig.phoneDisplay}</span>
        </a>
      </div>

      {/* Mobile: Clean Sticky Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.08)]">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={siteConfig.phoneHref}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-orange-600 py-3 text-xs font-semibold text-white"
          >
            <Phone className="h-4 w-4 fill-current" />
            <span>Call Now</span>
          </a>
          <a
            href={siteConfig.getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 py-3 text-xs font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Pin</span>
          </a>
        </div>
      </div>
    </>
  );
}
