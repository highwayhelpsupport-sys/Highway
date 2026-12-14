"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { blogPosts } from "@/data/blog";

const categories = [
  "All",
  "Highway Safety",
  "Towing & EVs",
  "Battery & Electrical",
  "Monsoon & Tyres",
] as const;

export function BlogExplorer() {
  const [selected, setSelected] = useState<string>("All");

  const filtered =
    selected === "All"
      ? blogPosts
      : blogPosts.filter((p) => p.category === selected);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                active
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 hover:border-slate-300 hover:shadow-md transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600">
                  <BookOpen className="h-3.5 w-3.5" />
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition leading-snug">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">{post.publishedAt}</span>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-slate-900 group-hover:text-orange-600 transition"
              >
                <span>Read guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
