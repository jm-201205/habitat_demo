import Link from "next/link";
import {
  ArrowRight,
  Building2,
  HeartHandshake,
  Users,
  ShieldCheck,
  Calendar,
  MapPin,
  Landmark,
  Globe2,
  Handshake,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { PROGRAMMES } from "@/data/programmes";
import { PROJECTS } from "@/data/projects";
import { IMPACT_STORIES } from "@/data/stories";
import { NEWS_ARTICLES } from "@/data/news";
import { assetPath } from "@/lib/paths";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImpactStatsSection } from "@/components/homepage/ImpactStatsSection";
import { NewsletterSection } from "@/components/homepage/NewsletterSection";

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 3);
  const featuredNews = NEWS_ARTICLES.slice(0, 3);

  return (
    <>
      {/* SECTION A: HERO */}
      <section className="relative bg-[#002847] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={assetPath("/images/hero-housing.jpg")}
            alt="Community members and local builders constructing a brick home in Zambia"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#002847]/95 via-[#003A68]/80 to-[#002847]/45" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-[#00AEEF]">
              <span>Serving Zambian Communities Since 1984</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              Building Strength, Stability and Hope Through Shelter.
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Working together with communities and partners to improve access to decent, safe and affordable housing for families across Zambia.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/our-work/"
                className="inline-flex items-center gap-2 rounded-lg bg-[#00AEEF] px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-md hover:bg-[#38c4f7] transition-colors"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/donate/"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F37021] px-6 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#d95e15] transition-colors"
              >
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                <span>Support Our Mission</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: IMPACT STATISTICS */}
      <ImpactStatsSection />

      {/* SECTION C: OUR MISSION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Our Mission & Vision"
              title="Everyone Deserves a Decent Place to Live"
              description="Habitat for Humanity Zambia partners with low-income and vulnerable families to build decent shelter, expand clean water access, and strengthen community resilience."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#005596]">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-800 leading-relaxed">
                  &ldquo;{SITE_CONFIG.vision}&rdquo;
                </p>
              </div>
              <div className="rounded-xl bg-orange-50/70 border border-orange-100 p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#c4510d]">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-800 leading-relaxed">
                  &ldquo;{SITE_CONFIG.mission}&rdquo;
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#005596] hover:text-[#003A68] transition-colors"
              >
                <span>Learn more about Habitat for Humanity Zambia</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200">
              <img
                src={assetPath("/images/construction-workers.jpg")}
                alt="Local artisans and community members building homes in Zambia"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="bg-[#003A68] text-white p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#00AEEF]">
                    Holistic Approach
                  </p>
                  <p className="text-sm font-medium mt-0.5">
                    Combining shelter construction, WASH, land tenure security, and financial literacy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D: OUR PROGRAMMES */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Our Programmes"
              title="Holistic Shelter & Community Solutions"
              description="Seven integrated programme areas addressing Zambia's housing deficit, clean water access, land security, and climate resilience."
            />
            <Link
              href="/our-work/"
              className="shrink-0 inline-flex items-center gap-1.5 text-sm font-bold text-[#005596] hover:underline"
            >
              <span>View All Programmes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMMES.map((programme) => (
              <article
                key={programme.slug}
                className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-slate-200">
                  <img
                    src={assetPath(programme.heroImage)}
                    alt={programme.heroAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-[#003A68]/90 px-2.5 py-1 text-[11px] font-bold text-white">
                    {programme.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {programme.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {programme.summary}
                    </p>
                  </div>
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <p className="text-xs font-semibold text-[#005596]">
                      {programme.impactIndicator}
                    </p>
                    <Link
                      href={`/programmes/${programme.slug}/`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F37021] hover:text-[#c4510d] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E: FEATURED PROJECTS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Projects Directory (Demo Samples)"
              title="Featured Community Projects"
              description="Explore how Habitat for Humanity Zambia's new platform tracks district-level housing, WASH, and community upgrading initiatives."
            />
            <Link
              href="/projects/"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[#005596] px-4 py-2 text-sm font-bold text-[#005596] hover:bg-sky-50 transition-colors"
            >
              <span>Search All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="relative h-48 bg-slate-200">
                  <img
                    src={assetPath(project.image)}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-900">
                      {project.status}
                    </span>
                    {project.isDemoRecord && (
                      <span className="rounded-md bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                        Demo Record
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#005596]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {project.community}, {project.district} ({project.province})
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500">
                      {project.programmeCategory}
                    </span>
                    <Link
                      href="/projects/"
                      className="inline-flex items-center gap-1 text-sm font-bold text-[#005596] hover:underline"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F: HUMAN IMPACT STORIES */}
      <section className="py-16 sm:py-20 bg-[#003A68] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              light
              eyebrow="Human Impact Stories (Illustrative Demo Content)"
              title="Stories of Resilience, Dignity & Community"
              description="Editorial storytelling highlighting how decent shelter and clean water transform daily life. Sample stories below are clearly marked for demonstration."
            />
            <Link
              href="/stories/"
              className="shrink-0 inline-flex items-center gap-1.5 text-sm font-bold text-[#00AEEF] hover:underline"
            >
              <span>Explore All Stories</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IMPACT_STORIES.map((story) => (
              <article
                key={story.slug}
                className="rounded-xl bg-white/10 border border-white/15 overflow-hidden flex flex-col justify-between p-6 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#00AEEF]">{story.programme}</span>
                    <span className="rounded bg-amber-400/20 text-amber-200 px-2 py-0.5 font-semibold">
                      Demo Story
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-white leading-snug">
                    {story.title}
                  </h3>
                  <blockquote className="text-sm italic text-slate-200 border-l-2 border-[#00AEEF] pl-3">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                  <p className="text-xs text-slate-300">
                    {story.personOrGroup} &middot; {story.location}
                  </p>
                </div>
                <Link
                  href={`/stories/#${story.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#00AEEF] transition-colors"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION G: PARTNERSHIPS */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="People-Public-Private Partnerships (P4)"
            title="Collaborate for Lasting Housing Impact"
            description="We work alongside corporates, government ministries, NGOs, development partners, and individual supporters. Partner logos are omitted pending official consent."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                icon: Building2,
                title: "Corporate Partners",
                text: "Align CSR investments with measurable home builds and WASH kiosks.",
              },
              {
                icon: Landmark,
                title: "Government Collaboration",
                text: "Partner with ministries and councils on urban upgrading and land tenure.",
              },
              {
                icon: Users,
                title: "NGOs & Civil Society",
                text: "Joint advocacy, community mobilisation, and shared technical learning.",
              },
              {
                icon: Globe2,
                title: "Development Partners",
                text: "Scale climate-resilient shelter and WASH across Zambian provinces.",
              },
              {
                icon: Handshake,
                title: "Individual Supporters",
                text: "Give monthly, sponsor a build, or volunteer on local build days.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center space-y-2.5"
                >
                  <div className="mx-auto h-10 w-10 rounded-lg bg-[#005596] text-white flex items-center justify-center">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/get-involved/#partnerships"
              className="inline-flex items-center gap-2 rounded-lg bg-[#005596] px-6 py-3 text-sm font-bold text-white hover:bg-[#003A68] transition-colors"
            >
              <span>Submit a Partnership Enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION H: LATEST NEWS */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="News & Updates"
              title="Latest News & Events"
              description="Editorial updates, policy dialogues, and community stories from Habitat for Humanity Zambia."
            />
            <Link
              href="/news/"
              className="shrink-0 inline-flex items-center gap-1.5 text-sm font-bold text-[#005596] hover:underline"
            >
              <span>View All News</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredNews.map((article) => (
              <article
                key={article.slug}
                className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="h-44 bg-slate-200 overflow-hidden">
                  <img
                    src={assetPath(article.image)}
                    alt={article.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-bold text-[#005596]">{article.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.publishedAt}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-extrabold text-slate-900 leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/news/${article.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#005596] hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I: CALL TO ACTION */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#005596] to-[#003A68] text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#00AEEF]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Accountable, Community-Led Development</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Together, We Can Build a Better Future.
          </h2>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Every brick laid, every solar water kiosk commissioned, and every family empowered brings Zambia closer to a world where everyone has a decent place to live.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/donate/"
              className="rounded-lg bg-[#F37021] px-6 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#d95e15] transition-colors"
            >
              Donate Now (Demo)
            </Link>
            <Link
              href="/get-involved/#volunteer"
              className="rounded-lg bg-white px-6 py-3.5 text-sm font-extrabold text-[#005596] shadow-md hover:bg-slate-100 transition-colors"
            >
              Volunteer With Us
            </Link>
            <Link
              href="/get-involved/#partnerships"
              className="rounded-lg border border-white/40 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION J: NEWSLETTER */}
      <NewsletterSection />
    </>
  );
}
