import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name} 24×7 Pan-India Roadside Assistance & Annual RSA Plans.`,
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-6 text-slate-700">
      <h1 className="text-3xl sm:text-4xl font-black text-[#0a182e]">
        Terms of Service
      </h1>
      <p className="text-sm text-slate-500">
        Last Updated: {new Date().getFullYear()} · {siteConfig.name}
      </p>
      <h2 className="text-xl font-extrabold text-[#0a182e]">
        1. Service Scope &amp; Transparent Quotes
      </h2>
      <p>
        {siteConfig.name} provides 24×7 on-demand roadside assistance, flatbed &amp;
        wheel-lift towing, battery jump starts, battery replacement, flat tyre
        service, fuel delivery, car key lockout unlocking, and mobile mechanic
        support. All on-demand fees are quoted transparently before vehicle
        dispatch.
      </p>
      <h2 className="text-xl font-extrabold text-[#0a182e]">
        2. Vehicle Ownership Verification
      </h2>
      <p>
        For car key lockout unlocking and unattended vehicle towing, customers must
        present valid government photo ID and vehicle registration proof (physical
        RC, DigiLocker, or mParivahan).
      </p>
      <h2 className="text-xl font-extrabold text-[#0a182e]">
        3. Estimated Arrival Times
      </h2>
      <p>
        Average dispatch ETAs (15–25 minutes in cities, 20–35 minutes on highways)
        are good-faith estimates and may vary slightly during extreme weather,
        expressway closures, or heavy traffic jams.
      </p>
    </article>
  );
}
