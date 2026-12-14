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
      setLocError("GPS unavailable — please type highway or nearest landmark.");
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
          "Location access blocked — enter your city, highway, or nearest toll."
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const buildWhatsAppSummary = () => {
    const lines = [
      "🚨 *HIGHWAYHELP LIVE DISPATCH REQUEST*",
      `• *Name:* ${name || "Driver"}`,
      `• *Phone:* ${phone || "Not provided"}`,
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
        ticketId:
          data.ticketId || `HH-${Math.floor(100000 + Math.random() * 900000)}`,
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
      <div className="rounded-[28px] border border-emerald-200 bg-emerald-50/70 p-7 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#10b981] text-white shadow-lg">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div>
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-emerald-700 border border-emerald-200">
            DISPATCH ID #{ticket.ticketId}
          </span>
          <h3 className="mt-2.5 text-xl font-bold text-[#0b0f17]">
            Rescue Ticket Created!
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Send your locked GPS summary directly to our live control room on
            WhatsApp or tap Call for instant 15-minute assignment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <a
            href={ticket.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#10b981] hover:bg-[#059669] px-4 py-3.5 text-sm font-bold text-white transition"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            <span>Send GPS on WhatsApp</span>
          </a>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#ff5a00] hover:bg-[#e65000] px-4 py-3.5 text-sm font-bold text-white transition"
          >
            <Phone className="h-4 w-4 fill-current" />
            <span>Call {siteConfig.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setTicket(null)}
          className="text-xs font-semibold text-slate-500 underline hover:text-[#0b0f17] cursor-pointer"
        >
          Log another vehicle request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] bg-white border border-slate-200/90 shadow-[0_24px_60px_-20px_rgba(11,15,23,0.12)] overflow-hidden"
    >
      <div className={compact ? "p-5 sm:p-6 space-y-3.5" : "p-6 sm:p-8 space-y-4"}>
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#ff5a00]">
              Live Pan-India Dispatch
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-[#0b0f17]">
              Request Instant Roadside Rescue
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-1 text-[11px] font-bold text-emerald-700 shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            15 Min ETA
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="hh-name"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Your Name *
            </label>
            <input
              id="hh-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Rahul Sharma"
              className="w-full rounded-2xl border border-slate-200 bg-[#f4f6fa] px-4 py-2.5 text-sm text-[#0b0f17] focus:border-[#ff5a00] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ff5a00]/20"
            />
          </div>

          <div>
            <label
              htmlFor="hh-phone"
              className="block text-xs font-bold text-slate-700 mb-1.5"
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
              className="w-full rounded-2xl border border-slate-200 bg-[#f4f6fa] px-4 py-2.5 text-sm text-[#0b0f17] focus:border-[#ff5a00] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ff5a00]/20"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="hh-location"
              className="block text-xs font-bold text-slate-700"
            >
              Highway / City / Toll Landmark *
            </label>
            <button
              type="button"
              onClick={detectLocation}
              disabled={locating}
              className="inline-flex items-center gap-1 rounded-full bg-[#0b0f17] hover:bg-[#ff5a00] px-3 py-1 text-[11px] font-bold text-white transition cursor-pointer disabled:opacity-60"
            >
              {locating ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <Crosshair className="h-3 w-3 text-[#ffb800]" />
              )}
              <span>{locating ? "Detecting..." : "Auto-GPS Pin"}</span>
            </button>
          </div>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#ff5a00]" />
            <input
              id="hh-location"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., NH-48 Manesar Toll, or Cyber City Gurgaon"
              className="w-full rounded-2xl border border-slate-200 bg-[#f4f6fa] pl-10 pr-4 py-2.5 text-sm text-[#0b0f17] focus:border-[#ff5a00] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ff5a00]/20"
            />
          </div>
          {locError && (
            <p className="mt-1 text-[11px] font-medium text-[#ff5a00]">
              {locError}
            </p>
          )}
          {gpsLink && (
            <p className="mt-1 text-[11px] font-semibold text-emerald-700">
              ✓ Live GPS Coordinates locked &amp; ready for dispatch.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="hh-vehicle"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Vehicle Category *
            </label>
            <select
              id="hh-vehicle"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-[#f4f6fa] px-3.5 py-2.5 text-sm text-[#0b0f17] focus:border-[#ff5a00] focus:bg-white focus:outline-none"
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
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Emergency Service *
            </label>
            <select
              id="hh-service"
              value={serviceRequired}
              onChange={(e) => setServiceRequired(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-[#f4f6fa] px-3.5 py-2.5 text-sm text-[#0b0f17] focus:border-[#ff5a00] focus:bg-white focus:outline-none"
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
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Extra Info (Optional)
            </label>
            <input
              id="hh-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Car model, automatic/manual, basement parking, etc."
              className="w-full rounded-2xl border border-slate-200 bg-[#f4f6fa] px-4 py-2.5 text-sm text-[#0b0f17] focus:border-[#ff5a00] focus:bg-white focus:outline-none"
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#0b0f17] hover:bg-[#ff5a00] px-4 py-3.5 text-sm font-bold text-white shadow-md transition disabled:opacity-70 cursor-pointer"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Phone className="h-4 w-4 fill-current" />
            )}
            <span>{submitting ? "Dispatching..." : "Request Callback"}</span>
          </button>

          <a
            href={buildWhatsAppSummary()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#10b981] hover:bg-[#059669] px-4 py-3.5 text-sm font-bold text-white transition"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            <span>Direct WhatsApp</span>
          </a>
        </div>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span>Upfront quote before dispatch · UPI, Card, Cash &amp; GST Bill</span>
        </p>
      </div>
    </form>
  );
}
