import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { highwayLocations, cityLocations } from "@/data/locations";
import { seoLandingPages } from "@/data/seo-landing";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 pb-20 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block rounded-xl bg-white px-3 py-2"
            >
              <div className="relative h-14 w-48 sm:h-16 sm:w-56 overflow-hidden">
                <Image
                  src="/images/logo.jpg"
                  alt="HighwayHelp Logo"
                  fill
                  sizes="(max-width: 640px) 192px, 224px"
                  className="object-contain scale-105"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              24×7 Pan-India Car Roadside Assistance &amp; Flatbed Towing.
              Verified technicians &amp; tow trucks across 500+ cities and major
              National Highways.
            </p>
            <div className="space-y-1.5 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-orange-500 shrink-0 mt-0.5" />
                <span>
                  {siteConfig.headquarters.streetAddress},{" "}
                  {siteConfig.headquarters.addressLocality},{" "}
                  {siteConfig.headquarters.addressRegion} –{" "}
                  {siteConfig.headquarters.postalCode}
                </span>
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Mail className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3.5">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Highways & Cities */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3.5">
              Coverage
            </h3>
            <ul className="space-y-2 text-sm">
              {highwayLocations.slice(0, 5).map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="hover:text-white transition"
                  >
                    {loc.shortName}
                  </Link>
                </li>
              ))}
              {cityLocations.slice(0, 4).map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="hover:text-white transition"
                  >
                    {loc.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 24x7 Helpline & Company Links */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                24×7 Helpline
              </h3>
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 px-4 py-3 text-sm font-semibold text-white transition"
              >
                <Phone className="h-4 w-4 fill-current shrink-0" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-lg border border-slate-700 hover:border-emerald-500 px-4 py-2.5 text-sm font-medium text-emerald-400 transition"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>WhatsApp Live Pin</span>
              </a>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-2.5">
                Company
              </h3>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-3 text-xs">
                <li>
                  <Link href="/about" className="hover:text-white transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition">
                    Safety Blog
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="hover:text-white transition">
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-white transition">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fleet-corporate"
                    className="hover:text-white transition"
                  >
                    Fleet &amp; B2B
                  </Link>
                </li>
                <li>
                  <Link
                    href="/membership"
                    className="hover:text-white transition"
                  >
                    RSA Plans
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Emergency Guides Strip */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-wrap gap-2">
          {seoLandingPages.map((page) => (
            <Link
              key={page.slug}
              href={`/help/${page.slug}`}
              className="rounded-md bg-slate-900 border border-slate-800 px-2.5 py-1 text-xs text-slate-400 hover:text-white hover:border-slate-700 transition"
            >
              {page.keywordLabel}
            </Link>
          ))}
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition">
              Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition">
              Refund Policy
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
