"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs transition hover:border-[#ff6b00]/40"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
            >
              <span className="text-sm sm:text-base font-bold text-[#0a182e]">
                {item.question}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
                  isOpen
                    ? "bg-[#e6172a] text-white rotate-180"
                    : "bg-[#f5f0e6] text-[#0a182e]"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 bg-[#fcfaf5]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
