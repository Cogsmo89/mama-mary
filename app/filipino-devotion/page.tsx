import type { Metadata } from "next";
import Image from "next/image";
import { filipino } from "@/lib/utils/content";
import { FILIPINO_IMAGES } from "@/lib/constants/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { CrossDivider } from "@/components/decorative/CrossDivider";
import { FadeIn } from "@/components/ui/FadeIn";
import { Calendar, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Filipino Devotion to Mama Mary",
  description:
    "Filipinos call her Mama Mary. From Manaoag to Peñafrancia, from Antipolo to La Naval — a gallery of beloved Filipino Marian shrines and traditions.",
};

export default function FilipinoDevotionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pilipinas, sa Iyo"
        title="Mama Mary"
        description={filipino.intro}
      />

      <section className="px-6 pb-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-3xl text-marian text-center mb-8">
            Beloved Shrines
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filipino.shrines.map((s, i) => {
              const img = FILIPINO_IMAGES[s.slug];
              return (
                <FadeIn key={s.slug} delay={i * 0.05}>
                  <article className="bg-warm border border-gold/20 rounded-sm overflow-hidden h-full flex flex-col">
                    {img && (
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={img.url}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-serif text-2xl text-marian mb-2">
                        {s.title}
                      </h3>
                      <p className="text-xs text-charcoal/60 flex items-center gap-1 mb-1">
                        <MapPin size={12} className="text-gold-deep" /> {s.location}
                      </p>
                      <p className="text-xs text-charcoal/60 flex items-center gap-1 mb-4">
                        <Calendar size={12} className="text-gold-deep" /> {s.feast}
                      </p>
                      <p className="text-sm text-charcoal/80 leading-relaxed">
                        {s.story}
                      </p>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <CrossDivider />

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-3xl text-marian text-center mb-12">
            Living Traditions
          </h2>
          <div className="space-y-8">
            {filipino.traditions.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.05}>
                <div className="bg-warm p-8 border-l-4 border-gold rounded-sm">
                  <h3 className="font-serif text-2xl text-marian mb-3">
                    {t.name}
                  </h3>
                  <p className="text-charcoal/85 leading-relaxed">
                    {t.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
