import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { devotions, getDevotion } from "@/lib/utils/content";
import { DEVOTION_IMAGES } from "@/lib/constants/images";
import { CrossDivider } from "@/components/decorative/CrossDivider";
import { Attribution } from "@/components/ui/Attribution";
import { ChevronLeft } from "lucide-react";

export async function generateStaticParams() {
  return devotions.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const d = getDevotion(params.slug);
  if (!d) return { title: "Devotion" };
  return {
    title: d.title,
    description: d.teaser,
  };
}

export default function DevotionDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const d = getDevotion(params.slug);
  if (!d) notFound();
  const image = DEVOTION_IMAGES[d.slug];

  return (
    <article className="bg-ivory">
      <div className="mx-auto max-w-4xl px-6 pt-10">
        <Link
          href="/devotions"
          className="inline-flex items-center text-sm text-marian/80 hover:text-marian"
        >
          <ChevronLeft size={16} className="mr-1" /> All Devotions
        </Link>
      </div>

      <header className="mx-auto max-w-4xl px-6 pt-10 pb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-deep mb-3">
          {d.subtitle}
        </p>
        <h1 className="font-serif text-5xl lg:text-6xl text-marian-deep leading-tight mb-4">
          {d.title}
        </h1>
        <p className="text-lg italic text-charcoal/70">{d.teaser}</p>
        <p className="mt-3 text-sm text-charcoal/60">
          <span className="text-gold-deep tracking-wider">Feast:</span> {d.feast}
        </p>
      </header>

      {image && (
        <figure className="mx-auto max-w-4xl px-6">
          <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
            <Image
              src={image.url}
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
          <Attribution image={image} />
        </figure>
      )}

      <CrossDivider />

      <div className="mx-auto max-w-3xl px-6 pb-20 prose-marian space-y-12">
        <section>
          <h2 className="font-serif text-3xl text-marian mb-4">History &amp; Origin</h2>
          <p className="dropcap leading-[1.85]">{d.history}</p>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-marian mb-4">How to Pray</h2>
          <ol className="space-y-3 list-decimal list-outside pl-6 text-charcoal/85">
            {d.howToPray.map((step, i) => (
              <li key={i} className="leading-relaxed pl-2">
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-marian mb-4">
            Promises &amp; Graces
          </h2>
          <ul className="space-y-2 text-charcoal/85">
            {d.promises.map((p, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-gold-deep mt-1.5 shrink-0">✦</span>
                <span className="leading-relaxed">{p}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-marian mb-4">Related Saints</h2>
          <div className="flex flex-wrap gap-2">
            {d.relatedSaints.map((s) => (
              <span
                key={s}
                className="text-sm px-3 py-1 bg-warm border border-gold/30 rounded-sm text-charcoal/80"
              >
                {s}
              </span>
            ))}
          </div>
        </section>

        {d.fullPrayer && (
          <section className="bg-warm p-8 lg:p-12 rounded-sm border border-gold/20">
            <h2 className="font-serif text-3xl text-marian mb-6 text-center">
              Prayer
            </h2>
            <p className="font-sans italic font-light text-lg lg:text-xl text-charcoal/85 leading-[1.8] whitespace-pre-line text-center">
              {d.fullPrayer}
            </p>
          </section>
        )}
      </div>
    </article>
  );
}
