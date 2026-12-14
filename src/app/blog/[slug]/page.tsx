import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Phone,
  MessageCircle,
  Clock,
  Calendar,
  User,
  Check,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { getServiceBySlug } from "@/data/services";
import { buildArticleJsonLd } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EmergencyBanner } from "@/components/EmergencyBanner";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: { absolute: post.seoTitle },
    description: post.seoDescription,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.seoTitle,
      description: post.seoDescription,
      url: `${siteConfig.url}/blog/${post.slug}`,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedService = getServiceBySlug(post.relatedServiceSlug);
  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={buildArticleJsonLd(post)} />

      <article className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-orange-600 mb-6 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to all guides</span>
          </Link>

          <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            {post.category}
          </p>

          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold leading-tight text-slate-900">
            {post.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 pb-6 border-b border-slate-200 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-slate-400" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {post.readTime}
            </span>
          </div>

          {/* Article Body */}
          <div className="mt-8 space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {sec.heading}
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">
                  {sec.body}
                </p>
                {sec.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                      >
                        <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Inline Related Service Box */}
          {relatedService && (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                  24×7 Related Service
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-900">
                  {relatedService.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {relatedService.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition"
                >
                  <Phone className="h-4 w-4 fill-current" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.getWhatsAppUrl(
                    relatedService.whatsappPrefill
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Help</span>
                </a>
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white hover:border-slate-400 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 transition"
                >
                  <span>Service Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* More Articles */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
              More Highway Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherPosts.map((op) => (
                <Link
                  key={op.slug}
                  href={`/blog/${op.slug}`}
                  className="rounded-xl border border-slate-200 bg-white hover:border-orange-500 p-4 transition"
                >
                  <p className="text-[11px] font-semibold text-orange-600">
                    {op.category}
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 leading-snug">
                    {op.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <EmergencyBanner />
    </>
  );
}
