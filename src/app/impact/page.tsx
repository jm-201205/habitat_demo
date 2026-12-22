import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ImpactStatsSection } from "@/components/homepage/ImpactStatsSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = buildPageMetadata({
  title: "Our Impact",
  description:
    "Overview of Habitat for Humanity Zambia's housing, WASH, and community development impact since 1984.",
  path: "/impact/",
});

export default function ImpactPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#003A68] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Our Impact" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Impact at a Glance
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            Measuring progress toward decent, safe, and affordable housing across Zambia—with transparent reporting and verification notes.
          </p>
        </div>
      </section>

      <ImpactStatsSection />

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Data Integrity & Verification"
            title="Transparent Reporting Standards"
            description="In this demonstration, historical and FY2025 figures are drawn from publicly available Habitat for Humanity profiles and explicitly flagged for HFHZ Monitoring & Evaluation (M&E) sign-off."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-200 p-6 space-y-2 bg-slate-50">
              <ShieldCheck className="h-6 w-6 text-[#005596]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-slate-900">Projects Directory</h2>
              <p className="text-sm text-slate-600">
                Filter active and completed community interventions by province, district, and programme area.
              </p>
              <Link
                href="/projects/"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#005596] pt-2 hover:underline"
              >
                <span>Browse Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border border-slate-200 p-6 space-y-2 bg-slate-50">
              <ShieldCheck className="h-6 w-6 text-[#005596]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-slate-900">Human Impact Stories</h2>
              <p className="text-sm text-slate-600">
                Read illustrative community, family, and volunteer stories demonstrating editorial storytelling.
              </p>
              <Link
                href="/stories/"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#005596] pt-2 hover:underline"
              >
                <span>Read Stories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border border-slate-200 p-6 space-y-2 bg-slate-50">
              <ShieldCheck className="h-6 w-6 text-[#005596]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-slate-900">Reports &amp; Publications</h2>
              <p className="text-sm text-slate-600">
                Access annual report links, policy briefs, and organisational governance documentation.
              </p>
              <Link
                href="/resources/"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#005596] pt-2 hover:underline"
              >
                <span>Open Resource Centre</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
