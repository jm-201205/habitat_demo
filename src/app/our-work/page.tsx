import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROGRAMMES } from "@/data/programmes";
import { buildPageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/paths";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Our Work & Programmes",
  description:
    "Explore Habitat for Humanity Zambia's seven core programmes: Vulnerable Group Housing, Slum Upgrading, WASH, Land Rights, Savings & Financial Literacy, Advocacy, and Disaster Response.",
  path: "/our-work/",
});

export default function OurWorkPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#003A68] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Our Work" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Our Work Across Zambia
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Addressing poverty housing requires more than bricks and mortar. Explore our seven integrated programme pillars designed to build lasting community resilience.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROGRAMMES.map((programme) => (
            <article
              key={programme.slug}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="relative h-52 bg-slate-200">
                <img
                  src={assetPath(programme.heroImage)}
                  alt={programme.heroAlt}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-md bg-[#005596] px-2.5 py-1 text-xs font-bold text-white">
                  {programme.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">{programme.title}</h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{programme.summary}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <p className="text-xs font-semibold text-[#005596]">{programme.impactIndicator}</p>
                  <Link
                    href={`/programmes/${programme.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F37021] hover:text-[#c4510d]"
                  >
                    <span>Explore Programme Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
