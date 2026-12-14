"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Navigation, MapPin, ArrowUpRight, Clock } from "lucide-react";
import { locations, highwayLocations, cityLocations } from "@/data/locations";

export function CoverageExplorer() {
  const [tab, setTab] = useState<"all" | "highway" | "city">("highway");
  const [query, setQuery] = useState("");

  const baseList =
    tab === "all"
      ? locations
      : tab === "highway"
      ? highwayLocations
      : cityLocations;

  const filtered = query.trim()
    ? baseList.filter((loc) => {
        const q = query.toLowerCase();
        return (
          loc.name.toLowerCase().includes(q) ||
          loc.shortName.toLowerCase().includes(q) ||
          loc.stateOrCorridor.toLowerCase().includes(q) ||
          loc.landmarks.some((l) => l.toLowerCase().includes(q))
        );
      })
    : baseList;

  return (
    <div className="space-y-6">
      {/* Unified Search + Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 rounded-3xl bg-white border border-slate-200 p-2.5 shadow-sm">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setTab("highway")}
            className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
              tab === "highway"
                ? "bg-[#0b0f17] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Navigation className="h-3.5 w-3.5 text-[#ff5a00]" />
            <span>Expressways &amp; NH ({highwayLocations.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("city")}
            className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
              tab === "city"
                ? "bg-[#0b0f17] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <MapPin className="h-3.5 w-3.5 text-[#10b981]" />
            <span>Major Cities ({cityLocations.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("all")}
            className={`rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
              tab === "all"
                ? "bg-[#0b0f17] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            All ({locations.length})
          </button>
        </div>

        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search NH-48, Yamuna, Gurgaon..."
            aria-label="Search highways or cities"
            className="w-full rounded-2xl bg-[#f4f6fa] pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#0b0f17] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ff5a00]/30"
          />
        </div>
      </div>

      {/* Corridor Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
          No exact corridor matched &ldquo;{query}&rdquo; — don&apos;t worry, we
          cover <strong>500+ Indian cities &amp; highways</strong>! Call{" "}
          <strong className="text-[#ff5a00]">+91 76689 66708</strong> for
          immediate dispatch anywhere in India.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff5a00]/50 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      loc.type === "highway"
                        ? "bg-[#ff5a00]/10 text-[#ff5a00]"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        loc.type === "highway"
                          ? "bg-[#ff5a00]"
                          : "bg-emerald-500"
                      }`}
                    />
                    {loc.type === "highway" ? "Highway" : "Metro"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                    <Clock className="h-3 w-3 text-[#ff5a00]" />
                    {loc.eta}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#0b0f17] group-hover:text-[#ff5a00] transition">
                  {loc.shortName}
                </h3>
                <p className="mt-1 text-xs text-slate-500 line-clamp-1">
                  {loc.stateOrCorridor}
                </p>

                <div className="mt-3 flex flex-wrap gap-1">
                  {loc.landmarks.slice(0, 2).map((lm) => (
                    <span
                      key={lm}
                      className="rounded-lg bg-[#f4f6fa] px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                    >
                      {lm}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0b0f17] group-hover:text-[#ff5a00]">
                <span>Local Dispatch Desk</span>
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
