import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin, Star, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { highwayLocations, cityLocations } from "@/data/locations";
import { seoLandingPages } from "@/data/seo-landing";

export function Footer() {
  return (
    <footer className="bg-[#061121] text-slate-300 border-t border-white/10 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block rounded-xl bg-white p-2.5 shadow-md">
              <div className="relative h-12 w-40">
                <Image
                  src="/images/logo.jpg"
                  alt="HighwayHelp Logo"
                  fill
                  sizes="160px"
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              India&apos;s trusted 24×7 Pan-India Roadside Assistance &amp; Flatbed Car Towing network. Rapid 15–25 minute emergency rescue across 500+ Indian cities, National Highways &amp; Expressways.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3.5 py-1.5 text-xs font-semibold text-white">
              <Star className="h-4 w-4 text-[#ffc20e] fill-[#ffc20e]" />
              <span>
                {siteConfig.googleRating} ★ Rated ({siteConfig.reviewCount} Rescues)
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="h-4 w-4" />
              <span>100% Insured Flatbed Recovery · GST Invoices</span>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              24×7 Emergency Services
            </h3>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#ffc20e] transition"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Highways & Major Cities Column */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white mb-4">
              Top Highways &amp; Cities
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs sm:text-sm">
              {highwayLocations.slice(0, 6).map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="hover:text-[#ffc20e] transition"
                  >
                    {loc.shortName}
                  </Link>
                </li>
              ))}
              {cityLocations.slice(0, 6).map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="hover:text-[#ffc20e] transition"
                  >
                    {loc.shortName}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/locations"
              className="mt-3 inline-block text-xs font-bold text-[#ff6b00] hover:text-[#ffc20e]"
            >
              View All 20+ Coverage Corridors →
            </Link>
          </div>

          {/* Contact & Dispatch Column */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              24×7 Control Room
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-4 py-3 text-white font-extrabold shadow-lg hover:brightness-110 transition"
              >
                <Phone className="h-5 w-5 fill-current shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider opacity-90">
                    Emergency Toll-Free / Direct
                  </span>
                  <span className="text-base">{siteConfig.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={siteConfig.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl bg-[#22c55e]/15 border border-[#22c55e]/40 px-4 py-2.5 text-emerald-300 font-bold hover:bg-[#22c55e]/25 transition"
              >
                <MessageCircle className="h-5 w-5 shrink-0" />
                <span>WhatsApp Live GPS Dispatch</span>
              </a>

              <p className="flex items-start gap-2.5 text-xs text-slate-400">
                <MapPin className="h-4 w-4 text-[#ff6b00] shrink-0 mt-0.5" />
                <span>
                  {siteConfig.headquarters.streetAddress},{" "}
                  {siteConfig.headquarters.addressLocality},{" "}
                  {siteConfig.headquarters.addressRegion} –{" "}
                  {siteConfig.headquarters.postalCode} (Pan-India Dispatch)
                </span>
              </p>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 text-xs text-slate-400 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#ffc20e] shrink-0" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Popular SEO Searches Strip (CarRoads inspired internal linking) */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-3">
            Popular Pan-India Emergency Searches
          </p>
          <div className="flex flex-wrap gap-2">
            {seoLandingPages.map((page) => (
              <Link
                key={page.slug}
                href={`/help/${page.slug}`}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 hover:border-[#ffc20e]/60 hover:text-[#ffc20e] transition"
              >
                {page.keywordLabel}
              </Link>
            ))}
            <Link
              href="/membership"
              className="rounded-full border border-[#ff6b00]/40 bg-[#ff6b00]/10 px-3 py-1 text-xs text-[#ffc20e] hover:bg-[#ff6b00]/20 transition"
            >
              Pan-India RSA Membership ₹1,599/yr
            </Link>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} Roadside Assistance. All Rights Reserved. Pan-India 24×7 Emergency Car Rescue.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition">
              Terms of Service
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition">
              Refund Policy
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition">
              XML Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
