import { devotions } from "@/lib/utils/content";
import { DEVOTION_IMAGES } from "@/lib/constants/images";
import { Card } from "@/components/ui/Card";
import { CrossDivider } from "@/components/decorative/CrossDivider";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";

const FEATURED_SLUGS = ["holy-rosary", "brown-scapular", "miraculous-medal", "seven-sorrows"];

export function FeaturedDevotions() {
  const featured = FEATURED_SLUGS
    .map((slug) => devotions.find((d) => d.slug === slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <section className="py-20 bg-ivory">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn className="text-center mb-14">
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold-deep mb-4 font-medium">
            ✦ Marian Devotions
          </p>
          <h2 className="font-serif uppercase font-medium text-5xl lg:text-7xl text-gradient-marian leading-[0.95] tracking-tight mb-2">
            Paths of <span className="font-light">Grace</span>
          </h2>
          <CrossDivider className="my-8" />
          <p className="max-w-2xl mx-auto text-lg text-charcoal/75 leading-relaxed">
            Centuries-old practices, given by Heaven and tested by saints — each
            a gentle thread that draws the soul deeper into the heart of Christ
            through His Mother.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {featured.map((d, i) => (
            <FadeIn key={d.slug} delay={i * 0.08}>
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

        <div className="text-center mt-12">
          <Link
            href="/devotions"
            className="inline-block text-sm tracking-[0.2em] uppercase text-marian hover:text-marian-deep border-b border-gold/40 pb-1"
          >
            All devotions
          </Link>
        </div>
      </div>
    </section>
  );
}
