"use client";

import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingEmergencyControls() {
  return (
    <>
      {/* Desktop: Minimal Floating Obsidian Action Pill (zero clutter, zero popup interruption) */}
      <div className="fixed bottom-5 right-5 z-40 hidden md:flex items-center gap-2 rounded-full glass-dark border border-white/15 p-1.5 shadow-2xl">
        <a
          href={siteConfig.getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Live GPS Pin"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#10b981] hover:bg-[#059669] px-4 py-2.5 text-xs font-bold text-white transition"
        >
          <MessageCircle className="h-4 w-4 fill-current" />
          <span>WhatsApp</span>
        </a>
        <a
          href={siteConfig.phoneHref}
          aria-label="Call HighwayHelp 24x7 Helpline"
          className="signal-pulse inline-flex items-center gap-1.5 rounded-full bg-[#ff5a00] hover:bg-[#e65000] px-4 py-2.5 text-xs font-extrabold text-white transition"
        >
          <Phone className="h-4 w-4 fill-current" />
          <span>{siteConfig.phoneDisplay}</span>
        </a>
      </div>

      {/* Mobile: Sleek Floating Glass Command Dock */}
      <div className="fixed bottom-3 inset-x-3 z-50 md:hidden">
        <div className="glass-dark rounded-full border border-white/15 p-1.5 shadow-2xl grid grid-cols-2 gap-1.5">
          <a
            href={siteConfig.phoneHref}
            className="flex items-center justify-center gap-2 rounded-full bg-[#ff5a00] py-3 text-xs font-extrabold text-white active:scale-95 transition"
          >
            <Phone className="h-4 w-4 fill-current" />
            <span>Call SOS</span>
          </a>
          <a
            href={siteConfig.getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#10b981] py-3 text-xs font-extrabold text-white active:scale-95 transition"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            <span>WhatsApp Pin</span>
          </a>
        </div>
      </div>
    </>
  );
}
