import type { Metadata } from "next";
import { SITE_META } from "@/data/portfolio";
import { MoreProjectsView } from "@/components/WorkSection";

export const metadata: Metadata = {
  title: `More Projects — ${SITE_META.brand}`,
  description:
    "Additional open education, quantum computing, and research pieces built by Azuany Mila.",
  alternates: {
    canonical: "/projects",
  },
};

export default function MoreProjectsPage() {
  return <MoreProjectsView />;
}
