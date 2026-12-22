import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Safeguarding Commitment",
  description:
    "Habitat for Humanity Zambia's safeguarding commitment protecting children, vulnerable adults, beneficiaries, and volunteers.",
  path: "/safeguarding/",
});

export default function SafeguardingPage() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ label: "Safeguarding Commitment" }]} />
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#005596]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>Governance &amp; Ethics</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Safeguarding &amp; Code of Conduct Commitment
        </h1>
        <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          <p>
            Habitat for Humanity Zambia is committed to creating safe environments for every person we serve and work alongside—including children, orphans and vulnerable children (OVCs), elderly caregivers, persons with disabilities, staff, and volunteers.
          </p>
          <h2 className="text-xl font-bold text-slate-900 pt-2">Zero-Tolerance Standards</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Zero tolerance for sexual exploitation, abuse, harassment, or child mistreatment.</li>
            <li>Mandatory safeguarding orientation for volunteers, contractors, and visiting teams.</li>
            <li>Informed consent and dignity-first standards for all community photography and storytelling.</li>
            <li>Confidential reporting channels for community members, staff, and partners.</li>
          </ul>
          <div className="pt-4">
            <Link
              href="/contact/"
              className="inline-flex items-center rounded-lg bg-[#005596] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#003A68]"
            >
              Contact Safeguarding &amp; Governance Desk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
