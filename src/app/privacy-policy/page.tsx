import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} 24×7 Pan-India Roadside Assistance.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-6 text-slate-700">
      <h1 className="text-3xl sm:text-4xl font-black text-[#0a182e]">
        Privacy Policy
      </h1>
      <p className="text-sm text-slate-500">
        Last Updated: {new Date().getFullYear()} · {siteConfig.name}
      </p>
      <p>
        At <strong>{siteConfig.name}</strong>, we respect your privacy and collect
        only the information required to dispatch rapid 24×7 roadside assistance
        and towing services across India.
      </p>
      <h2 className="text-xl font-extrabold text-[#0a182e]">
        1. Information We Collect
      </h2>
      <p>
        When you call {siteConfig.phoneDisplay}, message us on WhatsApp, or submit
        a dispatch request, we collect your name, phone number, vehicle type/model,
        and live GPS coordinates or highway landmark solely to route the nearest
        mechanic or flatbed tow truck.
      </p>
      <h2 className="text-xl font-extrabold text-[#0a182e]">
        2. How We Use Location Data
      </h2>
      <p>
        GPS coordinates detected via the optional &ldquo;Auto-Detect GPS&rdquo;
        button are used exclusively to locate your stranded vehicle and coordinate
        with the assigned recovery operator. We never sell or rent customer phone
        numbers or location logs to third-party marketers.
      </p>
      <h2 className="text-xl font-extrabold text-[#0a182e]">
        3. Contact for Data Requests
      </h2>
      <p>
        For privacy inquiries or data deletion requests, email{" "}
        <a href={`mailto:${siteConfig.email}`} className="text-[#e6172a] underline">
          {siteConfig.email}
        </a>{" "}
        or call {siteConfig.phoneDisplay}.
      </p>
    </article>
  );
}
