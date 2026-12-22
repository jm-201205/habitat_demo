import Link from "next/link";
import { ShieldCheck, Users, Target, BookOpen, Scale, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/paths";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Habitat for Humanity Zambia's history since 1984, mission, vision, governance, safeguarding commitment, and organisational structure.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-[#003A68] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            About Habitat for Humanity Zambia
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
            A non-profit, non-governmental housing organisation working in Zambia since 1984 to eliminate poverty housing and build strength, stability, and self-reliance through shelter.
          </p>
        </div>
      </section>

      {/* Who We Are & History */}
      <section id="who-we-are" className="py-14 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <SectionHeading
              eyebrow="Who We Are & Our History"
              title="Serving Zambian Communities Since 1984"
            />
            <p className="text-slate-600 leading-relaxed">
              Habitat for Humanity Zambia (HFHZ) is part of the global Habitat for Humanity network dedicated to ensuring that everyone has a decent place to live. Active in Zambia since 1984, HFHZ works alongside low-income families, local artisans, community leaders, government institutions, and corporate partners.
            </p>
            <p id="history" className="text-slate-600 leading-relaxed">
              Over four decades, HFHZ has evolved from direct rural and peri-urban home construction into a holistic shelter and community development organisation. Today, programmes integrate Vulnerable Group Housing, Water, Sanitation and Hygiene (WASH), Land Tenure Security, Savings and Financial Literacy, Urban Slum Upgrading, and Disaster Risk Reduction.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={assetPath("/images/hero-housing.jpg")}
              alt="Community housing construction in Zambia"
              className="rounded-2xl shadow-md border border-slate-200 w-full h-72 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission, Vision & Strategic Objectives */}
      <section id="mission-vision" className="py-14 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-widest text-[#005596]">Our Vision</p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                &ldquo;{SITE_CONFIG.vision}&rdquo;
              </h2>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F37021]">Our Mission</p>
              <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-slate-900">
                &ldquo;{SITE_CONFIG.mission}&rdquo;
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: "Strategic Objectives",
                items: [
                  "Expand safe, climate-resilient housing for vulnerable households.",
                  "Increase access to sustainable WASH infrastructure in peri-urban settlements.",
                  "Advance pro-poor land tenure security and housing finance inclusion.",
                ],
              },
              {
                icon: BookOpen,
                title: "Core Principles",
                items: [
                  "Partnership with families through sweat equity and mutual respect.",
                  "Community ownership and local artisan capacity building.",
                  "Non-proselytising service to people of all backgrounds and faiths.",
                ],
              },
              {
                icon: Scale,
                title: "Transparency & Stewardship",
                items: [
                  "Accountable financial management and donor reporting.",
                  "Clear separation of restricted programme funds and operations.",
                  "Regular publication of audited summaries and impact reports.",
                ],
              },
            ].map((block) => {
              const Icon = block.icon;
              return (
                <div key={block.title} className="rounded-xl bg-white border border-slate-200 p-6 space-y-3">
                  <div className="h-10 w-10 rounded-lg bg-sky-50 text-[#005596] flex items-center justify-center">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900">{block.title}</h3>
                  <ul className="space-y-2 text-sm text-slate-600 list-disc pl-4">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership & Organisational Structure */}
      <section id="leadership" className="py-14 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            eyebrow="Leadership & Structure"
            title="Organisational Governance Framework"
            description="To preserve accuracy, individual board member and staff names are not invented in this demonstration. Verified leadership profiles and portraits are designed to be populated via the CMS."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                role: "National Board of Directors",
                desc: "Provides strategic oversight, fiduciary governance, policy approval, and institutional accountability in line with Zambian NGO regulations.",
              },
              {
                role: "National Director & Senior Management",
                desc: "Leads programme delivery, resource mobilisation, People-Public-Private Partnerships (P4), finance, and compliance across provinces.",
              },
              {
                role: "Programme & Field Operations Teams",
                desc: "Engineers, community mobilisers, WASH specialists, and monitoring & evaluation officers working directly with communities.",
              },
            ].map((unit) => (
              <div key={unit.role} className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-2">
                <Users className="h-6 w-6 text-[#005596]" aria-hidden="true" />
                <h3 className="text-base font-extrabold text-slate-900">{unit.role}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{unit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance & Safeguarding */}
      <section id="governance" className="py-14 sm:py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white border border-slate-200 p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#005596]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Safeguarding &amp; Accountability</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Zero Tolerance for Harm, Exploitation, or Abuse
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Habitat for Humanity Zambia upholds strict safeguarding standards protecting children, vulnerable adults, partner families, staff, and volunteers across all build sites and community engagements.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/safeguarding/"
                className="inline-flex items-center gap-2 rounded-lg bg-[#005596] px-5 py-3 text-sm font-bold text-white hover:bg-[#003A68] transition-colors"
              >
                <span>Safeguarding Commitment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/resources/"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors"
              >
                <span>Governance Documents</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
