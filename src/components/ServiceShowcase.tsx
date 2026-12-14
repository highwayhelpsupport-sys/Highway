"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, ArrowUpRight, Clock } from "lucide-react";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";
import { ServiceIcon } from "@/components/ServiceIcon";

const categories = [
  { id: "all", label: "All 9 Services" },
  {
    id: "towing",
    label: "Towing & Recovery",
    slugs: ["car-towing-service", "car-breakdown-accident-recovery"],
  },
  {
    id: "battery",
    label: "Battery & Mechanics",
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
      {/* Modern Segmented Pill Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {categories.map((cat) => {
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                active
                  ? "bg-[#0b0f17] text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:text-[#0b0f17]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Architectural Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((service, idx) => {
          const isFeatured = activeCat === "all" && idx === 0;
          return (
            <article
              key={service.slug}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#ff5a00]/50 hover:shadow-[0_24px_50px_-15px_rgba(11,15,23,0.14)] ${
                isFeatured ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={
                  isFeatured
                    ? "grid grid-cols-1 md:grid-cols-12 h-full"
                    : "flex flex-col h-full"
                }
              >
                {/* Visual Thumbnail */}
                <div
                  className={`relative overflow-hidden bg-[#0b0f17] ${
                    isFeatured
                      ? "md:col-span-5 min-h-56 md:min-h-full"
                      : "h-44 w-full"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes={
                      isFeatured
                        ? "(max-width: 768px) 100vw, 40vw"
                        : "(max-width: 768px) 100vw, 33vw"
                    }
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/70 via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="glass-dark rounded-full px-3 py-1 text-[11px] font-bold text-white inline-flex items-center gap-1.5 border border-white/15">
                      <Clock className="h-3 w-3 text-[#ffb800]" />
                      {service.eta}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white text-[#0b0f17] shadow-md">
                      <ServiceIcon name={service.iconName} className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-bold text-white/90">
                      #{service.number}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div
                  className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
                    isFeatured ? "md:col-span-7" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg sm:text-xl font-bold text-[#0b0f17] group-hover:text-[#ff5a00] transition leading-snug">
                        <Link href={`/services/${service.slug}`}>
                          {service.shortTitle}
                        </Link>
                      </h3>
                      <Link
                        href={`/services/${service.slug}`}
                        aria-label={`View ${service.shortTitle} details`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 group-hover:border-[#ff5a00] group-hover:bg-[#ff5a00] group-hover:text-white transition"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {isFeatured ? service.description : service.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full bg-[#f4f6fa] px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-xs font-bold text-[#0b0f17] hover:text-[#ff5a00] transition"
                    >
                      Specs &amp; FAQs →
                    </Link>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={siteConfig.phoneHref}
                        className="inline-flex items-center gap-1 rounded-full bg-[#0b0f17] hover:bg-[#ff5a00] px-3.5 py-2 text-[11px] font-bold text-white transition"
                      >
                        <Phone className="h-3 w-3 fill-current" />
                        <span>Call</span>
                      </a>
                      <a
                        href={siteConfig.getWhatsAppUrl(service.whatsappPrefill)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#10b981]/10 hover:bg-[#10b981] text-[#059669] hover:text-white px-3.5 py-2 text-[11px] font-bold transition"
                      >
                        <MessageCircle className="h-3 w-3" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
