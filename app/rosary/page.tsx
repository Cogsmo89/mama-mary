import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { RosaryGuide } from "./RosaryGuide";

export const metadata: Metadata = {
  title: "Pray the Rosary",
  description:
    "An interactive guide to praying the Holy Rosary — Joyful, Sorrowful, Glorious, and Luminous Mysteries — step by step.",
};

export default function RosaryPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Psalter of Mary"
        title="Pray the Rosary"
        description="Choose today's mysteries. Step gently through each prayer. Let Mary lead you to her Son."
      />
      <RosaryGuide />
    </>
  );
}
