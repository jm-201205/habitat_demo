"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, FileText, Download, ExternalLink, HelpCircle } from "lucide-react";
import { RESOURCES } from "@/data/resources";
import { assetPath } from "@/lib/paths";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

const RESOURCE_CATEGORIES = [
  "All",
  "Annual Reports",
  "Policies",
  "Project Reports",
  "Research Publications",
  "Newsletters",
] as const;

const GALLERY_ITEMS = [
  { src: "/images/hero-housing.jpg", caption: "Brick masonry home construction in Zambia (Wikimedia Commons CC)" },
  { src: "/images/wash-water.jpg", caption: "Community hand pump and borehole commissioning (Wikimedia Commons CC)" },
  { src: "/images/block-making.jpg", caption: "Local concrete block production for affordable housing (Wikimedia Commons CC)" },
  { src: "/images/construction-workers.jpg", caption: "Community housing construction team in Zambia (Wikimedia Commons CC)" },
];

const FAQS = [
  {
    q: "Is this the official Habitat for Humanity Zambia website?",
    a: "No. This is an independent digital transformation and website redevelopment demonstration prepared by Senior Software Engineer John Mfula. The official website is https://habitatforhumanityzambia.org/.",
  },
  {
    q: "How can organisations partner with Habitat for Humanity Zambia?",
    a: "Corporates, NGOs, government bodies, and development partners can submit a collaboration enquiry through our Get Involved / Partnership Enquiry page.",
  },
  {
    q: "Are online donations on this demonstration site real?",
    a: "No. The donation workflow on this static demonstration uses a clearly labelled simulated checkout and never collects real payment card details or processes real funds.",
  },
  {
    q: "How are beneficiary families selected for Vulnerable Group Housing?",
    a: "Habitat for Humanity Zambia works with local community leadership and vulnerability committees to identify households in greatest need, including elderly caregivers, widows, persons with disabilities, and orphans.",
  },
];

export default function ResourcesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return RESOURCES.filter((res) => {
      const matchesCat = category === "All" || res.category === category;
      const matchesQuery =
        query.trim() === "" ||
        `${res.title} ${res.description} ${res.category}`
          .toLowerCase()
          .includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="bg-white">
      <section className="bg-[#003A68] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Resources" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Reports, Policies &amp; Resource Centre
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Access organisational policies, programme briefs, official report portals, field photography, and frequently asked questions.
          </p>
        </div>
      </section>

      {/* Document Library */}
      <section className="py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {RESOURCE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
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
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documents..."
                aria-label="Search documents"
                className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((doc) => (
              <article
                key={doc.id}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-md bg-sky-50 px-2.5 py-1 font-bold text-[#005596]">
                      {doc.category}
                    </span>
                    <span className="text-slate-500 font-medium">
                      {doc.fileType} &middot; {doc.fileSize}
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 flex items-start gap-2 pt-1">
                    <FileText className="h-5 w-5 text-[#005596] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{doc.title}</span>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{doc.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Published: {doc.publishedDate}</span>
                  {doc.downloadUrl.startsWith("http") ? (
                    <a
                      href={doc.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-[#005596] hover:underline"
                    >
                      <span>Open Official Site</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={doc.downloadUrl}
                      className="inline-flex items-center gap-1.5 font-bold text-[#005596] hover:underline"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Summary</span>
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Media Gallery */}
      <section id="gallery" className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-900">Media Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY_ITEMS.map((item) => (
              <figure key={item.src} className="rounded-xl overflow-hidden bg-white border border-slate-200 shadow-xs">
                <img
                  src={assetPath(item.src)}
                  alt={item.caption}
                  className="h-44 w-full object-cover"
                />
                <figcaption className="p-3 text-xs text-slate-600">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-2 text-[#005596]">
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-2xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-slate-200 p-5 bg-slate-50">
                <h3 className="text-base font-extrabold text-slate-900">{faq.q}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
