import Link from "next/link";
import { Phone, MessageCircle, Home } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center space-y-6">
      <span className="inline-block rounded-full bg-red-50 px-4 py-1.5 text-xs font-black text-[#e6172a]">
        404 · PAGE NOT FOUND
      </span>
      <h1 className="text-3xl sm:text-4xl font-black text-[#0a182e]">
        Looking for Immediate Highway Roadside Assistance?
      </h1>
      <p className="text-slate-600">
        That page isn&apos;t here—but our 24×7 Pan-India rescue desk is live right
        now on <strong>{siteConfig.phoneDisplay}</strong>.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#e6172a] to-[#ff6b00] px-6 py-3.5 text-sm font-black text-white shadow-lg"
        >
          <Phone className="h-4 w-4 fill-current" />
          <span>Call {siteConfig.phoneDisplay}</span>
        </a>
        <a
          href={siteConfig.getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#22c55e] px-6 py-3.5 text-sm font-extrabold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp SOS</span>
        </a>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-[#0a182e] hover:bg-slate-50"
        >
          <Home className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
