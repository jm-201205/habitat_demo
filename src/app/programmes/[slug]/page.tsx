import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  CheckCircle2,
  MapPin,
  ArrowRight,
  FileText,
  Newspaper,
  Building2,
} from "lucide-react";
import { PROGRAMMES } from "@/data/programmes";
import { NEWS_ARTICLES } from "@/data/news";
import { RESOURCES } from "@/data/resources";
import { buildPageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/paths";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function generateStaticParams() {
  return PROGRAMMES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const programme = PROGRAMMES.find((p) => p.slug === slug);
  if (!programme) {
    return buildPageMetadata({
      title: "Programme Not Found",
      description: "Programme details",
      path: "/our-work/",
    });
  }
  return buildPageMetadata({
    title: programme.title,
    description: programme.summary,
    path: `/programmes/${programme.slug}/`,
    image: programme.heroImage,
  });
}

export default async function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programme = PROGRAMMES.find((p) => p.slug === slug);
  if (!programme) {
    notFound();
  }

  const relatedNews = NEWS_ARTICLES.filter((n) =>
    programme.relatedNewsSlugs.includes(n.slug)
  );
  const relatedResources = RESOURCES.filter((r) =>
    programme.relatedResourceIds.includes(r.id)
  );

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative bg-[#002847] text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={assetPath(programme.heroImage)}
            alt={programme.heroAlt}
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#002847]/95 via-[#003A68]/85 to-[#002847]/60" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Our Work", href: "/our-work/" },
              { label: programme.shortTitle },
            ]}
          />
          <span className="inline-block rounded-md bg-[#00AEEF] px-3 py-1 text-xs font-extrabold text-slate-950">
            {programme.category}
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            {programme.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {programme.summary}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            {/* Problem Addressed */}
            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-slate-900">Challenge Addressed</h2>
              <p className="text-slate-600 leading-relaxed">{programme.problemAddressed}</p>
            </div>

            {/* Objectives & Approach */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 space-y-3">
                <h2 className="text-lg font-extrabold text-slate-900">Programme Objectives</h2>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {programme.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#005596] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 space-y-3">
                <h2 className="text-lg font-extrabold text-slate-900">Implementation Approach</h2>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {programme.implementationApproach.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#F37021] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Key Activities & Results */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-3">Key Project Activities</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {programme.keyActivities.map((act) => (
                    <div
                      key={act}
                      className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-800 bg-white"
                    >
                      {act}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-3">Results &amp; Community Impact</h2>
                <ul className="space-y-2 text-slate-600 list-disc pl-5">
                  {programme.resultsAndImpact.map((res) => (
                    <li key={res}>{res}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Gallery */}
            {programme.gallery.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-extrabold text-slate-900">Field Photography</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {programme.gallery.map((photo, idx) => (
                    <figure key={idx} className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                      <img
                        src={assetPath(photo.src)}
                        alt={photo.alt}
                        className="h-52 w-full object-cover"
                      />
                      <figcaption className="p-3 text-xs text-slate-600">{photo.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-6 space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#005596]">
                Target Communities
              </h2>
              <div className="flex flex-wrap gap-2">
                {programme.targetCommunities.map((loc) => (
                  <span
                    key={loc}
                    className="inline-flex items-center gap-1 rounded-md bg-white border border-sky-200 px-2.5 py-1 text-xs font-semibold text-slate-800"
                  >
                    <MapPin className="h-3 w-3 text-[#005596]" aria-hidden="true" />
                    {loc}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-600 pt-2">
                <strong>Indicator:</strong> {programme.impactIndicator}
              </p>
            </div>

            <div className="rounded-xl bg-[#003A68] text-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#00AEEF] text-xs font-bold uppercase">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Partnership Opportunities</span>
              </div>
              <h3 className="text-lg font-extrabold">Support {programme.shortTitle}</h3>
              <p className="text-sm text-slate-200">
                Corporate partners, foundations, and individual donors can co-fund builds, boreholes, or community training.
              </p>
              <div className="flex flex-col gap-2.5">
                <Link
                  href="/get-involved/#partnerships"
                  className="text-center rounded-lg bg-[#00AEEF] px-4 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-[#38c4f7]"
                >
                  Partner With Us
                </Link>
                <Link
                  href="/contact/"
                  className="text-center rounded-lg border border-white/30 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10"
                >
                  Programme Enquiry
                </Link>
              </div>
            </div>

            {relatedNews.length > 0 && (
              <div className="rounded-xl border border-slate-200 p-5 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                  <Newspaper className="h-4 w-4 text-[#005596]" aria-hidden="true" />
                  Related News
                </h3>
                {relatedNews.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/news/${n.slug}/`}
                    className="block rounded-lg bg-slate-50 p-3 hover:bg-sky-50 transition-colors"
                  >
                    <div className="text-sm font-bold text-slate-900">{n.title}</div>
                    <div className="text-xs text-slate-500 mt-1">{n.publishedAt}</div>
                  </Link>
                ))}
              </div>
            )}

            {relatedResources.length > 0 && (
              <div className="rounded-xl border border-slate-200 p-5 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-[#005596]" aria-hidden="true" />
                  Related Publications
                </h3>
                {relatedResources.map((r) => (
                  <Link
                    key={r.id}
                    href="/resources/"
                    className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 p-3 hover:bg-sky-50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-slate-800">{r.title}</span>
                    <ArrowRight className="h-4 w-4 text-[#005596] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
