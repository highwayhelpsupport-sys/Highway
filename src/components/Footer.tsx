import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Star, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { highwayLocations, cityLocations } from "@/data/locations";
import { seoLandingPages } from "@/data/seo-landing";

export function Footer() {
  return (
    <footer className="bg-[#0b0f17] text-slate-400 border-t border-white/10 pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block rounded-2xl bg-white px-3 py-2 shadow-sm"
            >
              <div className="relative h-10 w-36">
                <Image
                  src="/images/logo.jpg"
                  alt="HighwayHelp Logo"
                  fill
                  sizes="144px"
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Next-generation 24×7 Pan-India Car Roadside Assistance &amp;
              Zero-Damage Flatbed Towing. Live GPS dispatch across 500+ Indian
              cities &amp; every major National Highway.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-semibold text-white">
                <Star className="h-3.5 w-3.5 text-[#ffb800] fill-[#ffb800]" />
                {siteConfig.googleRating} ★ ({siteConfig.reviewCount})
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400">
                100% Insured Fleet
              </span>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Emergency Services
            </h3>
            <ul className="space-y-2.5 text-sm">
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

          {/* Highways & Cities Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Top Corridors
            </h3>
            <ul className="space-y-2.5 text-sm">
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

          {/* Control Room Column */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              24×7 Dispatch Desk
            </h3>
            <a
              href={siteConfig.phoneHref}
              className="flex items-center justify-between rounded-2xl bg-[#ff5a00] hover:bg-[#e65000] px-4 py-3 text-white transition"
            >
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 fill-current shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider opacity-85">
                    24×7 Helpline
                  </span>
                  <span className="text-sm font-extrabold">
                    {siteConfig.phoneDisplay}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={siteConfig.getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 text-sm font-bold text-emerald-400 transition"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Live Pin
              </span>
              <ArrowUpRight className="h-4 w-4 opacity-70" />
            </a>

            <div className="pt-1 space-y-2 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#ff5a00] shrink-0 mt-0.5" />
                <span>
                  {siteConfig.headquarters.streetAddress},{" "}
                  {siteConfig.headquarters.addressLocality},{" "}
                  {siteConfig.headquarters.addressRegion} –{" "}
                  {siteConfig.headquarters.postalCode}
                </span>
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#ffb800] shrink-0" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Popular SEO Links */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-3">
            Quick Emergency Guides
          </p>
          <div className="flex flex-wrap gap-2">
            {seoLandingPages.map((page) => (
              <Link
                key={page.slug}
                href={`/help/${page.slug}`}
                className="rounded-full bg-white/[0.04] border border-white/10 px-3 py-1 text-xs text-slate-300 hover:border-[#ff5a00] hover:text-white transition"
              >
                {page.keywordLabel}
              </Link>
            ))}
            <Link
              href="/membership"
              className="rounded-full bg-[#ff5a00]/15 border border-[#ff5a00]/30 px-3 py-1 text-xs text-[#ffb800] hover:bg-[#ff5a00]/25 transition"
            >
              Annual RSA Membership ₹1,599/yr
            </Link>
          </div>
        </div>

        {/* Legal Strip */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} Roadside Assistance.
            Pan-India 24×7 Highway &amp; City Car Rescue.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition">
              Privacy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition">
              Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition">
              Refunds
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
