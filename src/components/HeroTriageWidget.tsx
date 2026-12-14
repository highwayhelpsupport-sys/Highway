"use client";

import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Crosshair,
  Loader2,
  ShieldCheck,
  Clock,
  Truck,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

const quickIssues = [
  {
    slug: "car-towing-service",
    label: "Flatbed Tow",
    unit: "Hydraulic Tilt-Bed Tow Truck",
    eta: "15–22 min",
    note: "Zero-damage soft-strap flatbed loading",
  },
  {
    slug: "battery-jump-start",
    label: "Dead Battery",
    unit: "Rapid Battery Booster Van",
    eta: "12–18 min",
    note: "ECU surge-safe jump start + alternator test",
  },
  {
    slug: "flat-tyre-puncture-repair",
    label: "Flat Tyre",
    unit: "Mobile Tyre & Impact Unit",
    eta: "14–20 min",
    note: "Tubeless puncture plug or hydraulic stepney swap",
  },
  {
    slug: "emergency-fuel-delivery",
    label: "Out of Fuel",
    unit: "Express Fuel Rider / Van",
    eta: "15–25 min",
    note: "5–10L sealed Petrol/Diesel + air-lock bleed",
  },
  {
    slug: "car-key-lockout-service",
    label: "Key Locked",
    unit: "Lockout Specialist Unit",
    eta: "15–22 min",
    note: "100% scratch-free air-wedge cabin/boot unlock",
  },
  {
    slug: "on-spot-car-mechanic",
    label: "Engine / Repair",
    unit: "OBD-II Mobile Mechanic Van",
    eta: "15–25 min",
    note: "Overheating, starter, fuse, belt & fault scan",
  },
] as const;

const vehicleClasses = [
  { id: "hatch-sedan", label: "Hatch / Sedan", tag: "Standard RSA" },
  { id: "suv", label: "SUV / 4×4", tag: "Heavy-Duty Rig" },
  { id: "luxury-ev", label: "Luxury / EV", tag: "Zero-Drag Flatbed" },
  { id: "bike", label: "Bike / Superbike", tag: "Strap-Lock Carrier" },
] as const;

