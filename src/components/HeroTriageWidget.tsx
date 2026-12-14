"use client";

import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Crosshair,
  Loader2,
  Clock,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

const quickIssues = [
  {
    slug: "car-towing-service",
    label: "Car Towing",
    unit: "Flatbed / Wheel-Lift Truck",
    eta: "15–25 min",
  },
  {
    slug: "battery-jump-start",
    label: "Battery Jump",
    unit: "Battery Booster Van",
    eta: "15 min",
  },
  {
    slug: "flat-tyre-puncture-repair",
    label: "Flat Tyre",
    unit: "Mobile Tyre Unit",
    eta: "15–20 min",
  },
  {
    slug: "emergency-fuel-delivery",
    label: "Fuel Delivery",
    unit: "Petrol / Diesel Rider",
    eta: "15–25 min",
  },
  {
    slug: "car-key-lockout-service",
    label: "Key Lockout",
    unit: "Car Unlock Specialist",
    eta: "15–25 min",
  },
  {
    slug: "on-spot-car-mechanic",
    label: "Car Mechanic",
    unit: "OBD-II Mobile Mechanic",
    eta: "15–25 min",
  },
] as const;

const vehicleClasses = [
  { id: "hatch-sedan", label: "Hatch / Sedan" },
  { id: "suv", label: "SUV / 4×4" },
  { id: "luxury-ev", label: "Luxury / EV" },
  { id: "bike", label: "Two-Wheeler" },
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
        setLocationText(`GPS: ${lat}, ${lng}`);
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
      "Hi HighwayHelp, I need urgent roadside assistance:",
      `• Service: ${activeService.shortTitle}`,
      `• Vehicle: ${activeVehicle.label}`,
      locationText ? `• Location: ${locationText}` : "• Location: Sharing live pin",
      gpsUrl ? `• Map Pin: ${gpsUrl}` : null,
    ]
      .filter(Boolean)
      .join("\n")
  );

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-lg">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Quick Roadside Dispatch
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Select issue &amp; vehicle for fastest arrival
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          24×7 Open
        </span>
      </div>

      {/* 1. Emergency Type */}
      <div className="mt-4">
        <p className="text-xs font-semibold text-slate-700 mb-2">
          1. Select Service Needed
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
                className={`flex flex-col items-start gap-1.5 rounded-xl border p-2.5 text-left transition cursor-pointer ${
                  active
                    ? "border-orange-600 bg-orange-50/70 text-slate-900"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                    active
                      ? "bg-orange-600 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  <ServiceIcon
                    name={svc?.iconName || "Truck"}
                    className="h-4 w-4"
                  />
                </span>
                <span className="text-xs font-semibold leading-tight">
                  {issue.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Vehicle Class */}
      <div className="mt-4">
        <p className="text-xs font-semibold text-slate-700 mb-2">
          2. Vehicle Type
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {vehicleClasses.map((vc) => {
            const active = vc.id === selectedVehicle;
            return (
              <button
                key={vc.id}
                type="button"
                onClick={() => setSelectedVehicle(vc.id)}
                className={`rounded-lg border px-2 py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {vc.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Optional Location */}
      <div className="mt-4">
        <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1 pl-3 focus-within:border-orange-500 focus-within:bg-white transition">
          <input
            type="text"
            value={locationText}
            onChange={(e) => setLocationText(e.target.value)}
            placeholder="Highway, city or toll plaza (optional)"
            aria-label="Your breakdown location"
            className="w-full bg-transparent text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAutoGps}
            disabled={locating}
            className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 hover:border-slate-400 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer transition"
          >
            {locating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-orange-600" />
            ) : (
              <Crosshair className="h-3.5 w-3.5 text-orange-600" />
            )}
            <span>{locating ? "..." : "GPS"}</span>
          </button>
        </div>
      </div>

      {/* Dispatch Summary Line */}
      <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
          <Truck className="h-4 w-4 text-orange-600 shrink-0" />
          <span>
            {activeVehicle.id === "luxury-ev"
              ? "Zero-Damage Hydraulic Flatbed"
              : activeIssue.unit}
          </span>
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 shrink-0">
          <Clock className="h-3.5 w-3.5" />
          {activeIssue.eta}
        </span>
      </div>

      {/* Actions */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <a
          href={siteConfig.phoneHref}
          className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-3 text-xs sm:text-sm font-semibold text-white transition"
        >
          <Phone className="h-4 w-4 fill-current" />
          <span>Call {siteConfig.phoneDisplay}</span>
        </a>
        <a
          href={whatsappDispatchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-xs sm:text-sm font-semibold text-white transition"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp Pin</span>
        </a>
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
        <span>Upfront quote before dispatch · No hidden highway fees</span>
      </p>
    </div>
  );
}
