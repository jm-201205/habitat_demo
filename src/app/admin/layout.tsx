import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "CMS Dashboard Demonstration",
  description:
    "Interactive 18-module frontend CMS demonstration for Habitat for Humanity Zambia.",
  path: "/admin/",
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
