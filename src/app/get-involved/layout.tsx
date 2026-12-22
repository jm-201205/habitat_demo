import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Get Involved – Volunteer & Partner With Us",
  description:
    "Volunteer opportunities and corporate or institutional partnership enquiries for Habitat for Humanity Zambia.",
  path: "/get-involved/",
});

export default function GetInvolvedLayout({ children }: { children: React.ReactNode }) {
  return children;
}
