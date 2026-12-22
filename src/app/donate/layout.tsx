import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Donate (Simulated Demonstration)",
  description:
    "Simulated donation checkout demonstrating multi-currency giving and payment provider abstraction for Habitat for Humanity Zambia.",
  path: "/donate/",
});

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
