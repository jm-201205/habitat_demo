import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Privacy & Data Protection",
  description:
    "Privacy and data protection principles for the Habitat for Humanity Zambia digital platform demonstration.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ label: "Privacy & Data Protection" }]} />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Privacy &amp; Data Protection Notice
        </h1>
        <div className="rounded-xl bg-sky-50 border border-sky-200 p-5 text-sm text-slate-800">
          <strong>Demonstration Environment Notice:</strong> This website is a static GitHub Pages demonstration. Forms on this site do not transmit personal data to a live database or third-party payment processor.
        </div>
        <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          <h2 className="text-xl font-bold text-slate-900 pt-2">1. Data Minimisation &amp; Purpose Limitation</h2>
          <p>
            In production, Habitat for Humanity Zambia collects only the personal information strictly necessary to process donations, coordinate volunteer placements, respond to partnership enquiries, or deliver requested newsletter updates.
          </p>
          <h2 className="text-xl font-bold text-slate-900 pt-2">2. Zambian &amp; International Compliance</h2>
          <p>
            The production platform is architected to align with the Zambia Data Protection Act No. 3 of 2021 and international best practices for consent, right of access, correction, and deletion.
          </p>
          <h2 className="text-xl font-bold text-slate-900 pt-2">3. Financial &amp; Payment Security</h2>
          <p>
            Card and mobile money credentials are never stored on the website frontend or application database. All live payments in production must be handled by PCI-DSS compliant payment gateway integrations via tokenised server-side sessions.
          </p>
        </div>
      </div>
    </div>
  );
}
