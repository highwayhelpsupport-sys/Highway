import Link from "next/link";
import { Phone, MessageCircle, Home } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center space-y-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
        404 · Page Not Found
      </p>
      <h1 className="text-3xl font-extrabold text-slate-900">
        Need Immediate Roadside Help?
      </h1>
      <p className="text-sm sm:text-base text-slate-600">
        The page you requested doesn&apos;t exist, but our 24×7 helpline is open
        right now on <strong>{siteConfig.phoneDisplay}</strong>.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-3 text-sm font-semibold text-white transition"
        >
          <Phone className="h-4 w-4 fill-current" />
          <span>Call {siteConfig.phoneDisplay}</span>
        </a>
        <a
          href={siteConfig.getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
        >
          <Home className="h-4 w-4" />
          <span>Home</span>
        </Link>
      </div>
    </section>
  );
}
