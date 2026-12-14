import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  Star,
  Clock,
  ShieldCheck,
  MapPin,
  ArrowUpRight,
  Zap,
  Truck,
  IndianRupee,
  Globe,
  FileCheck2,
  Sparkles,
  Navigation,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { membershipPlans } from "@/data/memberships";
import { seoLandingPages } from "@/data/seo-landing";
import { testimonials, homeFaqs, whyChooseUs } from "@/data/content";
import { buildHomeJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HeroTriageWidget } from "@/components/HeroTriageWidget";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { CoverageExplorer } from "@/components/CoverageExplorer";
import { EmergencyBookingForm } from "@/components/EmergencyBookingForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EmergencyBanner } from "@/components/EmergencyBanner";

const whyIconMap = {
  Clock,
  Zap,
  Truck,
  ShieldCheck,
  IndianRupee,
  MapPin,
  Globe,
  FileCheck2,
} as const;

const timelineStages = [
  {
    time: "00:00",
    title: "Call or Tap GPS Triage",
    desc: "Dial +91 76689 66708 or send your 1-tap GPS pin via WhatsApp. Instant human pickup—zero IVR delays.",
  },
  {
    time: "00:02",
    title: "Upfront Quote & Live Unit",
    desc: "Get a fixed, transparent estimate before dispatch. Nearest flatbed truck or OBD-II mechanic van is locked in.",
  },
  {
    time: "00:15",
    title: "GPS-Tracked Arrival",
    desc: "Verified HighwayHelp technician arrives with surge-safe boosters, hydraulic jacks, or soft-strap flatbed.",
  },
  {
    time: "00:30",
    title: "Back on the Road",
    desc: "On-spot fix or zero-damage drop to your chosen workshop. Pay via UPI/Card/Cash with GST insurance bill.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />

      {/* 1. MODERN EDITORIAL BENTO HERO + INTERACTIVE RESCUE TRIAGE CONSOLE */}
      <section className="relative bg-white bg-telemetry-grid pt-8 pb-16 sm:pt-12 sm:pb-20 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Editorial Showcase Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#10b981] animate-pulse" />
                <span>Pan-India 24×7 Roadside Assistance · 500+ Cities &amp; NHs</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.04] tracking-tight text-[#0b0f17]">
                Stuck on the highway?{" "}
                <span className="bg-gradient-to-r from-[#ff5a00] to-[#f59e0b] bg-clip-text text-transparent">
                  Live rescue
                </span>{" "}
                arrives in 15 mins.
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
                Zero-damage hydraulic flatbed towing, surge-safe battery jump
                starts, flat tyre repair, fuel delivery, car lockouts &amp;
                OBD-II mobile mechanics—dispatched 24×7 across India via{" "}
                <a
                  href={siteConfig.phoneHref}
                  className="font-bold text-[#0b0f17] underline decoration-[#ff5a00] decoration-2 underline-offset-4 hover:text-[#ff5a00]"
                >
                  {siteConfig.phoneDisplay}
                </a>
                .
              </p>

              {/* Editorial Visual Showcase Card with Floating Glass Telemetry HUD */}
              <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-[28px] border border-slate-200 shadow-[0_24px_60px_-20px_rgba(11,15,23,0.18)] bg-[#0b0f17]">
                <Image
                  src="/images/hero-highway-rescue.jpg"
                  alt="HighwayHelp 24x7 flatbed tow truck rescuing an SUV on an Indian expressway"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/80 via-[#0b0f17]/15 to-transparent" />

                {/* Floating Glass HUD Top Left */}
                <div className="absolute top-4 left-4 glass-dark rounded-2xl border border-white/15 px-3.5 py-2 text-white flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ff5a00] text-white">
                    <Navigation className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                      Live Telemetry Active
                    </p>
                    <p className="text-xs font-bold text-white">
                      1,200+ GPS Tow &amp; RSA Units
                    </p>
                  </div>
                </div>

                {/* Floating Glass HUD Bottom Bar */}
                <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="glass-dark rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white inline-flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 text-[#ffb800] fill-[#ffb800]" />
                    <span>
                      {siteConfig.googleRating}★ Rated ({siteConfig.reviewCount} Drivers)
                    </span>
                  </div>
                  <div className="glass-dark rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Luxury, AWD &amp; EV Flatbed Safe</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Triage Command Center */}
            <div className="lg:col-span-5">
              <HeroTriageWidget />
            </div>
          </div>

          {/* Clean Architectural Telemetry Metric Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
            {siteConfig.stats.map((st, idx) => (
              <div
                key={st.label}
                className={`px-3 ${
                  idx !== 0 ? "lg:border-l lg:border-slate-200/80" : ""
                }`}
              >
                <p className="text-2xl sm:text-3xl font-bold text-[#0b0f17] tracking-tight">
                  {st.value}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-500">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE FILTERABLE BENTO SERVICE SHOWCASE */}
      <section
        id="services"
        className="bg-[#f4f6fa] py-16 sm:py-24 border-y border-slate-200/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#ff5a00]/10 px-3 py-1 text-xs font-bold text-[#ff5a00] mb-3">
                9 Full-Spectrum Services
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0b0f17] tracking-tight">
                Every Breakdown Covered Under One Pan-India Helpline
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Filter by category below to inspect specs, arrival ETAs, and
                book instantly via direct call or pre-filled WhatsApp dispatch.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 hover:border-[#0b0f17] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0b0f17] transition shrink-0 self-start md:self-auto"
            >
              <span>All Service Specifications</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <ServiceShowcase />
        </div>
      </section>

      {/* 3. MINUTE-BY-MINUTE RESCUE TIMELINE (HOW IT WORKS) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 mb-3">
              Zero-Friction Rescue Protocol
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0b0f17] tracking-tight">
              From Stranded to Rolling in Four Measured Steps
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {timelineStages.map((stage, idx) => (
              <div
                key={stage.time}
                className="relative rounded-3xl border border-slate-200/90 bg-[#f4f6fa]/60 hover:bg-white hover:border-[#ff5a00]/40 hover:shadow-xl p-6 transition"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="rounded-full bg-[#0b0f17] px-3 py-1 text-xs font-bold text-[#ffb800] font-mono">
                    T+{stage.time}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0b0f17]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ARCHITECTURAL BENTO: FLEET ADVANTAGE & ABOUT */}
      <section id="about" className="bg-[#f4f6fa] py-16 sm:py-24 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large Visual Feature Bento Tile */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-[32px] bg-[#0b0f17] text-white min-h-[380px] flex flex-col justify-between p-7 shadow-xl">
              <Image
                src="/images/service-battery-mechanic.jpg"
                alt="HighwayHelp verified multi-brand roadside mechanic"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-[#0b0f17]/55 to-[#0b0f17]/25" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-white/15 backdrop-blur-md px-3.5 py-1 text-xs font-bold text-[#ffb800]">
                  Why 50,000+ Drivers Choose Us
                </span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                  100% Insured
                </span>
              </div>

              <div className="relative z-10 space-y-3 mt-16">
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                  Engineered for India&apos;s Expressways, Monsoons &amp; Modern Cars
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Whether it&apos;s an EV flatbed recovery in Bengaluru, basement
                  jump-start in Gurgaon, or a midnight tyre burst on Yamuna
                  Expressway—our verified technicians deliver OEM-grade care.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffb800] hover:text-white pt-1"
                >
                  <span>Explore Our Pan-India Fleet</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right 8-Tile Capabilities Bento Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyChooseUs.slice(0, 6).map((item) => {
                const IconComp =
                  whyIconMap[item.icon as keyof typeof whyIconMap] || ShieldCheck;
                return (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-slate-200/90 bg-white p-5 hover:border-[#ff5a00]/40 hover:shadow-lg transition"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f4f6fa] text-[#ff5a00]">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0b0f17]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SEARCHABLE PAN-INDIA HIGHWAYS & CITIES NETWORK */}
      <section id="areas" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 mb-3">
                Pan-India Coverage Finder
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0b0f17] tracking-tight">
                National Highways, Expressways &amp; Major Metro Cities
              </h2>
              <p className="mt-2.5 text-slate-600">
                Search your highway, toll plaza, or city below for local ETA and
                dedicated corridor rescue details.
              </p>
            </div>
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f6fa] hover:bg-[#0b0f17] text-[#0b0f17] hover:text-white px-5 py-2.5 text-xs sm:text-sm font-bold transition shrink-0 self-start md:self-auto"
            >
              <span>Full Coverage Directory</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <CoverageExplorer />
        </div>
      </section>

      {/* 6. MODERN SUBSCRIPTION RSA PLANS (STRIPE / APPLE STYLE) */}
      <section
        id="membership"
        className="bg-[#f4f6fa] py-16 sm:py-24 border-y border-slate-200/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block rounded-full bg-[#ff5a00]/10 px-3 py-1 text-xs font-bold text-[#ff5a00] mb-3">
              Annual Pan-India Protection
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0b0f17] tracking-tight">
              Pay-Per-Use Anytime, or Lock In 365-Day Cashless Coverage
            </h2>
            <p className="mt-3 text-slate-600">
              One flatbed highway tow typically costs ₹3,000–₹6,000. Our annual
              plans cover your entire year of city &amp; expressway driving.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {membershipPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-[30px] p-7 sm:p-8 transition ${
                  plan.popular
                    ? "bg-[#0b0f17] text-white shadow-[0_30px_70px_-20px_rgba(11,15,23,0.45)] lg:-translate-y-2 border border-white/10"
                    : "bg-white text-[#0b0f17] border border-slate-200/90 shadow-xs"
                }`}
              >
                {plan.badge && (
                  <span
                    className={`inline-flex self-start items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold mb-4 ${
                      plan.popular
                        ? "bg-[#ff5a00] text-white"
                        : "bg-[#f4f6fa] text-[#0b0f17]"
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      plan.popular ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight">
                      {plan.priceYearly}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        plan.popular ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      / year · {plan.priceMonthlyHint}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs font-semibold ${
                      plan.popular ? "text-[#ffb800]" : "text-[#ff5a00]"
                    }`}
                  >
                    {plan.validity}
                  </p>

                  <ul className="mt-6 space-y-3 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            plan.popular ? "text-[#10b981]" : "text-[#ff5a00]"
                          }`}
                        />
                        <span
                          className={
                            plan.popular ? "text-slate-200" : "text-slate-700"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-2.5">
                  <a
                    href={siteConfig.getWhatsAppUrl(plan.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition ${
                      plan.popular
                        ? "bg-[#ff5a00] hover:bg-[#e65000] text-white"
                        : "bg-[#0b0f17] hover:bg-[#ff5a00] text-white"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Activate on WhatsApp</span>
                  </a>
                  <a
                    href={siteConfig.phoneHref}
                    className={`block text-center text-xs font-semibold hover:underline ${
                      plan.popular ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Questions? Call {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. VERIFIED HIGHWAY STORIES WALL */}
      <section id="reviews" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 mb-3">
                4.9 ★ Verified Customer Reviews
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0b0f17] tracking-tight">
                Trusted on Real Midnight &amp; Expressway Breakdowns
              </h2>
            </div>
            <p className="text-sm font-semibold text-slate-500">
              {siteConfig.reviewCount} verified rescues across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-[#f4f6fa]/50 p-6 hover:bg-white hover:shadow-lg transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex text-[#ffb800]">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-[#0b0f17]">
                      {t.service}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#0b0f17]">{t.name}</p>
                    <p className="text-xs font-medium text-[#ff5a00]">
                      {t.location}
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400">
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LIVE GPS DISPATCH DESK & BOOKING FORM */}
      <section
        id="contact"
        className="bg-[#f4f6fa] py-16 sm:py-24 border-y border-slate-200/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 rounded-[28px] bg-[#0b0f17] text-white p-7 sm:p-8 space-y-6 shadow-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#ffb800]">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Central Control Room Active
              </span>
              <h2 className="text-3xl font-bold leading-tight">
                Prefer a Callback or Live GPS Pin Dispatch?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Tap <strong>Auto-GPS Pin</strong> in the form to lock your exact
                latitude/longitude on any expressway, or call our 24×7 helpline
                directly.
              </p>

              <div className="space-y-3">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center justify-between rounded-2xl bg-[#ff5a00] hover:bg-[#e65000] p-4 text-white transition"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 fill-current shrink-0" />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider opacity-85">
                        24×7 Direct Helpline
                      </span>
                      <span className="text-lg font-extrabold">
                        {siteConfig.phoneDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5" />
                </a>

                <a
                  href={siteConfig.getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 p-4 text-white transition"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-[#10b981] shrink-0" />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        WhatsApp Live Location
                      </span>
                      <span className="text-sm font-bold">
                        Chat &amp; Send Photos
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EmergencyBookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* 9. MODERN SPLIT FAQ + SEO GUIDES CLUSTER */}
      <section id="faqs" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                Help &amp; Transparency
              </span>
              <h2 className="text-3xl font-bold text-[#0b0f17] tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Clear answers about arrival times, luxury/EV flatbed safety,
                upfront pricing, and Pan-India coverage.
              </p>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#0b0f17] hover:bg-[#ff5a00] px-5 py-3 text-xs font-bold text-white transition"
              >
                <Phone className="h-3.5 w-3.5 fill-current" />
                <span>Ask Live Desk: {siteConfig.phoneDisplay}</span>
              </a>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={homeFaqs} />
            </div>
          </div>

          {/* Popular Emergency Searches Internal SEO Cluster */}
          <div className="mt-16 pt-10 border-t border-slate-200">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
              Popular Pan-India Emergency Guides
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {seoLandingPages.map((page) => (
                <Link
                  key={page.slug}
                  href={`/help/${page.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200/90 bg-[#f4f6fa]/60 hover:bg-white hover:border-[#ff5a00]/50 px-4 py-3.5 text-sm font-bold text-[#0b0f17] hover:text-[#ff5a00] transition"
                >
                  <span>{page.keywordLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#ff5a00]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. MODERN OBSIDIAN INSET CTA BANNER */}
      <EmergencyBanner />
    </>
  );
}
