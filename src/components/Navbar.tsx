"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { highwayLocations, cityLocations } from "@/data/locations";
import { ServiceIcon } from "@/components/ServiceIcon";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="glass-light flex items-center justify-between gap-3 rounded-full border border-slate-200/90 px-3 py-2 sm:px-5 shadow-[0_12px_36px_-14px_rgba(11,15,23,0.14)]">
          {/* Left: Brand Logo + Live Status Pill */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center shrink-0 focus:outline-none"
              aria-label="HighwayHelp Home"
            >
              <div className="relative h-10 w-32 sm:h-11 sm:w-36 overflow-hidden rounded-full bg-white px-1">
                <Image
                  src="/images/logo.jpg"
                  alt="HighwayHelp 24x7 Pan-India Roadside Assistance Logo"
                  fill
                  priority
                  sizes="144px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <span className="hidden xl:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              24×7 Live · 15m ETA
            </span>
          </div>

          {/* Center: Clean Pill Nav Links */}
          <nav
            className="hidden lg:flex items-center gap-0.5 text-[13px] font-semibold text-slate-700"
            aria-label="Main Navigation"
          >
            {/* Services Popover */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 hover:bg-slate-100 hover:text-[#0b0f17] transition"
              >
                <span>Services</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Link>
              {servicesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[560px] z-50">
                  <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl grid grid-cols-2 gap-1.5">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group flex items-start gap-2.5 rounded-2xl p-2.5 hover:bg-[#f4f6fa] transition"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#f4f6fa] text-[#0b0f17] group-hover:bg-[#ff5a00] group-hover:text-white transition">
                          <ServiceIcon
                            name={service.iconName}
                            className="h-4 w-4"
                          />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#0b0f17] group-hover:text-[#ff5a00] truncate">
                            {service.shortTitle}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {service.eta} · {service.highlights[0]}
                          </p>
                        </div>
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      className="col-span-2 mt-1 flex items-center justify-between rounded-2xl bg-[#0b0f17] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#ff5a00] transition"
                    >
                      <span>Explore All 9 Emergency Services</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Highways & Cities Popover */}
            <div
              className="relative"
              onMouseEnter={() => setLocationsOpen(true)}
              onMouseLeave={() => setLocationsOpen(false)}
            >
              <Link
                href="/locations"
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 hover:bg-slate-100 hover:text-[#0b0f17] transition"
              >
                <span>Highways &amp; Cities</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Link>
              {locationsOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[560px] z-50">
                  <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl grid grid-cols-2 gap-5">
                    <div>
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#ff5a00]">
                        Expressways &amp; National Highways
                      </p>
                      <div className="space-y-1">
                        {highwayLocations.slice(0, 6).map((loc) => (
                          <Link
                            key={loc.slug}
                            href={`/locations/${loc.slug}`}
                            className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#f4f6fa] hover:text-[#ff5a00]"
                          >
                            <span>{loc.shortName}</span>
                            <span className="text-[10px] text-slate-400">
                              {loc.eta}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                        Major Metro Hubs
                      </p>
                      <div className="space-y-1">
                        {cityLocations.slice(0, 6).map((loc) => (
                          <Link
                            key={loc.slug}
                            href={`/locations/${loc.slug}`}
                            className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#f4f6fa] hover:text-[#ff5a00]"
                          >
                            <span>{loc.shortName}</span>
                            <span className="text-[10px] text-slate-400">
                              {loc.eta}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <Link
                      href="/locations"
                      className="col-span-2 flex items-center justify-between rounded-2xl bg-[#f4f6fa] px-4 py-2.5 text-xs font-bold text-[#0b0f17] hover:bg-slate-200/70 transition"
                    >
                      <span>View All 20+ Pan-India Highways &amp; Cities</span>
                      <ArrowUpRight className="h-4 w-4 text-[#ff5a00]" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/membership"
              className="rounded-full px-3.5 py-2 hover:bg-slate-100 hover:text-[#0b0f17] transition"
            >
              RSA Plans
            </Link>
            <Link
              href="/about"
              className="rounded-full px-3.5 py-2 hover:bg-slate-100 hover:text-[#0b0f17] transition"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="rounded-full px-3.5 py-2 hover:bg-slate-100 hover:text-[#0b0f17] transition"
            >
              Dispatch Desk
            </Link>
          </nav>

          {/* Right: Action Pills */}
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp SOS"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 hover:bg-[#10b981] text-emerald-700 hover:text-white border border-emerald-200/80 px-3.5 py-2 text-xs font-bold transition"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>

            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#0b0f17] hover:bg-[#ff5a00] px-4 py-2.5 text-xs sm:text-[13px] font-bold text-white shadow-md transition"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ff5a00] text-white">
                <Phone className="h-3 w-3 fill-current" />
              </span>
              <span className="hidden sm:inline">{siteConfig.phoneDisplay}</span>
              <span className="sm:hidden">SOS Call</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0b0f17] hover:bg-slate-100"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Sleek Floating Mobile Menu Sheet */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 rounded-3xl bg-[#0b0f17] text-white border border-white/10 p-4 shadow-2xl space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-[#ff5a00] py-3 text-xs font-extrabold text-white"
              >
                <Phone className="h-4 w-4 fill-current" />
                Call Now
              </a>
              <a
                href={siteConfig.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-[#10b981] py-3 text-xs font-extrabold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Pin
              </a>
            </div>
            <div className="grid grid-cols-1 gap-1 pt-2 border-t border-white/10 text-sm font-semibold">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "All 9 Emergency Services" },
                { href: "/locations", label: "Pan-India Highways & Cities" },
                { href: "/membership", label: "Annual RSA Plans (₹999/yr+)" },
                { href: "/about", label: "About HighwayHelp" },
                { href: "/contact", label: "24×7 Dispatch & Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 hover:bg-white/10 transition"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