export function HeroTriageWidget() {
  const [selectedSlug, setSelectedSlug] = useState<string>(quickIssues[0].slug);
  const [selectedVehicle, setSelectedVehicle] = useState<string>(
    vehicleClasses[0].id
  );
  const [locationText, setLocationText] = useState("");
  const [gpsUrl, setGpsUrl] = useState("");
  const [locating, setLocating] = useState(false);

  const activeIssue =
    quickIssues.find((q) => q.slug === selectedSlug) || quickIssues[0];
  const activeService =
    services.find((s) => s.slug === selectedSlug) || services[0];
  const activeVehicle =
    vehicleClasses.find((v) => v.id === selectedVehicle) || vehicleClasses[0];

  const handleAutoGps = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(5);
        const lng = pos.coords.longitude.toFixed(5);
        setGpsUrl(`https://maps.google.com/?q=${lat},${lng}`);
        setLocationText(`GPS Locked (${lat}, ${lng})`);
        setLocating(false);
      },
      () => {
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 9000 }
    );
  };

  const whatsappDispatchUrl = siteConfig.getWhatsAppUrl(
    [
      "🚨 *HIGHWAYHELP INSTANT TRIAGE DISPATCH*",
      `• *Emergency:* ${activeIssue.label} (${activeService.shortTitle})`,
      `• *Vehicle Class:* ${activeVehicle.label} (${activeVehicle.tag})`,
      `• *Recommended Unit:* ${activeIssue.unit}`,
      locationText ? `• *Location:* ${locationText}` : "• *Location:* Sharing live pin",
      gpsUrl ? `• *Google Maps Pin:* ${gpsUrl}` : null,
    ]
      .filter(Boolean)
      .join("\n")
  );

  return (
    <div className="rounded-[28px] bg-[#0b0f17] text-white p-5 sm:p-6 shadow-[0_28px_80px_-20px_rgba(11,15,23,0.45)] border border-white/10 relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#ff5a00]/20 blur-3xl" />

      {/* Header Telemetry Bar */}
      <div className="relative flex items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <div>
            <p className="text-xs font-bold text-white tracking-tight">
              Instant Rescue Triage Console
            </p>
            <p className="text-[11px] text-slate-400">
              Select issue → See unit &amp; ETA → Dispatch in 1 tap
            </p>
          </div>
        </div>
        <span className="rounded-full bg-white/10 border border-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#ffb800]">
          24×7 Live
        </span>
      </div>

      {/* Step 1: Select Emergency */}
      <div className="relative mt-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
          1. What happened?
        </p>
        <div className="grid grid-cols-3 gap-2">
          {quickIssues.map((issue) => {
            const svc = services.find((s) => s.slug === issue.slug);
            const active = issue.slug === selectedSlug;
            return (
              <button
                key={issue.slug}
                type="button"
                onClick={() => setSelectedSlug(issue.slug)}
                className={`group flex flex-col items-start gap-1.5 rounded-2xl p-2.5 text-left transition cursor-pointer border ${
                  active
                    ? "bg-[#ff5a00] text-white border-[#ff5a00] shadow-lg shadow-[#ff5a00]/25"
                    : "bg-white/[0.04] text-slate-200 border-white/10 hover:bg-white/[0.09]"
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-xl ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-white/10 text-[#ffb800]"
                  }`}
                >
                  <ServiceIcon
                    name={svc?.iconName || "Truck"}
                    className="h-4 w-4"
                  />
                </span>
                <span className="text-[11px] sm:text-xs font-bold leading-tight">
                  {issue.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Vehicle Type Pills */}
      <div className="relative mt-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
          2. Vehicle Class
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {vehicleClasses.map((vc) => {
            const active = vc.id === selectedVehicle;
            return (
              <button
                key={vc.id}
                type="button"
                onClick={() => setSelectedVehicle(vc.id)}
                className={`rounded-xl px-2.5 py-2 text-[11px] font-bold transition cursor-pointer border ${
                  active
                    ? "bg-white text-[#0b0f17] border-white"
                    : "bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08]"
                }`}
              >
                {vc.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Optional 1-Click GPS Pin */}
      <div className="relative mt-4">
        <div className="flex items-center gap-2 rounded-2xl bg-white/[0.05] border border-white/10 p-1.5 pl-3.5">
          <input
            type="text"
            value={locationText}
            onChange={(e) => setLocationText(e.target.value)}
            placeholder="Highway / City / Toll (or tap GPS)"
            aria-label="Your breakdown location"
            className="w-full bg-transparent text-xs text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAutoGps}
            disabled={locating}
            className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-white/10 hover:bg-white/20 px-3 py-2 text-[11px] font-bold text-[#ffb800] transition cursor-pointer"
          >
            {locating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Crosshair className="h-3.5 w-3.5" />
            )}
            <span>{locating ? "Locating" : "GPS"}</span>
          </button>
        </div>
      </div>

      {/* Live Telemetry Recommendation Output */}
      <div className="relative mt-4 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/10 p-3.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold text-white">
            <Truck className="h-4 w-4 text-[#ff5a00]" />
            {activeVehicle.id === "luxury-ev"
              ? "Zero-Damage Hydraulic Flatbed"
              : activeIssue.unit}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
            <Clock className="h-3 w-3" />
            {activeIssue.eta}
          </span>
        </div>
        <p className="mt-1.5 text-[11px] text-slate-300 flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#ffb800] shrink-0" />
          <span>
            {activeIssue.note} ·{" "}
            <strong className="text-white">{activeVehicle.tag}</strong>
          </span>
        </p>
      </div>

      {/* Primary Action Buttons */}
      <div className="relative mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <a
          href={siteConfig.phoneHref}
          className="signal-pulse flex items-center justify-center gap-2 rounded-2xl bg-[#ff5a00] hover:bg-[#e65000] px-4 py-3.5 text-xs sm:text-sm font-extrabold text-white transition"
        >
          <Phone className="h-4 w-4 fill-current" />
          <span>Call {siteConfig.phoneDisplay}</span>
        </a>
        <a
          href={whatsappDispatchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-2xl bg-[#10b981] hover:bg-[#059669] px-4 py-3.5 text-xs sm:text-sm font-extrabold text-white transition"
        >
          <MessageCircle className="h-4 w-4 fill-current" />
          <span>WhatsApp Triage Pin</span>
        </a>
      </div>

      <div className="relative mt-3 flex items-center justify-between text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          Upfront Fixed Quote
        </span>
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#ffb800]" />
          No App Needed · GST Bill
        </span>
      </div>
    </div>
  );
}
