import type { Metadata } from "next";
import { prayers } from "@/lib/utils/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { PrayersList } from "./PrayersList";

export const metadata: Metadata = {
  title: "Marian Prayers",
  description:
    "A library of Marian prayers — Hail Mary, Memorare, Salve Regina, Magnificat, Sub Tuum Praesidium, Litany of Loreto, Angelus, Regina Caeli, and more.",
};

export default function PrayersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Words for the Heart"
        title="Marian Prayers"
        description="Prayers spoken by saints across two thousand years — short cries of confidence, long litanies of praise, songs of the Spirit. Pray them slowly."
      />
      <PrayersList items={prayers} />
    </>
  );
}
