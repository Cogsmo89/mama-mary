import type { Metadata } from "next";
import { devotions } from "@/lib/utils/content";
import { DEVOTION_IMAGES } from "@/lib/constants/images";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Marian Devotions",
  description:
    "Nine major Marian devotions: the Holy Rosary, the Brown Scapular, the Miraculous Medal, the Seven Sorrows, the First Five Saturdays, Total Consecration, the Three Hail Marys, the Angelus, and the Memorare.",
};

export default function DevotionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Paths of Grace"
        title="Marian Devotions"
        description="Centuries-old practices given by Heaven and tested by saints. Each draws the soul, through the Mother, more deeply into the Heart of her Son."
      />
      <section className="py-12 px-6">
        <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {devotions.map((d, i) => (
            <FadeIn key={d.slug} delay={i * 0.05}>
              <Card
                href={`/devotions/${d.slug}`}
                title={d.title}
                subtitle={d.subtitle}
                description={d.teaser}
                image={DEVOTION_IMAGES[d.slug]}
                className="h-full"
              />
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
