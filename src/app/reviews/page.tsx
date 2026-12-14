import type { Metadata } from "next";
import Link from "next/link";
import { Star, ShieldCheck, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { testimonials } from "@/data/content";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "Customer Reviews & Verified Highway Rescue Stories",
  description:
    "Read verified 4.9★ customer reviews for HighwayHelp 24×7 flatbed car towing, battery jump start, flat tyre, fuel delivery & mobile mechanic rescues across India.",
  alternates: { canonical: "/reviews" },
};

const extraReviews = [
  {
    name: "Vikramaditya Joshi",
    location: "Hinjewadi Phase 2, Pune",
    service: "Doorstep Battery Replacement",
    rating: 5,
    quote:
      "My car refused to crank before a morning flight. HighwayHelp tested the old battery, confirmed dead cells, and installed a fresh sealed Amaron battery with instant old-battery buyback in 25 minutes.",
    dateLabel: "1 month ago · Verified Review",
  },
  {
    name: "Ananya Chatterjee",
    location: "Nehru Outer Ring Road, Hyderabad",
    service: "Flatbed EV Towing",
    rating: 5,
    quote:
      "Our EV showed a high-voltage drivetrain warning on ORR. They specifically sent a clean hydraulic tilt-bed flatbed so the wheels never dragged, and dropped it right at the service center.",
    dateLabel: "3 weeks ago · Verified Review",
  },
  {
    name: "Harpreet Singh Gill",
    location: "Zirakpur – Ambala NH-44, Chandigarh",
    service: "On-Spot Car Mechanic",
    rating: 5,
    quote:
      "Fan belt snapped near Ambala highway late evening. Mechanic reached with a compatible belt and tensioner check, fixed it roadside so we reached Chandigarh without needing a tow.",
    dateLabel: "2 months ago · Verified Review",
  },
];

export default function ReviewsPage() {
  const allReviews = [...testimonials, ...extraReviews];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <nav className="text-xs font-medium text-slate-500 mb-4">
              <Link href="/" className="hover:text-slate-900">
                Home
              </Link>{" "}
              / <span className="text-slate-900">Reviews</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
              Verified Driver Feedback
            </p>
            <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Real Highway &amp; City Rescue Stories
            </h1>
            <p className="mt-3 max-w-xl text-slate-600 text-base">
              Over 50,000 drivers rescued across India&apos;s cities and
              National Highways with upfront pricing and fast GPS dispatch.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-extrabold text-slate-900">
                {siteConfig.googleRating}
              </span>
              <div>
                <div className="flex text-amber-500">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Based on {siteConfig.reviewCount} rescues
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {allReviews.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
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

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.location}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {t.dateLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-6 py-3 text-sm font-semibold text-white transition"
            >
              <Phone className="h-4 w-4 fill-current" />
              <span>Need Roadside Help Now? Call {siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
