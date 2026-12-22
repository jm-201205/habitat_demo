import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Projects & Communities Directory",
  description:
    "Searchable directory of community housing, WASH, slum upgrading, and land rights projects across Zambia.",
  path: "/projects/",
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
