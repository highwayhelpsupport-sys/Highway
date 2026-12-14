"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Navigation, MapPin, ArrowRight, Clock } from "lucide-react";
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
      {/* Minimal Filter + Search Row */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setTab("highway")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
              tab === "highway"
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            }`}
          >
            <Navigation className="h-3.5 w-3.5 text-orange-500" />
            <span>Highways ({highwayLocations.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("city")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
              tab === "city"
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            }`}
          >
            <MapPin className="h-3.5 w-3.5 text-emerald-600" />
            <span>Cities ({cityLocations.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("all")}
            className={`rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
              tab === "all"
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            }`}
          >
            All ({locations.length})
          </button>
        </div>

        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search NH-48, Yamuna, Gurgaon..."
            aria-label="Search highways or cities"
            className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Minimal Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          No exact match for &ldquo;{query}&rdquo; — we cover{" "}
          <strong>500+ Indian cities &amp; highways</strong>. Call{" "}
          <strong className="text-orange-600">+91 76689 66708</strong> anytime.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-orange-500/60 hover:shadow-sm transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                    {loc.type === "highway" ? (
                      <Navigation className="h-3 w-3 text-orange-600" />
                    ) : (
                      <MapPin className="h-3 w-3 text-emerald-600" />
                    )}
                    {loc.type === "highway" ? "Highway" : "City"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                    <Clock className="h-3 w-3 text-slate-400" />
                    {loc.eta}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition">
                  {loc.shortName}
                </h3>
                <p className="mt-1 text-xs text-slate-500 line-clamp-1">
                  {loc.stateOrCorridor}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700 group-hover:text-orange-600">
                <span>View coverage</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
