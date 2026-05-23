import Link from "next/link";
import { miracles } from "@/lib/utils/content";
import { MIRACLE_IMAGES } from "@/lib/constants/images";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { CrossDivider } from "@/components/decorative/CrossDivider";

export function MiraclesPreview() {
  const preview = miracles.slice(0, 3);

  return (
    <section className="py-20 bg-warm">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn className="text-center mb-14">
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold-deep mb-4 font-medium">
            ✦ Documented Wonders
          </p>
          <h2 className="font-serif uppercase font-medium text-5xl lg:text-7xl text-gradient-marian leading-[0.95] tracking-tight mb-2">
            Miracles of the <span className="font-light">Mother</span>
          </h2>
          <CrossDivider className="my-8" />
          <p className="max-w-2xl mx-auto text-lg text-charcoal/75 leading-relaxed">
            Investigated by physicians, declared by bishops, witnessed by
            thousands — these are signs Mary has given to console and confirm
            the faith of her children.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {preview.map((m, i) => (
            <FadeIn key={m.slug} delay={i * 0.1}>
              <Card
                href="/miracles"
                title={m.title}
                subtitle={m.date}
                description={m.location}
                image={MIRACLE_IMAGES[m.slug]}
                className="h-full"
              />
            </FadeIn>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/miracles"
            className="inline-block text-sm tracking-[0.2em] uppercase text-marian hover:text-marian-deep border-b border-gold/40 pb-1"
          >
            All miracles
          </Link>
        </div>
      </div>
    </section>
  );
}
