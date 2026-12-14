import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { BlogExplorer } from "@/components/BlogExplorer";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export const metadata: Metadata = {
  title: "Highway Safety Blog & Car Breakdown Guides",
  description:
    "Practical Indian highway safety tips, flatbed vs wheel-lift towing advice for EVs & automatics, dead battery jump-start checklists, and monsoon car breakdown guides by HighwayHelp.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="text-xs font-medium text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>{" "}
            / <span className="text-slate-900">Blog</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            HighwayHelp Journal
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900 max-w-2xl">
            Highway Safety &amp; Car Breakdown Guides
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 text-base">
            Clear, practical advice written by our Pan-India rescue engineers to
            help you handle expressway breakdowns, dead batteries, monsoon
            stalls, and safe towing. Need help now? Call{" "}
            <a
              href={siteConfig.phoneHref}
              className="font-semibold text-slate-900 underline"
            >
              {siteConfig.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <BlogExplorer />
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
