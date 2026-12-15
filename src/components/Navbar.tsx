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
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { highwayLocations, cityLocations } from "@/data/locations";
import { ServiceIcon } from "@/components/ServiceIcon";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 h-20 sm:h-24 sm:px-6">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none"
          aria-label="HighwayHelp Home"
        >
          <div className="relative h-14 w-44 sm:h-20 sm:w-60 overflow-hidden">
            <Image
              src="/images/logo.jpg"
              alt="HighwayHelp 24x7 Pan-India Roadside Assistance Logo"
              fill
              priority
              sizes="(max-width: 640px) 176px, 240px"
              className="object-contain object-left scale-110 origin-left"
            />
          </div>
        </Link>

        {/* Clean Single-Row Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-600"
          aria-label="Main Navigation"
        >
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 hover:text-slate-950 hover:bg-slate-50 transition"
            >
              <span>Services</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </Link>
            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2 w-[520px] z-50">
                <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl grid grid-cols-2 gap-1">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex items-center gap-2.5 rounded-lg p-2 hover:bg-slate-50 transition"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 group-hover:bg-orange-50 group-hover:text-orange-600 transition">
                        <ServiceIcon
                          name={service.iconName}
                          className="h-4 w-4"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 group-hover:text-orange-600 truncate">
                          {service.shortTitle}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          ETA {service.eta}
                        </p>
                      </div>
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="col-span-2 mt-1 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100 transition"
                  >
                    <span>View all 9 roadside services</span>
                    <ArrowRight className="h-3.5 w-3.5 text-orange-600" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Highways & Cities Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setLocationsOpen(true)}
            onMouseLeave={() => setLocationsOpen(false)}
          >
            <Link
              href="/locations"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 hover:text-slate-950 hover:bg-slate-50 transition"
            >
              <span>Highways &amp; Cities</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </Link>
            {locationsOpen && (
              <div className="absolute left-0 top-full pt-2 w-[500px] z-50">
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl grid grid-cols-2 gap-4">
                  <div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Expressways &amp; NH
                    </p>
                    <div className="space-y-0.5">
                      {highwayLocations.slice(0, 6).map((loc) => (
                        <Link
                          key={loc.slug}
                          href={`/locations/${loc.slug}`}
                          className="block rounded-md px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600"
                        >
                          {loc.shortName}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Major Cities
                    </p>
                    <div className="space-y-0.5">
                      {cityLocations.slice(0, 6).map((loc) => (
                        <Link
                          key={loc.slug}
                          href={`/locations/${loc.slug}`}
                          className="block rounded-md px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600"
                        >
                          {loc.shortName}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <Link
                    href="/locations"
                    className="col-span-2 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100"
                  >
                    <span>See all 20+ Pan-India coverage areas</span>
                    <ArrowRight className="h-3.5 w-3.5 text-orange-600" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/membership"
            className="rounded-lg px-3 py-2 hover:text-slate-950 hover:bg-slate-50 transition"
          >
            RSA Plans
          </Link>
          <Link
            href="/blog"
            className="rounded-lg px-3 py-2 hover:text-slate-950 hover:bg-slate-50 transition"
          >
            Blog
          </Link>

          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 hover:text-slate-950 hover:bg-slate-50 transition"
            >
              <span>Company</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </Link>
            {companyOpen && (
              <div className="absolute left-0 top-full pt-2 w-56 z-50">
                <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl space-y-0.5">
                  <Link
                    href="/about"
                    className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/reviews"
                    className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600"
                  >
                    Customer Reviews (4.9★)
                  </Link>
                  <Link
                    href="/faq"
                    className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600"
                  >
                    FAQs &amp; Help Center
                  </Link>
                  <Link
                    href="/fleet-corporate"
                    className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600"
                  >
                    Corporate &amp; Fleet RSA
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="rounded-lg px-3 py-2 hover:text-slate-950 hover:bg-slate-50 transition"
          >
            Contact
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={siteConfig.getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:border-emerald-600 hover:text-emerald-700 px-3.5 py-2 text-xs font-semibold text-slate-700 transition"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
            <span>WhatsApp</span>
          </a>

          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg bg-orange-600 hover:bg-orange-700 px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-semibold text-white transition"
          >
            <Phone className="h-3.5 w-3.5 fill-current" />
            <span className="hidden sm:inline">{siteConfig.phoneDisplay}</span>
            <span className="sm:hidden">Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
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

      {/* Clean Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-orange-600 py-2.5 text-xs font-semibold text-white"
            >
              <Phone className="h-3.5 w-3.5 fill-current" />
              Call Helpline
            </a>
            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
          <div className="space-y-1 pt-2 border-t border-slate-100 text-sm font-medium text-slate-800">
            {[
              { href: "/", label: "Home" },
              { href: "/services", label: "All 9 Services" },
              { href: "/locations", label: "Highways & Cities" },
              { href: "/membership", label: "Annual RSA Plans" },
              { href: "/blog", label: "Highway Safety Blog" },
              { href: "/about", label: "About Us" },
              { href: "/reviews", label: "Customer Reviews" },
              { href: "/faq", label: "FAQs & Help Center" },
              { href: "/fleet-corporate", label: "Corporate & Fleet RSA" },
              { href: "/contact", label: "Contact & Dispatch" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
