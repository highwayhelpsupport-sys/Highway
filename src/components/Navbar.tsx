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
  MapPin,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { highwayLocations, cityLocations } from "@/data/locations";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Top Emergency Utility Bar (CarRoads inspired + Pan-India Highway status) */}
      <div className="bg-[#061121] text-white text-xs border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#ffc20e] hover:text-white transition"
            >
              <Phone className="h-3.5 w-3.5 fill-current" />
              <span>24×7 Helpline: {siteConfig.phoneDisplay}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#ff6b00]" />
              Pan-India National Highways &amp; 500+ Cities
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Dispatch Active · 15-Min Avg ETA
            </span>
            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp SOS</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none"
            aria-label="HighwayHelp Home"
          >
            <div className="relative h-12 w-36 sm:h-14 sm:w-44 overflow-hidden rounded-lg bg-white">
              <Image
                src="/images/logo.jpg"
                alt="HighwayHelp 24x7 Pan-India Roadside Assistance Logo"
                fill
                priority
                sizes="(max-width: 640px) 144px, 176px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Links */}
          <nav
            className="hidden lg:flex items-center gap-1 text-sm font-semibold text-[#0a182e]"
            aria-label="Main Navigation"
          >
            <Link
              href="/"
              className="rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-[#e6172a] transition"
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-[#e6172a] transition"
              >
                Services
                <ChevronDown className="h-4 w-4 opacity-70" />
              </Link>
              {servicesOpen && (
                <div className="absolute left-0 top-full pt-1 w-[520px] z-50">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl grid grid-cols-2 gap-1.5">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group rounded-xl p-2.5 hover:bg-[#f5f0e6] transition"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black text-[#e6172a] bg-red-50 px-1.5 py-0.5 rounded">
                            {service.number}
                          </span>
                          <span className="text-xs font-bold text-[#0a182e] group-hover:text-[#e6172a]">
                            {service.shortTitle}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-500 line-clamp-1">
                          {service.eta} · {service.highlights[0]}
                        </p>
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      className="col-span-2 mt-1 flex items-center justify-between rounded-xl bg-[#0a182e] px-3.5 py-2.5 text-xs font-bold text-white hover:bg-[#17345e] transition"
                    >
                      <span>View All 9 Pan-India Emergency Services</span>
                      <span className="text-[#ffc20e]">→</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Locations & Highways Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setLocationsOpen(true)}
              onMouseLeave={() => setLocationsOpen(false)}
            >
              <Link
                href="/locations"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-[#e6172a] transition"
              >
                Highways &amp; Cities
                <ChevronDown className="h-4 w-4 opacity-70" />
              </Link>
              {locationsOpen && (
                <div className="absolute left-0 top-full pt-1 w-[560px] z-50">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl grid grid-cols-2 gap-4">
                    <div>
                      <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#ff6b00]">
                        National Highways &amp; Expressways
                      </p>
                      <div className="space-y-1">
                        {highwayLocations.slice(0, 6).map((loc) => (
                          <Link
                            key={loc.slug}
                            href={`/locations/${loc.slug}`}
                            className="block rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#f5f0e6] hover:text-[#e6172a]"
                          >
                            {loc.shortName}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#0a182e]">
                        Major Metro Cities
                      </p>
                      <div className="space-y-1">
                        {cityLocations.slice(0, 6).map((loc) => (
                          <Link
                            key={loc.slug}
                            href={`/locations/${loc.slug}`}
                            className="block rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#f5f0e6] hover:text-[#e6172a]"
                          >
                            {loc.shortName}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <Link
                      href="/locations"
                      className="col-span-2 flex items-center justify-between rounded-xl bg-[#f5f0e6] px-3.5 py-2 text-xs font-bold text-[#0a182e] hover:bg-[#ffc20e]/30 transition"
                    >
                      <span>Explore All 20+ Expressways &amp; Pan-India Cities</span>
                      <span className="text-[#e6172a]">View All →</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/membership"
              className="rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-[#e6172a] transition"
            >
              RSA Plans
            </Link>
            <Link
              href="/about"
              className="rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-[#e6172a] transition"
            >
              About Us
            </Link>
            <Link
              href="/#reviews"
              className="rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-[#e6172a] transition"
            >
              Reviews
            </Link>
            <Link
              href="/contact"
              className="rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-[#e6172a] transition"
            >
              Contact
            </Link>
          </nav>

          {/* Right Call CTA */}
          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.phoneHref}
              className="pulse-emergency inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-lg hover:brightness-110 transition"
            >
              <Phone className="h-4 w-4 fill-current shrink-0" />
              <span className="hidden sm:inline">{siteConfig.phoneDisplay}</span>
              <span className="sm:hidden">Call Now</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#0a182e] hover:bg-slate-100"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a182e] text-white border-t border-white/10 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#e6172a] py-3 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href={siteConfig.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#22c55e] py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/10 text-sm font-semibold">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 hover:bg-white/10"
              >
                Home
              </Link>
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 hover:bg-white/10"
              >
                All 9 Emergency Services
              </Link>
              <Link
                href="/locations"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 hover:bg-white/10"
              >
                Pan-India Highways &amp; Cities
              </Link>
              <Link
                href="/membership"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 hover:bg-white/10 text-[#ffc20e]"
              >
                Annual RSA Membership Plans (₹999/yr+)
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 hover:bg-white/10"
              >
                About HighwayHelp
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 hover:bg-white/10"
              >
                Emergency Booking &amp; Contact
              </Link>
            </div>

            <div className="rounded-xl bg-white/5 p-3 text-xs text-slate-300 space-y-1">
              <p className="flex items-center gap-1.5 text-white font-semibold">
                <Clock className="h-3.5 w-3.5 text-[#ffc20e]" /> 24×7×365 Highway Control Room
              </p>
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> 100% Insured Flatbed Towing &amp; Verified Mechanics
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
