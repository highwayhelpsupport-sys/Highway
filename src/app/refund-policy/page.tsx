import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: `Refund and cancellation policy for ${siteConfig.name} on-demand services and Annual RSA Memberships.`,
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-6 text-slate-700">
      <h1 className="text-3xl sm:text-4xl font-black text-[#0a182e]">
        Refund &amp; Cancellation Policy
      </h1>
      <p className="text-sm text-slate-500">
        Last Updated: {new Date().getFullYear()} · {siteConfig.name}
      </p>
      <h2 className="text-xl font-extrabold text-[#0a182e]">
        1. On-Demand Dispatch Cancellations
      </h2>
      <p>
        Cancellations made before a technician or tow truck is dispatched carry
        zero cancellation fees. Once a rescue vehicle is en route or has arrived on
        location, a nominal dispatch/mobilization fee may apply if cancelled.
      </p>
      <h2 className="text-xl font-extrabold text-[#0a182e]">
        2. Annual RSA Membership Refunds
      </h2>
      <p>
        Annual RSA Memberships are eligible for a full refund within 7 days of
        purchase provided zero roadside services have been claimed under the plan.
        Approved refunds are processed to the original payment method within 5–7
        business days.
      </p>
      <h2 className="text-xl font-extrabold text-[#0a182e]">
        3. Need Support?
      </h2>
      <p>
        Call {siteConfig.phoneDisplay} or write to{" "}
        <a href={`mailto:${siteConfig.email}`} className="text-[#e6172a] underline">
          {siteConfig.email}
        </a>
        .
      </p>
    </article>
  );
}
