"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  Layers,
  FolderKanban,
  BarChart3,
  Newspaper,
  Heart,
  Image as ImageIcon,
  FileArchive,
  CalendarDays,
  Users,
  Building2,
  HandCoins,
  Mail,
  ShieldAlert,
  Search,
  Globe,
  History,
  Plus,
  Trash2,
  Eye,
  CheckCircle2,
  Edit3,
  Upload,
} from "lucide-react";
import { PROGRAMMES } from "@/data/programmes";
import { PROJECTS } from "@/data/projects";
import { NEWS_ARTICLES } from "@/data/news";
import { IMPACT_STORIES } from "@/data/stories";
import { RESOURCES } from "@/data/resources";
import { useDemoStats } from "@/hooks/useDemoStats";
import {
  INITIAL_CMS_PAGES,
  INITIAL_CMS_EVENTS,
  INITIAL_CMS_USERS,
  INITIAL_AUDIT_LOGS,
  DEMO_VOLUNTEER_ENQUIRIES,
  DEMO_PARTNERSHIP_ENQUIRIES,
  DEMO_DONATIONS,
  DEMO_SUBSCRIBERS,
  CmsAuditLog,
} from "@/data/cmsDemoData";
import { NewsArticle } from "@/types";
import { assetPath } from "@/lib/paths";

type CmsModuleId =
  | "overview"
  | "pages"
  | "programmes"
  | "projects"
  | "statistics"
  | "news"
  | "stories"
  | "media"
  | "resources"
  | "events"
  | "volunteers"
  | "partnerships"
  | "donations"
  | "subscribers"
  | "users"
  | "seo"
  | "settings"
  | "audit";

const MODULES: { id: CmsModuleId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "1. Overview Dashboard", icon: LayoutDashboard },
  { id: "pages", label: "2. Website Pages", icon: FileText },
  { id: "programmes", label: "3. Programmes", icon: Layers },
  { id: "projects", label: "4. Projects", icon: FolderKanban },
  { id: "statistics", label: "5. Impact Statistics", icon: BarChart3 },
  { id: "news", label: "6. News & Articles", icon: Newspaper },
  { id: "stories", label: "7. Success Stories", icon: Heart },
  { id: "media", label: "8. Media Library", icon: ImageIcon },
  { id: "resources", label: "9. Reports & Documents", icon: FileArchive },
  { id: "events", label: "10. Events", icon: CalendarDays },
  { id: "volunteers", label: "11. Volunteer Enquiries", icon: Users },
  { id: "partnerships", label: "12. Partnership Enquiries", icon: Building2 },
  { id: "donations", label: "13. Donation Records", icon: HandCoins },
  { id: "subscribers", label: "14. Newsletter Subscribers", icon: Mail },
  { id: "users", label: "15. User Management", icon: Users },
  { id: "seo", label: "16. SEO Management", icon: Globe },
  { id: "settings", label: "17. Website Settings", icon: Search },
  { id: "audit", label: "18. Audit Logs", icon: History },
];

