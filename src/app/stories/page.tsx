import Link from "next/link";
import { MapPin, Quote, AlertTriangle } from "lucide-react";
import { IMPACT_STORIES } from "@/data/stories";
import { buildPageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/paths";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Success Stories",
  description:
    "Illustrative human impact stories from communities, families, and volunteers in Zambia.",
  path: "/stories/",
});

export default function StoriesPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#003A68] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Our Impact", href: "/impact/" },
              { label: "Success Stories" },
            ]}
          />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Human Impact Stories
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Exploring how decent shelter, clean water, and community partnerships strengthen families across Zambia.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-sm text-amber-950">
            <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Illustrative Demonstration Content:</strong> The stories below are clearly labelled sample narratives created to demonstrate editorial layout and safeguarding-conscious storytelling. Approved HFHZ beneficiary stories with signed consent would replace these samples prior to launch.
            </p>
          </div>

          <div className="space-y-10">
            {IMPACT_STORIES.map((story) => (
              <article
                id={story.slug}
                key={story.slug}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 bg-slate-200">
                  <img
                    src={assetPath(story.image)}
                    alt={story.imageAlt}
                    className="h-64 lg:h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-sky-50 px-2.5 py-1 font-bold text-[#005596]">
                      {story.programme}
                    </span>
                    <span className="rounded-md bg-amber-100 px-2.5 py-1 font-bold text-amber-900">
                      Demo Story
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {story.location}
                    </span>
                  </div>

                  <h2 className="text-2xl font-extrabold text-slate-900">{story.title}</h2>
                  <p className="text-xs font-semibold text-slate-500">
                    {story.personOrGroup} &middot; {story.roleOrContext}
                  </p>

                  <blockquote className="rounded-xl bg-slate-50 border-l-4 border-[#005596] p-4 text-sm italic text-slate-800 flex gap-3">
                    <Quote className="h-5 w-5 text-[#00AEEF] shrink-0" aria-hidden="true" />
                    <span>&ldquo;{story.quote}&rdquo;</span>
                  </blockquote>

                  <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {story.content.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/donate/"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F37021] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#d95e15] transition-colors"
            >
              Support Families Across Zambia
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
