"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Navigation, ArrowUpRight, Clock } from "lucide-react";
import { highwayLocations, cityLocations } from "@/data/locations";

export function CoverageExplorer() {
  const [tab, setTab] = useState<"highway" | "city">("highway");
  const list = tab === "highway" ? highwayLocations : cityLocations;

  return (
    <div>
      {/* Toggle Pills */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
        <button
          type="button"
          onClick={() => setTab("highway")}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold transition cursor-pointer ${
            tab === "highway"
              ? "bg-gradient-to-r from-[#e6172a] to-[#ff6b00] text-white shadow-lg"
              : "bg-white text-[#0a182e] border border-slate-200 hover:border-[#ff6b00]"
          }`}
        >
          <Navigation className="h-4 w-4" />
          <span>National Highways &amp; Expressways ({highwayLocations.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setTab("city")}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold transition cursor-pointer ${
            tab === "city"
              ? "bg-[#0a182e] text-[#ffc20e] shadow-lg"
              : "bg-white text-[#0a182e] border border-slate-200 hover:border-[#0a182e]"
          }`}
        >
          <MapPin className="h-4 w-4" />
          <span>Major Indian Cities ({cityLocations.length})</span>
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {list.map((loc) => (
          <Link
            key={loc.slug}
            href={`/locations/${loc.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-[#e5dcc9] bg-[#fcfaf5] p-5 hover:border-[#ff6b00] hover:bg-white hover:shadow-xl transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  24×7 Active
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                  <Clock className="h-3 w-3 text-[#ff6b00]" />
                  {loc.eta}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-[#0a182e] group-hover:text-[#e6172a] transition">
                {loc.shortName}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500 line-clamp-1">
                {loc.stateOrCorridor}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {loc.landmarks.slice(0, 2).map((lm) => (
                  <span
                    key={lm}
                    className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                  >
                    {lm}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#e5dcc9]/70 flex items-center justify-between text-xs font-extrabold text-[#0a182e] group-hover:text-[#e6172a]">
              <span>View Local Dispatch Details</span>
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