export default function AdminCmsPage() {
  const [activeModule, setActiveModule] = useState<CmsModuleId>("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeRole, setActiveRole] = useState("Super Admin (Demo)");

  // Interactive Statistics State
  const [stats, updateDemoStats] = useDemoStats();
  const [editingStatId, setEditingStatId] = useState<string | null>(null);
  const [statValueDraft, setStatValueDraft] = useState("");

  // Interactive News State
  const [newsList, setNewsList] = useState<NewsArticle[]>(NEWS_ARTICLES);
  const [newArticleTitle, setNewArticleTitle] = useState("");
  const [newArticleCategory, setNewArticleCategory] = useState<NewsArticle["category"]>("Latest News");
  const [previewArticle, setPreviewArticle] = useState<NewsArticle | null>(null);

  // Interactive Audit Log
  const [auditLogs, setAuditLogs] = useState<CmsAuditLog[]>(INITIAL_AUDIT_LOGS);

  // Media Upload Preview
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string>("");

  // SEO & Settings state
  const [seoTitleSuffix, setSeoTitleSuffix] = useState("| Habitat for Humanity Zambia");
  const [siteNotice, setSiteNotice] = useState("Serving Zambian Communities Since 1984");
  const [toast, setToast] = useState("");

  function notify(msg: string, action?: string, target?: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
    if (action && target) {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
          actor: activeRole,
          role: activeRole,
          action,
          target,
        },
        ...prev,
      ]);
    }
  }

  function saveStatistic(id: string) {
    const updated = stats.map((s) =>
      s.id === id ? { ...s, value: statValueDraft || s.value, updatedAt: new Date().toISOString().slice(0, 10) } : s
    );
    updateDemoStats(updated);
    setEditingStatId(null);
    notify("Impact statistic updated in browser demo storage.", "Updated statistic", id);
  }

  function handleCreateArticle(e: React.FormEvent) {
    e.preventDefault();
    if (!newArticleTitle.trim()) return;
    const slug = newArticleTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const created: NewsArticle = {
      slug: `${slug}-${Date.now()}`,
      title: newArticleTitle.trim(),
      category: newArticleCategory,
      excerpt: "Draft article created inside the interactive CMS demonstration.",
      content: ["Draft content created in CMS demonstration mode."],
      author: activeRole,
      authorRole: "CMS Demo User",
      publishedAt: new Date().toISOString().slice(0, 10),
      readingTime: "2 min read",
      featured: false,
      image: "/images/hero-housing.jpg",
      imageAlt: "Habitat for Humanity Zambia community",
      status: "draft",
      isDemoContent: true,
    };
    setNewsList((prev) => [created, ...prev]);
    setNewArticleTitle("");
    notify("Created new draft article.", "Created draft article", created.title);
  }

  function toggleArticleStatus(slug: string) {
    setNewsList((prev) =>
      prev.map((a) =>
        a.slug === slug ? { ...a, status: a.status === "published" ? "draft" : "published" } : a
      )
    );
    notify("Toggled publish status.", "Changed publish status", slug);
  }

  function deleteArticle(slug: string) {
    setNewsList((prev) => prev.filter((a) => a.slug !== slug));
    notify("Removed article from demo list.", "Deleted article", slug);
  }

  return (
    <div className="bg-slate-100 min-h-screen">
      {/* Critical Security & Demo Distinction Banner */}
      <div className="bg-amber-950 text-amber-100 px-4 py-3 text-xs sm:text-sm border-b border-amber-800">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-start sm:items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>
              <strong>Frontend CMS Demonstration Only:</strong> Authentication, database persistence, and RBAC enforcement require server-side infrastructure in production. Changes here are browser-local only.
            </span>
          </div>
          <Link href="/" className="shrink-0 font-bold text-white underline hover:text-[#00AEEF]">
            ← Back to Public Site
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Navigation (18 Modules) */}
        <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs h-fit">
          <div className="px-3 pb-3 mb-3 border-b border-slate-200">
            <p className="text-xs font-bold uppercase tracking-wider text-[#005596]">HFHZ CMS Portal</p>
            <p className="text-sm font-extrabold text-slate-900 mt-0.5">18-Module Admin Demo</p>
            <label htmlFor="demo-role-select" className="block text-[11px] text-slate-500 mt-2">
              Simulated Role View:
            </label>
            <select
              id="demo-role-select"
              value={activeRole}
              onChange={(e) => setActiveRole(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-2 py-1.5 text-xs font-semibold text-slate-800"
            >
              <option>Super Admin (Demo)</option>
              <option>Communications Editor (Demo)</option>
              <option>Programme M&amp;E Officer (Demo)</option>
              <option>Finance Reviewer (Demo)</option>
            </select>
          </div>

          <nav aria-label="CMS modules" className="space-y-1 max-h-[65vh] overflow-y-auto pr-1">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              const active = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    setActiveModule(mod.id);
                    setSearchTerm("");
                  }}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#005596] text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <section className="lg:col-span-9 space-y-6">
          {toast && (
            <div role="status" className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{toast}</span>
            </div>
          )}

          {/* Top Search & Module Header */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {MODULES.find((m) => m.id === activeModule)?.label}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Active Role: <span className="font-semibold text-[#005596]">{activeRole}</span>
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter table..."
                aria-label="Filter active table"
                className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-xs text-slate-900"
              />
            </div>
          </div>

          {/* MODULE: OVERVIEW */}
          {activeModule === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Active Programmes", value: PROGRAMMES.length, sub: "All published" },
                  { label: "Demo Projects", value: PROJECTS.length, sub: "3 Provinces" },
                  { label: "News & Events", value: newsList.length, sub: "Draft & Published" },
                  { label: "Audit Events", value: auditLogs.length, sub: "Session tracked" },
                ].map((card) => (
                  <div key={card.label} className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs">
                    <p className="text-xs font-bold text-slate-500 uppercase">{card.label}</p>
                    <p className="text-3xl font-extrabold text-[#005596] mt-1">{card.value}</p>
                    <p className="text-xs text-slate-500 mt-1">{card.sub}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
                <h2 className="text-lg font-extrabold text-slate-900">Content Publishing Workflow</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Select any of the 18 modules on the left to test editing impact statistics (persisted locally to the homepage), creating/publishing/previewing news articles, uploading media previews, reviewing simulated enquiries, and inspecting audit logs.
                </p>
              </div>
            </div>
          )}

          {/* MODULE: PAGES */}
          {activeModule === "pages" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Page Title</th>
                    <th className="p-4">Route</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Last Edited</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {INITIAL_CMS_PAGES.filter((p) =>
                    p.title.toLowerCase().includes(searchTerm.toLowerCase())
                  ).map((pg) => (
                    <tr key={pg.id}>
                      <td className="p-4 font-bold text-slate-900">{pg.title}</td>
                      <td className="p-4 font-mono text-xs text-slate-600">{pg.slug}</td>
                      <td className="p-4">
                        <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                          {pg.status}
                        </span>
                      </td>
                      <td className="p-4 text-xs text-slate-500">{pg.updatedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODULE: PROGRAMMES */}
          {activeModule === "programmes" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Programme</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PROGRAMMES.filter((p) =>
                    p.title.toLowerCase().includes(searchTerm.toLowerCase())
                  ).map((p) => (
                    <tr key={p.slug}>
                      <td className="p-4 font-bold text-slate-900">{p.title}</td>
                      <td className="p-4 text-xs text-slate-600">{p.category}</td>
                      <td className="p-4">
                        <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                          {p.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <Link href={`/programmes/${p.slug}/`} className="text-xs font-bold text-[#005596] hover:underline">
                          View Live Page
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODULE: PROJECTS */}
          {activeModule === "projects" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Project</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PROJECTS.filter((p) =>
                    p.title.toLowerCase().includes(searchTerm.toLowerCase())
                  ).map((pr) => (
                    <tr key={pr.id}>
                      <td className="p-4 font-bold text-slate-900">{pr.title}</td>
                      <td className="p-4 text-xs text-slate-600">{pr.district}, {pr.province}</td>
                      <td className="p-4 text-xs font-bold text-[#005596]">{pr.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODULE: IMPACT STATISTICS (EDITABLE) */}
          {activeModule === "statistics" && (
            <div className="space-y-4">
              <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 text-xs text-slate-700">
                Edit any statistic value below and click <strong>Save</strong>. Changes are stored in your browser and reflected immediately on the public Homepage and Impact page.
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stats.map((st) => (
                  <div key={st.id} className="rounded-xl bg-white border border-slate-200 p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-extrabold text-slate-900">{st.label}</p>
                        <p className="text-xs text-slate-500">{st.sourceLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingStatId(st.id);
                          setStatValueDraft(st.value);
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>
                    {editingStatId === st.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={statValueDraft}
                          onChange={(e) => setStatValueDraft(e.target.value)}
                          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-bold text-slate-900 w-36"
                          aria-label={`Edit value for ${st.label}`}
                        />
                        <button
                          type="button"
                          onClick={() => saveStatistic(st.id)}
                          className="rounded-md bg-[#005596] px-3 py-1.5 text-xs font-bold text-white"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingStatId(null)}
                          className="text-xs text-slate-500 px-2"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <p className="text-2xl font-extrabold text-[#005596]">{st.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MODULE: NEWS & ARTICLES (CREATE, PUBLISH/DRAFT, PREVIEW, DELETE) */}
          {activeModule === "news" && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateArticle}
                className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row gap-3 items-end"
              >
                <div className="flex-1 w-full">
                  <label htmlFor="new-art-title" className="block text-xs font-bold text-slate-700 mb-1">
                    New Article Title (Draft)
                  </label>
                  <input
                    id="new-art-title"
                    type="text"
                    value={newArticleTitle}
                    onChange={(e) => setNewArticleTitle(e.target.value)}
                    placeholder="Enter headline..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor="new-art-cat" className="block text-xs font-bold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    id="new-art-cat"
                    value={newArticleCategory}
                    onChange={(e) => setNewArticleCategory(e.target.value as NewsArticle["category"])}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  >
                    <option>Latest News</option>
                    <option>Events</option>
                    <option>Community Stories</option>
                    <option>Press Releases</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#005596] px-4 py-2 text-sm font-bold text-white hover:bg-[#003A68]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Create Draft</span>
                </button>
              </form>

              <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="p-4">Title</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {newsList
                      .filter((n) => n.title.toLowerCase().includes(searchTerm.toLowerCase()))
                      .map((n) => (
                        <tr key={n.slug}>
                          <td className="p-4 font-bold text-slate-900">{n.title}</td>
                          <td className="p-4 text-xs text-slate-600">{n.category}</td>
                          <td className="p-4">
                            <button
                              type="button"
                              onClick={() => toggleArticleStatus(n.slug)}
                              className={`rounded px-2.5 py-1 text-xs font-bold ${
                                n.status === "published"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-amber-100 text-amber-900"
                              }`}
                            >
                              {n.status} (toggle)
                            </button>
                          </td>
                          <td className="p-4 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setPreviewArticle(n)}
                              className="p-1.5 rounded hover:bg-slate-100 text-slate-600"
                              aria-label={`Preview ${n.title}`}
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteArticle(n.slug)}
                              className="p-1.5 rounded hover:bg-red-50 text-red-600"
                              aria-label={`Delete ${n.title}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              {previewArticle && (
                <div className="rounded-xl bg-white border-2 border-[#005596] p-6 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-[#005596]">Article Preview</span>
                    <button
                      type="button"
                      onClick={() => setPreviewArticle(null)}
                      className="text-xs font-bold text-slate-500 hover:text-slate-900"
                    >
                      Close Preview
                    </button>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900">{previewArticle.title}</h3>
                  <p className="text-sm text-slate-600">{previewArticle.excerpt}</p>
                </div>
              )}
            </div>
          )}

          {/* MODULE: STORIES */}
          {activeModule === "stories" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {IMPACT_STORIES.map((s) => (
                <div key={s.slug} className="rounded-xl bg-white border border-slate-200 p-5 space-y-2">
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                    Demo Content
                  </span>
                  <h3 className="font-extrabold text-slate-900">{s.title}</h3>
                  <p className="text-xs text-slate-500">{s.personOrGroup} &middot; {s.location}</p>
                </div>
              ))}
            </div>
          )}

          {/* MODULE: MEDIA LIBRARY */}
          {activeModule === "media" && (
            <div className="space-y-6">
              <div className="rounded-xl bg-white border border-dashed border-slate-300 p-6 text-center space-y-3">
                <Upload className="h-8 w-8 text-[#005596] mx-auto" aria-hidden="true" />
                <p className="text-sm font-bold text-slate-900">
                  Simulated Media Upload (Client-Side Preview Only)
                </p>
                <p className="text-xs text-slate-500">
                  In production, uploads enforce MIME/size validation, EXIF stripping, and object storage.
                </p>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setUploadedName(file.name);
                      setUploadedPreview(URL.createObjectURL(file));
                      notify(`Previewed ${file.name} locally.`, "Previewed media upload", file.name);
                    }
                  }}
                  className="text-xs text-slate-600"
                />
                {uploadedPreview && (
                  <div className="pt-3">
                    <img src={uploadedPreview} alt={uploadedName} className="h-40 mx-auto rounded-lg object-cover" />
                    <p className="text-xs text-slate-600 mt-1">{uploadedName}</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {["/images/hero-housing.jpg", "/images/wash-water.jpg", "/images/block-making.jpg", "/images/construction-workers.jpg"].map(
                  (src) => (
                    <div key={src} className="rounded-xl overflow-hidden bg-white border border-slate-200">
                      <img src={assetPath(src)} alt={src} className="h-32 w-full object-cover" />
                      <div className="p-2 text-[11px] font-mono text-slate-600 truncate">{src}</div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {/* MODULE: RESOURCES */}
          {activeModule === "resources" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Document</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {RESOURCES.map((r) => (
                    <tr key={r.id}>
                      <td className="p-4 font-bold text-slate-900">{r.title}</td>
                      <td className="p-4 text-xs text-slate-600">{r.category}</td>
                      <td className="p-4 text-xs font-mono">{r.fileType}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODULE: EVENTS */}
          {activeModule === "events" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Event Title</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {INITIAL_CMS_EVENTS.map((ev) => (
                    <tr key={ev.id}>
                      <td className="p-4 font-bold text-slate-900">{ev.title}</td>
                      <td className="p-4 text-xs text-slate-600">{ev.date}</td>
                      <td className="p-4 text-xs text-slate-600">{ev.location}</td>
                      <td className="p-4 text-xs font-bold text-[#005596]">{ev.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODULE: VOLUNTEERS */}
          {activeModule === "volunteers" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Applicant</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Interest</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DEMO_VOLUNTEER_ENQUIRIES.map((v) => (
                    <tr key={v.id}>
                      <td className="p-4 font-bold text-slate-900">{v.name}</td>
                      <td className="p-4 text-xs text-slate-600">{v.location}</td>
                      <td className="p-4 text-xs text-slate-600">{v.interest}</td>
                      <td className="p-4 text-xs font-bold text-[#005596]">{v.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODULE: PARTNERSHIPS */}
          {activeModule === "partnerships" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Organisation</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Collaboration</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DEMO_PARTNERSHIP_ENQUIRIES.map((p) => (
                    <tr key={p.id}>
                      <td className="p-4 font-bold text-slate-900">{p.org}</td>
                      <td className="p-4 text-xs text-slate-600">{p.category}</td>
                      <td className="p-4 text-xs text-slate-600">{p.collaboration}</td>
                      <td className="p-4 text-xs font-bold text-[#005596]">{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODULE: DONATIONS */}
          {activeModule === "donations" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Reference</th>
                    <th className="p-4">Donor (Demo)</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DEMO_DONATIONS.map((d) => (
                    <tr key={d.id}>
                      <td className="p-4 font-mono text-xs">{d.ref}</td>
                      <td className="p-4 font-bold text-slate-900">{d.donor}</td>
                      <td className="p-4 text-xs font-bold text-[#005596]">{d.amount}</td>
                      <td className="p-4 text-xs font-bold text-emerald-700">{d.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODULE: SUBSCRIBERS */}
          {activeModule === "subscribers" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Email (Demo)</th>
                    <th className="p-4">Subscribed Date</th>
                    <th className="p-4">Consent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DEMO_SUBSCRIBERS.map((s) => (
                    <tr key={s.id}>
                      <td className="p-4 font-mono text-xs">{s.email}</td>
                      <td className="p-4 text-xs text-slate-600">{s.date}</td>
                      <td className="p-4 text-xs font-bold text-emerald-700">{s.consent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODULE: USERS & RBAC */}
          {activeModule === "users" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Staff Profile (Demo)</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Security Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {INITIAL_CMS_USERS.map((u) => (
                    <tr key={u.id}>
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{u.name}</div>
                        <div className="text-xs text-slate-500">{u.email}</div>
                      </td>
                      <td className="p-4 text-xs font-bold text-[#005596]">{u.role}</td>
                      <td className="p-4 text-xs text-slate-600">{u.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MODULE: SEO */}
          {activeModule === "seo" && (
            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900">Global SEO Configuration (Demo)</h2>
              <div>
                <label htmlFor="seo-suffix" className="block text-xs font-bold text-slate-700 mb-1">
                  Title Suffix
                </label>
                <input
                  id="seo-suffix"
                  type="text"
                  value={seoTitleSuffix}
                  onChange={(e) => setSeoTitleSuffix(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900"
                />
              </div>
              <button
                type="button"
                onClick={() => notify("Saved SEO settings in demo session.", "Updated SEO config", seoTitleSuffix)}
                className="rounded-lg bg-[#005596] px-4 py-2 text-xs font-bold text-white"
              >
                Save SEO Preferences
              </button>
            </div>
          )}

          {/* MODULE: SETTINGS */}
          {activeModule === "settings" && (
            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900">Website Settings (Demo)</h2>
              <div>
                <label htmlFor="site-notice" className="block text-xs font-bold text-slate-700 mb-1">
                  Hero Eyebrow Text
                </label>
                <input
                  id="site-notice"
                  type="text"
                  value={siteNotice}
                  onChange={(e) => setSiteNotice(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900"
                />
              </div>
              <button
                type="button"
                onClick={() => notify("Saved website settings in demo session.", "Updated settings", siteNotice)}
                className="rounded-lg bg-[#005596] px-4 py-2 text-xs font-bold text-white"
              >
                Save Settings
              </button>
            </div>
          )}

          {/* MODULE: AUDIT LOGS */}
          {activeModule === "audit" && (
            <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-4">Timestamp</th>
                    <th className="p-4">Actor &amp; Role</th>
                    <th className="p-4">Action</th>
                    <th className="p-4">Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="p-4 font-mono text-xs text-slate-500">{log.timestamp}</td>
                      <td className="p-4 text-xs font-semibold text-slate-900">{log.actor}</td>
                      <td className="p-4 text-xs text-[#005596] font-bold">{log.action}</td>
                      <td className="p-4 text-xs text-slate-600">{log.target}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
