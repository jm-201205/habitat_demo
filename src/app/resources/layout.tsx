import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Resources, Reports & Policies",
  description:
    "Annual report links, safeguarding policies, research briefs, media gallery, and FAQs.",
  path: "/resources/",
});

export default function ResourcesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
