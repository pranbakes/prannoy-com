import type { Metadata } from "next";
import Drawings from "@/components/drawings";
import { reader } from "@/lib/reader";

export const metadata: Metadata = {
  title: "Drawings",
  description:
    "Watercolors, marker and pen drawings, and digital paintings by Prannoy Nambiar.",
};

export default async function DrawingsPage() {
  const drawings = await reader.singletons.drawings.read();
  return <Drawings pieces={drawings?.items ?? []} headingLevel="h1" />;
}
