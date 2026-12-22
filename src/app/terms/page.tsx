import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Terms of use and independent demonstration disclaimer for the Habitat for Humanity Zambia concept platform.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ label: "Terms of Use" }]} />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          Terms of Use &amp; Demonstration Disclaimer
        </h1>
        <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          <p>
            This web application is an independent digital transformation demonstration created by John Mfula to showcase a modern, accessible, and secure web architecture for Habitat for Humanity Zambia.
          </p>
          <p>
            It is not an officially commissioned, approved, or endorsed website of Habitat for Humanity Zambia or Habitat for Humanity International. All sample project records, illustrative stories, and simulated donation receipts are clearly marked as demonstration content.
          </p>
          <p>
            For official organisational communications, donations, or verified annual reports, please visit{" "}
            <a
              href="https://habitatforhumanityzambia.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#005596] underline font-semibold"
            >
              https://habitatforhumanityzambia.org/
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
