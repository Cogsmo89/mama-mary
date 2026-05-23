import type { Metadata } from "next";
import { apparitions } from "@/lib/utils/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { ApparitionsGrid } from "./ApparitionsGrid";
import { WorldMap } from "@/components/ui/WorldMap";

export const metadata: Metadata = {
  title: "Marian Apparitions",
  description:
    "Approved Marian apparitions across the world: Guadalupe, Lourdes, Fátima, Knock, Kibeho, Akita, La Salette, Banneux, Beauraing, the Pillar, Częstochowa, Aparecida, La Vang, Velankanni.",
};

export default function ApparitionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Across Every Continent"
        title="Marian Apparitions"
        description="Mary has come — to peasants and queens, to the dying and the children, on every continent. These are her approved comings, where Heaven brushed against the earth."
      />
      <section className="px-6 mb-12">
        <div className="mx-auto max-w-6xl">
          <WorldMap items={apparitions} />
        </div>
      </section>
      <ApparitionsGrid items={apparitions} />
    </>
  );
}
