"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  HeartHandshake,
  Building2,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";
import { MAIN_NAVIGATION, SITE_CONFIG } from "@/data/site";
import { PROGRAMMES } from "@/data/programmes";
import { PROJECTS } from "@/data/projects";
import { NEWS_ARTICLES } from "@/data/news";
import { RESOURCES } from "@/data/resources";
import { assetPath } from "@/lib/paths";

interface SearchResult {
  title: string;
  category: string;
  href: string;
}

export function Header() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
    setSearchOpen(false);
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  const searchResults: SearchResult[] = searchQuery.trim().length < 2
    ? []
    : [
        ...PROGRAMMES.filter((p) =>
          `${p.title} ${p.summary}`.toLowerCase().includes(searchQuery.toLowerCase())
        ).map((p) => ({
          title: p.title,
          category: "Programme",
          href: `/programmes/${p.slug}/`,
        })),
        ...PROJECTS.filter((p) =>
          `${p.title} ${p.district} ${p.province} ${p.community}`
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
        ).map((p) => ({
          title: p.title,
          category: `Project (${p.district})`,
          href: `/projects/`,
        })),
        ...NEWS_ARTICLES.filter((n) =>
          `${n.title} ${n.excerpt}`.toLowerCase().includes(searchQuery.toLowerCase())
        ).map((n) => ({
          title: n.title,
          category: n.category,
          href: `/news/${n.slug}/`,
        })),
        ...RESOURCES.filter((r) =>
          `${r.title} ${r.description}`.toLowerCase().includes(searchQuery.toLowerCase())
        ).map((r) => ({
          title: r.title,
          category: r.category,
          href: `/resources/`,
        })),
      ].slice(0, 8);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-xs">
      {/* Skip to content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[60] focus:rounded-md focus:bg-[#005596] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Top utility bar */}
      <div className="bg-[#003A68] text-slate-100 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-slate-200">
            <span className="font-semibold text-[#00AEEF]">Concept Demonstration:</span>{" "}
            Independent digital transformation prototype for Habitat for Humanity Zambia
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/"
              className="inline-flex items-center gap-1.5 text-slate-100 hover:text-[#00AEEF] font-medium transition-colors"
            >
              <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CMS Demo</span>
            </Link>
            <a
              href={SITE_CONFIG.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-block text-slate-300 hover:text-white transition-colors"
            >
              Official Site ↗
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="shrink-0 flex items-center" aria-label="Habitat for Humanity Zambia Home">
            <img
              src={assetPath("/branding/hfhz-logo.svg")}
              alt="Habitat for Humanity Zambia"
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
            {MAIN_NAVIGATION.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href.replace(/\/$/, ""));

              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-[#005596] bg-sky-50"
                        : "text-slate-700 hover:text-[#005596] hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                      isActive || isOpen
                        ? "text-[#005596] bg-sky-50"
                        : "text-slate-700 hover:text-[#005596] hover:bg-slate-50"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-1 w-72 z-50">
                      <div className="rounded-xl bg-white border border-slate-200 shadow-xl p-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block rounded-lg px-3.5 py-2.5 hover:bg-sky-50/80 transition-colors group"
                          >
                            <div className="text-sm font-semibold text-slate-900 group-hover:text-[#005596]">
                              {child.label}
                            </div>
                            {child.description && (
                              <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                {child.description}
                              </div>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              className="p-2.5 rounded-lg text-slate-600 hover:text-[#005596] hover:bg-slate-100 transition-colors"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link
              href="/get-involved/#partnerships"
              className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-[#005596] px-3.5 py-2 text-sm font-semibold text-[#005596] hover:bg-sky-50 transition-colors"
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              <span>Partner With Us</span>
            </Link>

            <Link
              href="/donate/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F37021] px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#d95e15] transition-colors"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>Donate</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-2">
            {MAIN_NAVIGATION.map((item) => (
              <div key={item.label} className="border-b border-slate-100 pb-2">
                <Link
                  href={item.href}
                  className="block py-2 text-base font-bold text-slate-900 hover:text-[#005596]"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-3 space-y-1 mt-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block py-1.5 text-sm text-slate-600 hover:text-[#005596]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <Link
                href="/get-involved/#partnerships"
                className="w-full text-center rounded-lg border border-[#005596] px-4 py-2.5 text-sm font-semibold text-[#005596]"
              >
                Partner With Us
              </Link>
              <Link
                href="/admin/"
                className="w-full text-center rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-800"
              >
                Open CMS Dashboard Demo
              </Link>
            </div>
          </nav>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
          className="fixed inset-0 z-[70] bg-slate-900/60 flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
              <Search className="h-5 w-5 text-slate-400" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programmes, Lusaka, WASH, projects, news, resources..."
                className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                aria-label="Search query"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-3">
              {searchQuery.trim().length < 2 ? (
                <p className="p-4 text-sm text-slate-500">
                  Type at least 2 characters to search across Habitat for Humanity Zambia programmes, projects, news, and resources.
                </p>
              ) : searchResults.length === 0 ? (
                <p className="p-4 text-sm text-slate-500">
                  No results found for &ldquo;{searchQuery}&rdquo;. Try searching for &ldquo;WASH&rdquo;, &ldquo;housing&rdquo;, &ldquo;Lusaka&rdquo;, or &ldquo;land&rdquo;.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {searchResults.map((res, idx) => (
                    <li key={`${res.href}-${idx}`}>
                      <Link
                        href={res.href}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-4 rounded-lg px-3.5 py-3 hover:bg-sky-50 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-semibold text-slate-900">{res.title}</div>
                          <div className="text-xs text-[#005596] font-medium mt-0.5">{res.category}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
