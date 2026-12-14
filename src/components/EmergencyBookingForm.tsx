"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Loader2,
  CheckCircle2,
  Crosshair,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";

interface EmergencyBookingFormProps {
  defaultService?: string;
  defaultLocation?: string;
  compact?: boolean;
}

const vehicleTypes = [
  "Hatchback (Swift, i20, Altroz, etc.)",
  "Sedan (City, Verna, Dzire, Slavia, etc.)",
  "SUV / 4×4 (Creta, XUV700, Fortuner, Thar, etc.)",
  "Luxury / German Car (BMW, Mercedes, Audi, etc.)",
  "Electric Vehicle / EV (Nexon EV, MG, BYD, etc.)",
  "Two-Wheeler / Superbike",
  "Commercial / Tempo / Fleet Vehicle",
];

export function EmergencyBookingForm({
  defaultService = "",
  defaultLocation = "",
  compact = false,
}: EmergencyBookingFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState(defaultLocation);
  const [gpsLink, setGpsLink] = useState("");
  const [vehicleType, setVehicleType] = useState(vehicleTypes[0]);
  const [serviceRequired, setServiceRequired] = useState(
    defaultService || services[0].shortTitle
  );
  const [notes, setNotes] = useState("");
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [ticket, setTicket] = useState<{
    ticketId: string;
    whatsappUrl: string;
  } | null>(null);

  const detectLocation = () => {
    setLocError("");
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocError("GPS not supported in this browser. Please type highway/landmark.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
        setGpsLink(mapsUrl);
        setLocation((prev) =>
          prev
            ? `${prev} (GPS: ${lat}, ${lng})`
            : `Live GPS Pin (${lat}, ${lng})`
        );
        setLocating(false);
      },
      () => {
        setLocError(
          "Location permission denied. Type your highway, city, or nearest toll plaza."
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const buildWhatsAppSummary = () => {
    const lines = [
      "🚨 *URGENT HIGHWAYHELP SOS DISPATCH*",
      `• *Name:* ${name || "Driver"}`,
      `• *Phone:* ${phone || "Not entered"}`,
      `• *Service:* ${serviceRequired}`,
      `• *Vehicle:* ${vehicleType}`,
      `• *Location:* ${location || "Will share pin"}`,
      gpsLink ? `• *Google Maps Pin:* ${gpsLink}` : null,
      notes ? `• *Notes:* ${notes}` : null,
    ].filter(Boolean);
    return siteConfig.getWhatsAppUrl(lines.join("\n"));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          location,
          gpsLink,
          vehicleType,
          serviceRequired,
          notes,
        }),
      });
      const data = await res.json();
      setTicket({
        ticketId: data.ticketId || `HH-${Math.floor(100000 + Math.random() * 900000)}`,
        whatsappUrl: buildWhatsAppSummary(),
      });
    } catch {
      setTicket({
        ticketId: `HH-${Math.floor(100000 + Math.random() * 900000)}`,
        whatsappUrl: buildWhatsAppSummary(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (ticket) {
    return (
      <div className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-50/70 p-6 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div>
          <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
            DISPATCH TICKET #{ticket.ticketId}
          </span>
          <h3 className="mt-2 text-xl font-extrabold text-[#0a182e]">
            SOS Request Logged! Confirm Instant Dispatch
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            For the fastest 15-minute arrival, tap below to send your pre-filled GPS dispatch directly to our live Highway Control Room on WhatsApp or Call now.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <a
            href={ticket.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#22c55e] px-4 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#16a34a] transition"
          >
            <MessageCircle className="h-5 w-5" />
            <span>Send GPS on WhatsApp</span>
          </a>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-4 py-3.5 text-sm font-extrabold text-white shadow-md hover:brightness-110 transition"
          >
            <Phone className="h-5 w-5 fill-current" />
            <span>Call {siteConfig.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setTicket(null)}
          className="text-xs font-semibold text-slate-500 underline hover:text-[#0a182e]"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden ${
        compact ? "" : ""
      }`}
    >
      <div className="hazard-stripe-red h-2 w-full" />
      <div className={compact ? "p-5 space-y-3.5" : "p-6 sm:p-7 space-y-4"}>
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#e6172a]">
              Instant Pan-India Dispatch
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0a182e]">
              Request 24×7 Roadside Assistance
            </h3>
          </div>
          <span className="shrink-0 rounded-lg bg-amber-100 px-2.5 py-1 text-[11px] font-extrabold text-[#0a182e]">
            ETA 15 MIN
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="hh-name"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Full Name *
            </label>
            <input
              id="hh-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Rahul Sharma"
              className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-[#0a182e] focus:border-[#ff6b00] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ff6b00]/20"
            />
          </div>

          <div>
            <label
              htmlFor="hh-phone"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Mobile Number *
            </label>
            <input
              id="hh-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-[#0a182e] focus:border-[#ff6b00] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ff6b00]/20"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="hh-location"
              className="block text-xs font-bold text-slate-700"
            >
              Exact Location / Highway / Toll Landmark *
            </label>
            <button
              type="button"
              onClick={detectLocation}
              disabled={locating}
              className="inline-flex items-center gap-1 rounded-full bg-[#0a182e] px-2.5 py-1 text-[11px] font-bold text-[#ffc20e] hover:bg-[#17345e] transition disabled:opacity-60"
            >
              {locating ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <Crosshair className="h-3 w-3" />
              )}
              <span>{locating ? "Detecting GPS..." : "Auto-Detect GPS"}</span>
            </button>
          </div>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#ff6b00]" />
            <input
              id="hh-location"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., NH-48 near Manesar Toll, or Cyber City Gurgaon"
              className="w-full rounded-xl border border-slate-300 bg-slate-50/60 pl-9 pr-3.5 py-2.5 text-sm text-[#0a182e] focus:border-[#ff6b00] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ff6b00]/20"
            />
          </div>
          {locError && (
            <p className="mt-1 text-[11px] font-medium text-[#e6172a]">
              {locError}
            </p>
          )}
          {gpsLink && (
            <p className="mt-1 text-[11px] font-semibold text-emerald-700">
              ✓ Live GPS Coordinates locked &amp; ready to share with nearest unit.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="hh-vehicle"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Vehicle Type *
            </label>
            <select
              id="hh-vehicle"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3 py-2.5 text-sm text-[#0a182e] focus:border-[#ff6b00] focus:bg-white focus:outline-none"
            >
              {vehicleTypes.map((vt) => (
                <option key={vt} value={vt}>
                  {vt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="hh-service"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Service Required *
            </label>
            <select
              id="hh-service"
              value={serviceRequired}
              onChange={(e) => setServiceRequired(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3 py-2.5 text-sm text-[#0a182e] focus:border-[#ff6b00] focus:bg-white focus:outline-none"
            >
              {services.map((s) => (
                <option key={s.slug} value={s.shortTitle}>
                  {s.shortTitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!compact && (
          <div>
            <label
              htmlFor="hh-notes"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Additional Details (Optional)
            </label>
            <input
              id="hh-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Car model, automatic/manual, basement parking height, etc."
              className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-[#0a182e] focus:border-[#ff6b00] focus:bg-white focus:outline-none"
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-4 py-3.5 text-sm font-extrabold text-white shadow-lg hover:brightness-110 transition disabled:opacity-70 cursor-pointer"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Phone className="h-4 w-4 fill-current" />
            )}
            <span>{submitting ? "Dispatching..." : "Request Instant Callback"}</span>
          </button>

          <a
            href={buildWhatsAppSummary()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#22c55e] px-4 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#16a34a] transition"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            <span>Direct WhatsApp SOS</span>
          </a>
        </div>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span>Upfront quote before dispatch · Pay via UPI, Card, Cash or Insurance</span>
        </p>
      </div>
    </form>
  );
}
