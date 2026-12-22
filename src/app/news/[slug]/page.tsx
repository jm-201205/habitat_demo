import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Calendar, Clock, User, ArrowLeft, Share2 } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/news";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/paths";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function generateStaticParams() {
  return NEWS_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "News article",
      path: "/news/",
    });
  }
  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/news/${article.slug}/`,
    image: article.image,
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    notFound();
  }

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);
  const shareUrl = `${SITE_CONFIG.demoBaseUrl}/news/${article.slug}/`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
  };

  return (
    <article className="bg-white py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: "News & Stories", href: "/news/" },
            { label: article.title },
          ]}
        />

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-md bg-sky-50 px-2.5 py-1 font-bold text-[#005596]">
              {article.category}
            </span>
            {article.isDemoContent && (
              <span className="rounded-md bg-amber-100 px-2.5 py-1 font-bold text-amber-900">
                Demonstration Article
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-[#005596]" aria-hidden="true" />
              {article.author} ({article.authorRole})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#005596]" aria-hidden="true" />
              {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#005596]" aria-hidden="true" />
              {article.readingTime}
            </span>
          </div>
        </header>

        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
          <img
            src={assetPath(article.image)}
            alt={article.imageAlt}
            className="w-full h-72 sm:h-96 object-cover"
          />
        </div>

        <div className="space-y-5 text-base text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">{article.excerpt}</p>
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Social Share */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <Share2 className="h-4 w-4 text-[#005596]" aria-hidden="true" />
            <span>Share this article</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              LinkedIn
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              X (Twitter)
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Facebook
            </a>
          </div>
        </div>

        {/* Related Articles */}
        <div className="pt-8 border-t border-slate-200 space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900">Related Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}/`}
                className="rounded-xl border border-slate-200 p-5 hover:border-[#005596] transition-colors space-y-2"
              >
                <div className="text-xs font-bold text-[#005596]">{item.category}</div>
                <div className="text-base font-extrabold text-slate-900">{item.title}</div>
                <div className="text-xs text-slate-500">{item.publishedAt}</div>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <Link
            href="/news/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#005596] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all news</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
