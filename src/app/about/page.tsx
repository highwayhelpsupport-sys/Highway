import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, Truck, Users, Globe } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "About HighwayHelp — India's 24×7 Pan-India Roadside Assistance Network",
  description:
    "Learn how HighwayHelp delivers 15–25 minute 24×7 car roadside assistance, hydraulic flatbed towing & mobile mechanic services across 500+ Indian cities and National Highways.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <section className="bg-[#0a182e] text-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="text-xs font-semibold text-slate-400 mb-4">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-[#ffc20e]">About HighwayHelp</span>
          </nav>
          <p className="eyebrow-dash text-[#ffc20e]">OUR MISSION &amp; FLEET</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-black text-white max-w-3xl">
            No Indian Driver Should Ever Feel Helpless on a Highway
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300 text-base sm:text-lg">
            HighwayHelp was created to replace slow, opaque breakdown towing
            with instant 15–25 minute GPS-tracked roadside assistance across
            every major Indian city and National Highway.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative h-80 sm:h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
            <Image
              src="/images/hero-highway-rescue.jpg"
              alt="HighwayHelp Pan-India Flatbed Towing Fleet on an Indian Expressway"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a182e]">
              1,200+ GPS-Tracked Rescue Units. One Unified Helpline.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              From midnight battery failures inside basement garages in Delhi
              NCR, Gurgaon, Mumbai, or Bengaluru to high-speed tyre bursts on
              NH-48, Yamuna Expressway, Mumbai–Pune Expressway, or Delhi–Mumbai
              Expressway, HighwayHelp coordinates the closest certified mechanic
              or hydraulic flatbed truck directly from our 24×7 central dispatch
              desk.
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700">
              {[
                "Licensed, background-verified multi-brand technicians & recovery operators",
                "Zero-damage hydraulic tilt-bed flatbeds safe for luxury, AWD & EV cars",
                "Upfront fixed estimates quoted before dispatch—zero hidden surcharges",
                "Digital UPI/Card payments & GST invoices ready for insurance claims",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16a34a] mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Truck,
              title: "1,200+ Active Fleet",
              desc: "Hydraulic flatbeds, wheel-lifts, cranes & mobile mechanic vans.",
            },
            {
              icon: Globe,
              title: "500+ Cities & NHs",
              desc: "Unified Pan-India coverage across major metros and expressways.",
            },
            {
              icon: Users,
              title: "50,000+ Rescues",
              desc: "Rated 4.9★ by daily commuters, highway travellers & fleet managers.",
            },
            {
              icon: ShieldCheck,
              title: "100% Insured Handling",
              desc: "Soft-strap tie-downs, ECU surge protection & verified partner garages.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-3xl bg-[#f5f0e6] border border-[#e5dcc9] p-6"
            >
              <card.icon className="h-7 w-7 text-[#e6172a] mb-3" />
              <h3 className="text-lg font-black text-[#0a182e]">{card.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
