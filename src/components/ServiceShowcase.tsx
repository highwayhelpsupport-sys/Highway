"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, MessageCircle, ArrowRight, Clock, Check } from "lucide-react";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";
import { ServiceIcon } from "@/components/ServiceIcon";

const categories = [
  { id: "all", label: "All Services (9)" },
  {
    id: "towing",
    label: "Towing & Recovery",
    slugs: ["car-towing-service", "car-breakdown-accident-recovery"],
  },
  {
    id: "battery",
    label: "Battery & Mechanic",
    slugs: [
      "battery-jump-start",
      "car-battery-replacement",
      "on-spot-car-mechanic",
      "nearby-auto-garage-support",
    ],
  },
  {
    id: "roadside",
    label: "Tyre, Fuel & Lockout",
    slugs: [
      "flat-tyre-puncture-repair",
      "emergency-fuel-delivery",
      "car-key-lockout-service",
    ],
  },
] as const;

export function ServiceShowcase() {
  const [activeCat, setActiveCat] = useState<string>("all");

  const filtered =
    activeCat === "all"
      ? services
      : services.filter((s) => {
          const cat = categories.find((c) => c.id === activeCat);
          return cat && "slugs" in cat
            ? (cat.slugs as readonly string[]).includes(s.slug)
            : true;
        });

  return (
    <div>
      {/* Minimal Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {categories.map((cat) => {
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer border ${
                active
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Clean Minimalist Icon-First Cards (No Background Images Inside Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((service) => (
          <article
            key={service.slug}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 hover:border-slate-300 hover:shadow-md transition"
          >
            <div>
              {/* Top Row: Clean Icon + ETA */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 border border-orange-100 group-hover:bg-orange-600 group-hover:text-white transition">
                  <ServiceIcon name={service.iconName} className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  {service.eta}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition">
                <Link href={`/services/${service.slug}`}>
                  {service.shortTitle}
                </Link>
              </h3>

              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {service.summary}
              </p>

              {/* Minimal Checklist */}
              <ul className="mt-4 space-y-1.5">
                {service.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-xs font-medium text-slate-700"
                  >
                    <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Clean Footer Bar */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:text-orange-600 transition"
              >
                <span>Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <div className="flex items-center gap-1.5">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 hover:bg-orange-600 px-3 py-1.5 text-xs font-semibold text-white transition"
                >
                  <Phone className="h-3 w-3 fill-current" />
                  <span>Call</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl(service.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 hover:border-emerald-600 hover:text-emerald-700 px-3 py-1.5 text-xs font-semibold text-slate-700 transition"
                >
                  <MessageCircle className="h-3 w-3 text-emerald-600" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
