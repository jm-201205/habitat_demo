"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/news";
import { assetPath } from "@/lib/paths";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

const CATEGORIES = ["All", "Latest News", "Events", "Community Stories", "Press Releases"] as const;
const PER_PAGE = 4;

export default function NewsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [page, setPage] = useState(1);

  const featured = NEWS_ARTICLES.find((a) => a.featured) ?? NEWS_ARTICLES[0];

  const filtered = useMemo(() => {
    return NEWS_ARTICLES.filter((article) => {
      const matchesCat = category === "All" || article.category === category;
      const matchesQuery =
        query.trim() === "" ||
        `${article.title} ${article.excerpt} ${article.category}`
          .toLowerCase()
          .includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  return (
    <div className="bg-white">
      <section className="bg-[#003A68] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "News & Stories" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            News, Events &amp; Press Releases
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Stay informed on community builds, WASH deployments, advocacy dialogues, and organisational announcements.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Featured Article */}
          {featured && (
            <article className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 grid grid-cols-1 lg:grid-cols-12 shadow-xs">
              <div className="lg:col-span-6 bg-slate-200">
                <img
                  src={assetPath(featured.image)}
                  alt={featured.imageAlt}
                  className="h-64 lg:h-full w-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-8 flex flex-col justify-center space-y-4">
                <div className="flex items-center gap-2 text-xs">
                  <span className="rounded-md bg-[#F37021] px-2.5 py-1 font-bold text-white">
                    Featured
                  </span>
                  <span className="font-bold text-[#005596]">{featured.category}</span>
                  <span className="text-slate-500">&middot; {featured.publishedAt}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {featured.excerpt}
                </p>
                <div>
                  <Link
                    href={`/news/${featured.slug}/`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#005596] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#003A68] transition-colors"
                  >
                    <span>Read Featured Article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-y border-slate-200 py-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setPage(1);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    category === cat
                      ? "bg-[#005596] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
              />
            </div>
          </div>

          {/* Articles Grid */}
          {paginated.length === 0 ? (
            <p className="text-center py-8 text-slate-600">
              No articles match your search or category filter.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paginated.map((article) => (
                <article
                  key={article.slug}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col"
                >
                  <div className="h-48 bg-slate-200">
                    <img
                      src={assetPath(article.image)}
                      alt={article.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-bold text-[#005596]">{article.category}</span>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            {article.publishedAt}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {article.readingTime}
                          </span>
                        </div>
                      </div>
                      <h3 className="mt-2 text-xl font-extrabold text-slate-900">{article.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
                    </div>
                    <Link
                      href={`/news/${article.slug}/`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#005596] hover:underline"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="News pagination" className="flex justify-center gap-2 pt-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-bold ${
                    num === currentPage
                      ? "bg-[#005596] text-white"
                      : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {num}
                </button>
              ))}
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}
