import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "News, Events & Press Releases",
  description:
    "Latest news, events, community stories, and press releases from Habitat for Humanity Zambia.",
  path: "/news/",
});

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
