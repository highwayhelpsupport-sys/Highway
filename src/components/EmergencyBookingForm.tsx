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
  "Luxury Car (BMW, Mercedes, Audi, etc.)",
  "Electric Vehicle / EV (Nexon EV, MG, BYD, etc.)",
  "Two-Wheeler / Superbike",
  "Commercial / Fleet Vehicle",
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
      setLocError("GPS unavailable — please enter your highway or landmark.");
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
        setLocError("Location permission denied. Type your city or highway.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const buildWhatsAppSummary = () => {
    const lines = [
      "Hi HighwayHelp, I need roadside assistance:",
      `• Name: ${name || "Driver"}`,
      `• Phone: ${phone || "Not entered"}`,
      `• Service: ${serviceRequired}`,
      `• Vehicle: ${vehicleType}`,
      `• Location: ${location || "Will share pin"}`,
      gpsLink ? `• Map Pin: ${gpsLink}` : null,
      notes ? `• Notes: ${notes}` : null,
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
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xs font-semibold text-emerald-700">
            Request #{ticket.ticketId} Received
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900">
            Send Your Location for Fastest Dispatch
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Share your details on WhatsApp or call directly so our closest
            technician starts immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <a
            href={ticket.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send on WhatsApp</span>
          </a>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-3 text-sm font-semibold text-white transition"
          >
            <Phone className="h-4 w-4 fill-current" />
            <span>Call {siteConfig.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setTicket(null)}
          className="text-xs font-medium text-slate-500 underline hover:text-slate-900 cursor-pointer"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-slate-200 shadow-sm"
    >
      <div className={compact ? "p-5 space-y-3.5" : "p-6 sm:p-7 space-y-4"}>
        <div className="pb-3 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">
            Request Roadside Assistance
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Share your location and we&apos;ll call you back within 2 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="hh-name"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Full Name *
            </label>
            <input
              id="hh-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Rahul Sharma"
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="hh-phone"
              className="block text-xs font-semibold text-slate-700 mb-1"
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
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="hh-location"
              className="block text-xs font-semibold text-slate-700"
            >
              Breakdown Location / Highway *
            </label>
            <button
              type="button"
              onClick={detectLocation}
              disabled={locating}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 hover:border-slate-400 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition cursor-pointer"
            >
              {locating ? (
                <Loader2 className="h-3 w-3 animate-spin text-orange-600" />
              ) : (
                <Crosshair className="h-3 w-3 text-orange-600" />
              )}
              <span>{locating ? "Detecting..." : "Detect GPS"}</span>
            </button>
          </div>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input
              id="hh-location"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., NH-48 Manesar Toll, or Sector 29 Gurgaon"
              className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none"
            />
          </div>
          {locError && (
            <p className="mt-1 text-[11px] text-orange-700">{locError}</p>
          )}
          {gpsLink && (
            <p className="mt-1 text-[11px] font-medium text-emerald-700">
              GPS coordinates added.
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="hh-vehicle"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Vehicle Type *
            </label>
            <select
              id="hh-vehicle"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none"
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
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Service Needed *
            </label>
            <select
              id="hh-service"
              value={serviceRequired}
              onChange={(e) => setServiceRequired(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none"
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
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Notes (Optional)
            </label>
            <input
              id="hh-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Car model, automatic/manual, basement parking..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none"
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-3 text-sm font-semibold text-white transition disabled:opacity-70 cursor-pointer"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Phone className="h-4 w-4 fill-current" />
            )}
            <span>{submitting ? "Sending..." : "Request Callback"}</span>
          </button>

          <a
            href={buildWhatsAppSummary()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 hover:border-emerald-600 hover:text-emerald-700 px-4 py-3 text-sm font-semibold text-slate-700 transition"
          >
            <MessageCircle className="h-4 w-4 text-emerald-600" />
            <span>Send via WhatsApp</span>
          </a>
        </div>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span>Transparent upfront quote · UPI, Card, Cash &amp; GST Invoice</span>
        </p>
      </div>
    </form>
  );
}
