import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  Check,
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
  PhoneCall,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { membershipPlans } from "@/data/memberships";
import { seoLandingPages } from "@/data/seo-landing";
import { blogPosts } from "@/data/blog";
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

const processSteps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "Call or WhatsApp",
    desc: "Dial +91 76689 66708 or send your issue via WhatsApp. A live coordinator answers immediately.",
  },
  {
    icon: MapPin,
    step: "02",
    title: "Share Your Location",
    desc: "Drop your live GPS pin or tell us the nearest highway toll plaza, KM marker, or city landmark.",
  },
  {
    icon: Truck,
    step: "03",
    title: "Nearest Unit Dispatched",
    desc: "We confirm an upfront fixed quote and send the closest flatbed truck or mobile mechanic.",
  },
  {
    icon: CheckCircle2,
    step: "04",
    title: "Back on the Road",
    desc: "On-spot fix or safe workshop drop with UPI, Card, or Cash payment and GST invoice.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />

      {/* 1. MINIMALIST HERO WITH SUBTLE 40% BACKGROUND IMAGE & CLEAN ICON-FIRST QUICK DISPATCH CARD */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        {/* Background photo held cleanly at 40% opacity */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-highway-rescue.jpg"
            alt="HighwayHelp 24x7 flatbed towing on an Indian expressway"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/65" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-orange-400">
                <Clock className="h-3.5 w-3.5" />
                <span>24×7 Pan-India Roadside Assistance · 15–25 Min Avg ETA</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight text-white">
                Car Breakdown on the Highway or City Road? Help Reaches in 15 Minutes.
              </h1>

              <p className="max-w-xl text-base text-slate-200 leading-relaxed">
                Flatbed car towing, battery jump start, flat tyre change,
                petrol/diesel delivery, key lockout &amp; on-spot car mechanics
                across{" "}
                <strong className="text-white">
                  500+ Indian cities and all major National Highways
                </strong>
                .
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition"
                >
                  <Phone className="h-4 w-4 fill-current" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>Share Location on WhatsApp</span>
                </a>
              </div>

              {/* Clean Trust Facts */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-white/15 text-xs sm:text-sm text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                  <strong>{siteConfig.googleRating}★</strong> ({siteConfig.reviewCount} reviews)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-orange-400" />
                  1,200+ Tow &amp; RSA Vans
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Upfront Fixed Pricing
                </span>
              </div>
            </div>

            {/* Right Clean Minimalist White Dispatch Card (No Card BG Image) */}
            <div className="lg:col-span-5 text-slate-900">
              <HeroTriageWidget />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLEAN STATS STRIP */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.stats.map((st) => (
              <div key={st.label}>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {st.value}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MINIMALIST ICON-FIRST SERVICES SECTION (Zero Background Images Inside Cards) */}
      <section id="services" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                24×7 Services
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Complete Roadside Assistance for Every Breakdown
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                One helpline for towing, battery, flat tyre, fuel delivery, key
                unlocking, and mobile car repairs.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-orange-600 transition shrink-0"
            >
              <span>All 9 services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ServiceShowcase />
        </div>
      </section>

      {/* 4. HOW IT WORKS (CLEAN ICON STEPS) */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
              How It Works
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
              Simple 4-Step Rescue Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((st) => (
              <div
                key={st.step}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-orange-600">
                    <st.icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {st.step}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {st.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE HIGHWAYHELP (CLEAN ICON GRID) */}
      <section id="about" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                Why HighwayHelp
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Reliable Fleet, Trained Mechanics &amp; Honest Pricing
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-orange-600 transition shrink-0"
            >
              <span>About our network</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyChooseUs.map((item) => {
              const IconComp =
                whyIconMap[item.icon as keyof typeof whyIconMap] || ShieldCheck;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <IconComp className="h-5 w-5 text-orange-600 mb-3" />
                  <h3 className="text-sm font-bold text-slate-900">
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
      </section>

      {/* 6. PAN-INDIA HIGHWAYS & CITIES COVERAGE */}
      <section id="areas" className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                Pan-India Coverage
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                National Highways, Expressways &amp; Major Cities
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Search your highway, toll plaza, or city for local dispatch
                details.
              </p>
            </div>
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-orange-600 transition shrink-0"
            >
              <span>All locations</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <CoverageExplorer />
        </div>
      </section>

      {/* 7. ANNUAL RSA MEMBERSHIP PLANS (CLEAN MINIMAL CARDS) */}
      <section
        id="membership"
        className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
              Annual RSA Plans
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
              On-Demand Help Anytime, or Save with an Annual Plan
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              No membership is mandatory for emergency calls. Frequent highway
              drivers can lock in cashless coverage all year.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {membershipPlans.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                  plan.popular
                    ? "border-2 border-slate-900 bg-white shadow-md"
                    : "border border-slate-200 bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-bold text-slate-900">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          plan.popular
                            ? "bg-orange-600 text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {plan.subtitle}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold text-slate-900">
                      {plan.priceYearly}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      / year ({plan.priceMonthlyHint})
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-orange-600">
                    {plan.validity}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100 space-y-2">
                  <a
                    href={siteConfig.getWhatsAppUrl(plan.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition ${
                      plan.popular
                        ? "bg-orange-600 hover:bg-orange-700 text-white"
                        : "bg-slate-900 hover:bg-orange-600 text-white"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Activate on WhatsApp</span>
                  </a>
                  <a
                    href={siteConfig.phoneHref}
                    className="block text-center text-xs font-medium text-slate-500 hover:text-slate-900"
                  >
                    Call {siteConfig.phoneDisplay} for details
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS */}
      <section id="reviews" className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                Customer Reviews
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Real Highway &amp; City Rescues
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center gap-2 text-sm text-slate-600">
                <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                <strong className="text-slate-900">
                  {siteConfig.googleRating}/5
                </strong>
                <span>({siteConfig.reviewCount} verified drivers)</span>
              </div>
              <Link
                href="/reviews"
                className="text-sm font-semibold text-orange-600 hover:text-orange-700"
              >
                All reviews →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex text-amber-500">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">
                      {t.service}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT & GPS BOOKING FORM */}
      <section id="contact" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                24×7 Dispatch Desk
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Need Immediate Assistance? Reach Us Directly.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Call our central highway helpline or submit the form with your
                GPS pin so our closest flatbed truck or mechanic starts
                immediately.
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-orange-500 transition"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600 shrink-0">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-xs text-slate-500">
                      24×7 Emergency Helpline
                    </span>
                    <span className="text-base font-bold text-slate-900">
                      {siteConfig.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={siteConfig.getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-emerald-600 transition"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-xs text-slate-500">
                      WhatsApp Live Pin
                    </span>
                    <span className="text-base font-bold text-slate-900">
                      Send Location &amp; Car Photos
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

      {/* 10. FAQS & POPULAR GUIDES */}
      <section id="faqs" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                FAQs
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Common Questions
              </h2>
              <p className="text-sm text-slate-600">
                Still unsure? Call{" "}
                <a
                  href={siteConfig.phoneHref}
                  className="font-semibold text-slate-900 underline"
                >
                  {siteConfig.phoneDisplay}
                </a>{" "}
                or visit our{" "}
                <Link
                  href="/faq"
                  className="font-semibold text-orange-600 hover:underline"
                >
                  full FAQ center
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={homeFaqs} />
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Quick Emergency Guides
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {seoLandingPages.map((page) => (
                <Link
                  key={page.slug}
                  href={`/help/${page.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-orange-500/60 px-4 py-3 text-sm font-medium text-slate-800 hover:text-orange-600 transition"
                >
                  <span>{page.keywordLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. HIGHWAY SAFETY BLOG PREVIEW */}
      <section className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                Highway Safety Blog
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Latest Roadside &amp; Expressway Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-orange-600 transition shrink-0"
            >
              <span>Read all articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {blogPosts.slice(0, 3).map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-slate-300 hover:shadow-sm transition"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-semibold text-orange-600">
                      {post.category}
                    </span>
                    <span className="text-slate-400">{post.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-orange-600 transition leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-orange-600"
                >
                  <span>Read guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. SUBTLE 35% BG IMAGE EMERGENCY BANNER */}
      <EmergencyBanner />
    </>
  );
}
