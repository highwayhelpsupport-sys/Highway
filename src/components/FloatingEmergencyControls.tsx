"use client";

import { useEffect, useState } from "react";
import { Phone, MessageCircle, X, ShieldAlert, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingEmergencyControls() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Non-intrusive emergency SOS modal inspired by CarRoads — shown once per session after 12s
    try {
      const seen = sessionStorage.getItem("hh_sos_modal_seen");
      if (!seen) {
        const timer = setTimeout(() => {
          setShowModal(true);
          sessionStorage.setItem("hh_sos_modal_seen", "1");
        }, 12000);
        return () => clearTimeout(timer);
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  return (
    <>
      {/* Desktop Bottom-Right Floating Call & WhatsApp FABs (Omzee + CarRoads style) */}
      <div className="fixed bottom-6 right-5 z-40 hidden md:flex flex-col items-end gap-3">
        <a
          href={siteConfig.getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Emergency SOS"
          className="group flex items-center gap-2 rounded-full bg-[#22c55e] p-3.5 text-white shadow-xl hover:bg-[#16a34a] transition hover:scale-105"
        >
          <MessageCircle className="h-6 w-6 fill-current" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold transition-all duration-300 group-hover:max-w-xs group-hover:pr-1">
            WhatsApp Live GPS
          </span>
        </a>

        <a
          href={siteConfig.phoneHref}
          aria-label="Call HighwayHelp 24x7 Helpline"
          className="pulse-emergency group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e6172a] to-[#ff6b00] p-3.5 text-white shadow-xl hover:brightness-110 transition hover:scale-105"
        >
          <Phone className="h-6 w-6 fill-current" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-extrabold transition-all duration-300 group-hover:max-w-xs group-hover:pr-1">
            Call {siteConfig.phoneDisplay}
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Full-Width Dual CTA Bar (CarRoads inspired) */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-[#061121]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 shadow-2xl">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={siteConfig.phoneHref}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] py-3 text-sm font-extrabold text-white shadow-lg active:scale-95 transition"
          >
            <Phone className="h-4 w-4 fill-current" />
            <span>Call Now</span>
          </a>
          <a
            href={siteConfig.getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#22c55e] py-3 text-sm font-extrabold text-white shadow-lg active:scale-95 transition"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            <span>WhatsApp SOS</span>
          </a>
        </div>
      </div>

      {/* Quick Emergency Assistance Popup Modal (dismissible, once per session) */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sos-modal-title"
        >
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
            <div className="hazard-stripe-amber h-2.5 w-full" />
            <button
              type="button"
              onClick={() => setShowModal(false)}
              aria-label="Close emergency popup"
              className="absolute right-3.5 top-5 rounded-full bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#e6172a]">
                <ShieldAlert className="h-7 w-7" />
              </div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#ff6b00]">
                24×7 Pan-India Emergency Rescue
              </p>
              <h3
                id="sos-modal-title"
                className="mt-1 text-xl font-extrabold text-[#0a182e]"
              >
                Stranded Right Now? Help Reaches in 15 Mins!
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Flatbed towing, battery jump start, flat tyre, fuel delivery, or on-spot mechanic across India &amp; all National Highways.
              </p>

              <div className="mt-5 space-y-2.5">
                <a
                  href={siteConfig.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] py-3.5 text-base font-extrabold text-white shadow-lg hover:brightness-110 transition"
                >
                  <Phone className="h-5 w-5 fill-current" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#22c55e] py-3 text-sm font-bold text-white hover:bg-[#16a34a] transition"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Share Live Location on WhatsApp</span>
                </a>
              </div>

              <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="h-3.5 w-3.5 text-[#ff6b00]" />
                No hidden charges · Upfront quote before dispatch
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
