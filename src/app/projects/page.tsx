"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, MapPin, Calendar, Filter, AlertTriangle } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { assetPath } from "@/lib/paths";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

const ITEMS_PER_PAGE = 4;

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [province, setProvince] = useState("All");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const provinces = useMemo(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.province)))],
    []
  );
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.programmeCategory)))],
    []
  );

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesQuery =
        query.trim() === "" ||
        `${p.title} ${p.district} ${p.community} ${p.description}`
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesProvince = province === "All" || p.province === province;
      const matchesCategory = category === "All" || p.programmeCategory === category;
      const matchesStatus = status === "All" || p.status === status;
      return matchesQuery && matchesProvince && matchesCategory && matchesStatus;
    });
  }, [query, province, category, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="bg-white">
      <section className="bg-[#003A68] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Our Impact", href: "/impact/" },
              { label: "Projects & Communities" },
            ]}
          />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Projects &amp; Communities Directory
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Searchable project registry by province, district, programme pillar, and implementation status.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Transparent Demo Notice */}
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-sm text-amber-950">
            <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Demonstration Records:</strong> The project entries below are clearly labelled sample records illustrating the searchable directory, filtering, and reporting capabilities. Official HFHZ project data would be populated via the CMS in production.
            </p>
          </div>

          {/* Filters */}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="project-search" className="block text-xs font-bold text-slate-700 mb-1">
                Search Projects
              </label>
              <div className="relative">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3" aria-hidden="true" />
                <input
                  id="project-search"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="District, community, keyword..."
                  className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="filter-province" className="block text-xs font-bold text-slate-700 mb-1">
                Province
              </label>
              <select
                id="filter-province"
                value={province}
                onChange={(e) => {
                  setProvince(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
              >
                {provinces.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-category" className="block text-xs font-bold text-slate-700 mb-1">
                Programme Category
              </label>
              <select
                id="filter-category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-status" className="block text-xs font-bold text-slate-700 mb-1">
                Project Status
              </label>
              <select
                id="filter-status"
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#005596] focus:outline-none"
              >
                {["All", "Ongoing", "Completed", "Planned"].map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <Filter className="h-4 w-4 text-[#005596]" aria-hidden="true" />
              Showing <strong>{paginated.length}</strong> of <strong>{filtered.length}</strong> projects
            </span>
            {(query || province !== "All" || category !== "All" || status !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setProvince("All");
                  setCategory("All");
                  setStatus("All");
                  setPage(1);
                }}
                className="text-xs font-bold text-[#005596] hover:underline"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Results Grid */}
          {paginated.length === 0 ? (
            <div className="rounded-xl border border-slate-200 p-10 text-center text-slate-600">
              No projects match your selected filters. Try resetting filters above.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paginated.map((project) => (
                <article
                  key={project.id}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col"
                >
                  <div className="relative h-52 bg-slate-200">
                    <img
                      src={assetPath(project.image)}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="rounded-md bg-[#003A68] px-2.5 py-1 text-xs font-bold text-white">
                        {project.status}
                      </span>
                      <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
                        Demo Sample
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#005596]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {project.community}, {project.district} &middot; {project.province}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {project.startDate} to {project.endDate}
                        </span>
                      </div>
                      <h2 className="text-xl font-extrabold text-slate-900">{project.title}</h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>
                      <ul className="text-xs text-slate-600 list-disc pl-4 space-y-1 pt-1">
                        {project.outcomes.map((o) => (
                          <li key={o}>{o}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex gap-4">
                        {project.impactIndicators.map((ind) => (
                          <div key={ind.label}>
                            <div className="text-xs text-slate-500">{ind.label}</div>
                            <div className="text-sm font-extrabold text-[#005596]">{ind.value}</div>
                          </div>
                        ))}
                      </div>
                      <Link
                        href={`/programmes/${project.programmeSlug}/`}
                        className="text-xs font-bold text-[#F37021] hover:underline"
                      >
                        View Programme →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav aria-label="Projects pagination" className="flex items-center justify-center gap-2 pt-4">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  aria-current={num === currentPage ? "page" : undefined}
                  className={`rounded-lg px-3.5 py-2 text-sm font-bold ${
                    num === currentPage
                      ? "bg-[#005596] text-white"
                      : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}
