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
  ArrowRight,
  Zap,
  Truck,
  IndianRupee,
  Globe,
  FileCheck2,
  Award,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { membershipPlans } from "@/data/memberships";
import { seoLandingPages } from "@/data/seo-landing";
import {
  testimonials,
  homeFaqs,
  whyChooseUs,
  howItWorksSteps,
} from "@/data/content";
import { buildHomeJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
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

const marqueeItems = [
  "24×7 PAN-INDIA HIGHWAY RESCUE",
  "15–25 MIN DISPATCH ETA",
  "ZERO-DAMAGE LUXURY & EV FLATBED TOWING",
  "SURGE-SAFE BATTERY JUMP START",
  "EMERGENCY PETROL & DIESEL DELIVERY",
  "DAMAGE-FREE CAR KEY LOCKOUT",
  "OBD-II ON-SPOT CAR MECHANIC",
  `HELPLINE: ${siteConfig.phoneDisplay}`,
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />

      {/* 1. HIGH-URGENCY SPLIT HERO (Omzee industrial urgency + CarRoads full-bleed highway atmosphere) */}
      <section
        id="top"
        className="relative overflow-hidden bg-[#071529] text-white"
      >
        {/* Atmospheric background photo with deep navy overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-highway-rescue.jpg"
            alt="HighwayHelp 24x7 flatbed tow truck rescuing an SUV on an Indian expressway"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061121]/95 via-[#0a182e]/90 to-[#0a182e]/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Hero Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-extrabold tracking-wider text-emerald-300">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{siteConfig.heroBadge}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.08] tracking-tight text-white">
                Roadside{" "}
                <span className="text-[#ff453a]">assistance in</span>{" "}
                <span className="inline-block -rotate-2 rounded-xl bg-[#ffc20e] px-3.5 py-0.5 text-[#061121] shadow-lg">
                  {siteConfig.heroResponseHighlight}
                </span>{" "}
                across India&apos;s Highways &amp; Cities
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
                Stranded with a breakdown, dead battery, flat tyre, empty tank,
                locked keys, or accident?{" "}
                <strong className="text-white">HighwayHelp</strong> dispatches
                GPS-tracked flatbed tow trucks &amp; certified mobile mechanics
                24×7 across{" "}
                <strong className="text-[#ffc20e]">
                  500+ Indian cities &amp; all major National Highways
                </strong>
                .
              </p>

              {/* Primary Dual CTAs */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <a
                  href={siteConfig.phoneHref}
                  className="pulse-emergency inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-7 py-4 text-base font-black text-white shadow-2xl hover:brightness-110 transition"
                >
                  <Phone className="h-5 w-5 fill-current" />
                  <span>Call Now — {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#22c55e] px-7 py-4 text-base font-extrabold text-white shadow-xl hover:bg-[#16a34a] transition"
                >
                  <MessageCircle className="h-5 w-5 fill-current" />
                  <span>WhatsApp Live Pin</span>
                </a>
              </div>

              {/* Quick 6-Service Mini-Grid (Omzee signature) */}
              <div className="pt-2">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">
                  Tap for Instant Service Dispatch:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {services.slice(0, 6).map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-slate-100 hover:border-[#ffc20e]/70 hover:bg-white/10 transition"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ffc20e]/15 text-[#ffc20e] group-hover:bg-[#ffc20e] group-hover:text-[#061121] transition">
                        <ServiceIcon name={s.iconName} className="h-4 w-4" />
                      </span>
                      <span className="truncate">{s.shortTitle}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* 3 Hero Trust Pills */}
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-bold text-slate-200">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5">
                  <Star className="h-3.5 w-3.5 text-[#ffc20e] fill-[#ffc20e]" />
                  {siteConfig.googleRating}★ Rating ({siteConfig.reviewCount} Reviews)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  50,000+ Safe Rescues
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#ff6b00]" />
                  15–25 Min Avg Arrival
                </span>
              </div>
            </div>

            {/* Right Hero Column: Omzee-inspired Warm-Paper Emergency Dispatch Card with Hazard Stripe */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl bg-[#fcfaf5] text-[#0a182e] shadow-2xl border border-[#e5dcc9]">
                <div className="hazard-stripe-red h-3 w-full" />
                <div className="p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-[#e6172a]">
                        <span className="h-2 w-2 rounded-full bg-[#e6172a] animate-ping" />
                        24×7 Live Highway Desk
                      </span>
                      <h2 className="mt-1 text-2xl font-black text-[#0a182e]">
                        Get Emergency Assistance
                      </h2>
                    </div>
                    <span className="rounded-xl bg-[#0a182e] px-3 py-1.5 text-center">
                      <span className="block text-[10px] font-bold uppercase text-slate-300">
                        AVG ETA
                      </span>
                      <span className="text-sm font-black text-[#ffc20e]">
                        15 MIN
                      </span>
                    </span>
                  </div>

                  {/* Direct Number Callout Box */}
                  <div className="rounded-2xl bg-[#0a182e] p-4 text-center text-white">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Direct 24×7 Pan-India Helpline
                    </p>
                    <a
                      href={siteConfig.phoneHref}
                      className="mt-1 block text-2xl sm:text-3xl font-black tracking-tight text-[#ffc20e] hover:text-white transition"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                    <p className="mt-1 text-xs text-emerald-400 font-semibold">
                      Instant Human Pickup · No IVR Wait · Upfront Quote
                    </p>
                  </div>

                  {/* Key Dispatch Facts */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-white border border-[#e5dcc9] p-3">
                      <p className="text-[10px] font-bold uppercase text-slate-500">
                        Coverage Network
                      </p>
                      <p className="mt-0.5 font-extrabold text-[#0a182e]">
                        Pan-India Highways &amp; 500+ Cities
                      </p>
                    </div>
                    <div className="rounded-xl bg-white border border-[#e5dcc9] p-3">
                      <p className="text-[10px] font-bold uppercase text-slate-500">
                        Vehicles Covered
                      </p>
                      <p className="mt-0.5 font-extrabold text-[#0a182e]">
                        Cars, SUVs, Luxury, EVs &amp; Bikes
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2.5">
                    <a
                      href={siteConfig.phoneHref}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] py-3.5 text-base font-black text-white shadow-lg hover:brightness-110 transition"
                    >
                      <Phone className="h-5 w-5 fill-current" />
                      <span>Call for Emergency Rescue</span>
                    </a>
                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={siteConfig.getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-[#22c55e] py-2.5 text-xs font-extrabold text-white hover:bg-[#16a34a] transition"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>WhatsApp Pin</span>
                      </a>
                      <a
                        href="#contact"
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-[#0a182e]/20 bg-white py-2.5 text-xs font-extrabold text-[#0a182e] hover:bg-slate-100 transition"
                      >
                        <MapPin className="h-4 w-4 text-[#ff6b00]" />
                        <span>Auto-GPS Form</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AMBER HAZARD MARQUEE TICKER (Omzee signature) */}
      <div className="overflow-hidden bg-[#ffc20e] text-[#061121] border-y-2 border-[#061121] py-2.5">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap font-black text-xs sm:text-sm tracking-wider uppercase">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3">
              <span className="h-2 w-2 rotate-45 bg-[#e6172a]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. FEATURE BADGES STRIP (CarRoads signature) */}
      <section className="bg-white border-b border-slate-200 py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              "24×7×365 Highway Support",
              "15–25 Min Fast Arrival",
              "Verified Expert Mechanics",
              "Zero-Damage Flatbed Fleet",
              "Upfront Affordable Pricing",
            ].map((badge) => (
              <div
                key={badge}
                className="flex items-center justify-center gap-2 rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2.5 text-xs sm:text-sm font-bold text-[#0a182e]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ff6b00]" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMPLETE 9 ROADSIDE ASSISTANCE SERVICES (Omzee Warm Paper + Numbered Cards + CarRoads Service Photos) */}
      <section id="services" className="bg-[#f5f0e6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow-dash text-[#e6172a]">
                COMPLETE 24×7 ROADSIDE ASSISTANCE
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#0a182e]">
                Full-Service Highway &amp; City Car Rescue — Nothing Missing
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Every breakdown situation covered under one Pan-India helpline{" "}
                <strong className="text-[#0a182e]">{siteConfig.phoneDisplay}</strong>
                — from 15-minute battery jump starts and damage-free lockouts to
                luxury flatbed towing and highway accident cranes.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0a182e] px-5 py-3 text-sm font-extrabold text-[#ffc20e] hover:bg-[#17345e] transition shrink-0 self-start md:self-auto"
            >
              <span>Compare All 9 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#e5dcc9] bg-[#fcfaf5] shadow-sm hover:border-[#ff6b00] hover:shadow-2xl transition duration-300"
              >
                {/* Service Image Header */}
                <div className="relative h-44 w-full overflow-hidden bg-[#0a182e]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061121]/80 via-[#061121]/20 to-transparent" />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="rounded-lg bg-[#ffc20e] px-2.5 py-1 text-xs font-black text-[#061121] shadow">
                      {service.number}
                    </span>
                    <span className="rounded-lg bg-[#061121]/85 backdrop-blur-xs px-2.5 py-1 text-[11px] font-bold text-white">
                      ETA: {service.eta}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center gap-2 text-white">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e6172a] text-white shrink-0">
                      <ServiceIcon name={service.iconName} className="h-4 w-4" />
                    </span>
                    <h3 className="text-lg font-extrabold leading-tight">
                      {service.shortTitle}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                  <div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#e5dcc9] bg-white px-2.5 py-1 text-[11px] font-bold text-[#0a182e]"
                        >
                          ✓ {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer CTAs */}
                  <div className="pt-4 border-t border-[#e5dcc9] space-y-2.5">
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#0a182e] hover:text-[#e6172a] transition"
                    >
                      <span>View Service Details &amp; Process</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={siteConfig.phoneHref}
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] py-2.5 text-xs font-extrabold text-white hover:brightness-110 transition"
                      >
                        <Phone className="h-3.5 w-3.5 fill-current" />
                        <span>Call Now</span>
                      </a>
                      <a
                        href={siteConfig.getWhatsAppUrl(service.whatsappPrefill)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-[#22c55e] py-2.5 text-xs font-extrabold text-white hover:bg-[#16a34a] transition"
                      >
                        <MessageCircle className="h-3.5 w-3.5 fill-current" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS — 4-STEP PROCESS (CarRoads inspired) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow-dash text-[#ff6b00] justify-center">
              SIMPLE 4-STEP RESCUE FLOW
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#0a182e]">
              How HighwayHelp Gets You Moving Again
            </h2>
            <p className="mt-2 text-slate-600">
              No complicated apps or account logins required—just call or share
              your GPS pin during any roadside emergency.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorksSteps.map((step) => (
              <div
                key={step.step}
                className="relative rounded-3xl border border-slate-200 bg-slate-50/70 p-6 hover:border-[#ff6b00] hover:bg-white hover:shadow-xl transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0a182e] text-lg font-black text-[#ffc20e]">
                    {step.step}
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Step {step.step}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-[#0a182e]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ANNUAL PAN-INDIA RSA MEMBERSHIP PLANS (CarRoads signature upgraded to 3 tiers) */}
      <section
        id="membership"
        className="bg-[#0a182e] text-white py-16 sm:py-20 relative overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow-dash text-[#ffc20e] justify-center">
              ANNUAL PAN-INDIA RSA PLANS
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">
              Choose the Right Roadside Protection Plan for Your Car
            </h2>
            <p className="mt-3 text-slate-300">
              Drive every city road &amp; expressway worry-free all year. Instant
              WhatsApp activation—plus we always serve on-demand pay-per-use
              customers too!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {membershipPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-7 transition ${
                  plan.popular
                    ? "bg-white text-[#0a182e] ring-4 ring-[#ffc20e] shadow-2xl lg:-translate-y-2"
                    : "bg-[#112440] text-white border border-white/10"
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3.5 left-6 inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[11px] font-black uppercase tracking-wider shadow ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#e6172a] to-[#ff6b00] text-white"
                        : "bg-[#ffc20e] text-[#061121]"
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-black">{plan.name}</h3>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      plan.popular ? "text-slate-600" : "text-slate-300"
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-4xl font-black">
                      {plan.priceYearly}
                    </span>
                    <span
                      className={`text-sm font-bold ${
                        plan.popular ? "text-slate-500" : "text-slate-400"
                      }`}
                    >
                      / year ({plan.priceMonthlyHint})
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs font-semibold ${
                      plan.popular ? "text-[#e6172a]" : "text-[#ffc20e]"
                    }`}
                  >
                    {plan.validity}
                  </p>

                  <ul className="mt-6 space-y-3 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            plan.popular ? "text-[#16a34a]" : "text-[#ffc20e]"
                          }`}
                        />
                        <span
                          className={
                            plan.popular ? "text-slate-700" : "text-slate-200"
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
                    className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-black transition ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#e6172a] to-[#ff6b00] text-white shadow-lg hover:brightness-110"
                        : "bg-[#ffc20e] text-[#061121] hover:bg-[#ffcf40]"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Activate on WhatsApp →</span>
                  </a>
                  <a
                    href={siteConfig.phoneHref}
                    className={`block text-center text-xs font-bold hover:underline ${
                      plan.popular ? "text-slate-600" : "text-slate-300"
                    }`}
                  >
                    Or call {siteConfig.phoneDisplay} for Fleet / Corporate Plans
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ABOUT HIGHWAYHELP + STATS + WHY CHOOSE US (Omzee About + CarRoads 8-card Why Choose Us) */}
      <section id="about" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-5 relative">
              <div className="relative h-80 sm:h-96 overflow-hidden rounded-3xl shadow-2xl border border-slate-200">
                <Image
                  src="/images/service-battery-mechanic.jpg"
                  alt="HighwayHelp certified roadside assistance technician assisting a car owner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 right-4 sm:right-6 rounded-2xl bg-[#0a182e] text-white p-4 shadow-xl border border-[#ffc20e]/40 flex items-center gap-3">
                <Award className="h-9 w-9 text-[#ffc20e]" />
                <div>
                  <p className="text-lg font-black text-[#ffc20e]">100% Insured</p>
                  <p className="text-xs text-slate-300">
                    Licensed Recovery &amp; OEM Tools
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="eyebrow-dash text-[#e6172a]">ABOUT HIGHWAYHELP</p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#0a182e]">
                India&apos;s Fastest-Growing 24×7 Highway &amp; City Roadside Rescue Network
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Built for Indian road realities—from congested metro basements
                and monsoon waterlogging to 120 km/h access-controlled
                expressways—<strong>HighwayHelp</strong> operates a centralized
                24×7 dispatch command center backed by{" "}
                <strong>1,200+ GPS-tracked flatbed tow trucks</strong>, recovery
                cranes, and multi-brand mobile mechanics.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Whether you drive a hatchback, family SUV, luxury German sedan,
                or Electric Vehicle (EV), our promise is simple:{" "}
                <strong>
                  rapid 15–25 minute arrival, zero-damage handling, and honest
                  upfront quotes
                </strong>
                .
              </p>

              {/* 4-Stat Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {siteConfig.stats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-2xl bg-[#f5f0e6] border border-[#e5dcc9] p-4 text-center"
                  >
                    <p className="text-2xl font-black text-[#e6172a]">
                      {st.value}
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-[#0a182e]">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 8-Card Why Choose Us Grid */}
          <div className="pt-8 border-t border-slate-200">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="eyebrow-dash text-[#ff6b00] justify-center">
                WHY 50,000+ DRIVERS TRUST US
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-black text-[#0a182e]">
                Built for Total Peace of Mind on Every Highway
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {whyChooseUs.map((item) => {
                const IconComp =
                  whyIconMap[item.icon as keyof typeof whyIconMap] || ShieldCheck;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 hover:border-[#ff6b00] hover:bg-white hover:shadow-lg transition"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0a182e] text-[#ffc20e]">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-[#0a182e]">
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

      {/* 8. PAN-INDIA HIGHWAYS & MAJOR CITIES COVERAGE EXPLORER */}
      <section id="areas" className="bg-[#f5f0e6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="eyebrow-dash text-[#e6172a] justify-center">
              PAN-INDIA COVERAGE NETWORK
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#0a182e]">
              24×7 Dispatch Across Major National Highways &amp; Indian Cities
            </h2>
            <p className="mt-3 text-slate-600">
              Select your expressway or metro city below for localized toll-plaza
              coverage, average dispatch ETA, and direct highway rescue.
            </p>
          </div>

          <CoverageExplorer />

          <div className="mt-10 text-center">
            <Link
              href="/locations"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0a182e] px-6 py-3.5 text-sm font-extrabold text-[#ffc20e] hover:bg-[#17345e] transition"
            >
              <span>View Complete Pan-India Highway &amp; City Directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. VERIFIED CUSTOMER REVIEWS */}
      <section id="reviews" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="eyebrow-dash text-[#ff6b00]">VERIFIED REVIEWS</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#0a182e]">
                Real Highway &amp; City Rescues Across India
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 rounded-2xl bg-[#f5f0e6] border border-[#e5dcc9] px-5 py-3">
              <div className="flex text-[#ffc20e]">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <div className="text-xs">
                <span className="font-black text-[#0a182e] text-sm">
                  {siteConfig.googleRating} / 5.0
                </span>{" "}
                <span className="text-slate-600">
                  ({siteConfig.reviewCount} Verified Drivers)
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#fcfaf5] p-6 shadow-xs hover:shadow-lg transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex text-[#ffc20e]">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-[#e6172a]">
                      {t.service}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80">
                  <p className="text-sm font-extrabold text-[#0a182e]">
                    {t.name}
                  </p>
                  <p className="text-xs font-medium text-[#ff6b00]">
                    {t.location}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {t.dateLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. EMERGENCY BOOKING FORM WITH AUTO-GPS & 24x7 CONTACT (CarRoads upgraded) */}
      <section id="contact" className="bg-[#0a182e] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="eyebrow-dash text-[#ffc20e]">
                24×7 EMERGENCY DISPATCH DESK
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                Share Your Breakdown Location — Nearest Unit Dispatched Immediately
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Use our 1-click GPS detector to lock your exact highway
                coordinates, or call{" "}
                <strong className="text-[#ffc20e]">
                  {siteConfig.phoneDisplay}
                </strong>{" "}
                directly to speak to a live HighwayHelp rescue coordinator.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-4 rounded-2xl bg-white/10 border border-white/15 p-4 hover:bg-white/15 transition"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] text-white shrink-0">
                    <Phone className="h-6 w-6 fill-current" />
                  </span>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      24×7 Emergency Helpline
                    </span>
                    <span className="text-xl font-black text-[#ffc20e]">
                      {siteConfig.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={siteConfig.getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl bg-white/10 border border-white/15 p-4 hover:bg-white/15 transition"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#22c55e] text-white shrink-0">
                    <MessageCircle className="h-6 w-6 fill-current" />
                  </span>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      WhatsApp Live Pin &amp; Photos
                    </span>
                    <span className="text-base font-extrabold text-white">
                      Chat on {siteConfig.phoneDisplay}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EmergencyBookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS (Omzee + CarRoads combined) */}
      <section id="faqs" className="bg-[#f5f0e6] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="eyebrow-dash text-[#e6172a] justify-center">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-[#0a182e]">
              Everything You Need to Know About HighwayHelp RSA
            </h2>
          </div>

          <FaqAccordion items={homeFaqs} />
        </div>
      </section>

      {/* 12. POPULAR EMERGENCY SEARCHES (CarRoads SEO Internal Link Cluster) */}
      <section className="bg-white py-12 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-extrabold text-[#0a182e] mb-4">
            Quick Emergency Guides &amp; Popular Pan-India Searches
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {seoLandingPages.map((page) => (
              <Link
                key={page.slug}
                href={`/help/${page.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-[#0a182e] hover:border-[#ff6b00] hover:bg-[#fcfaf5] hover:text-[#e6172a] transition"
              >
                <span>{page.keywordLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#ff6b00]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FINAL HAZARD-STRIPED EMERGENCY CTA BANNER */}
      <EmergencyBanner />
    </>
  );
}
