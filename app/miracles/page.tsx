import type { Metadata } from "next";
import Image from "next/image";
import { miracles } from "@/lib/utils/content";
import { MIRACLE_IMAGES } from "@/lib/constants/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { Attribution } from "@/components/ui/Attribution";
import { FadeIn } from "@/components/ui/FadeIn";
import { Calendar, MapPin, Users, ShieldCheck, Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "Marian Miracles",
  description:
    "Documented Marian miracles investigated by physicians, witnessed by thousands, and verified by the Catholic Church.",
};

export default function MiraclesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Documented Wonders"
        title="Marian Miracles"
        description="Where Heaven kissed the earth: scientifically inexplicable healings, weeping statues, sun-miracles, and incorrupt bodies — all bearing witness to the maternal intercession of Mary."
      />

      <section className="px-6 pb-32">
        <div className="mx-auto max-w-6xl space-y-24">
          {miracles.map((m, i) => {
            const img = MIRACLE_IMAGES[m.slug];
            const isReverse = i % 2 === 1;
            return (
              <FadeIn key={m.slug} delay={0.05}>
                <article className="relative">
                  {/* huge faded numeral watermark */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -left-4 lg:-left-8 select-none font-serif font-medium text-[10rem] lg:text-[16rem] leading-none text-marian/[0.06] z-0"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <div
                    className={`relative grid lg:grid-cols-12 gap-6 lg:gap-10 items-stretch z-10`}
                  >
                    {/* IMAGE PANEL */}
                    <div
                      className={`lg:col-span-7 ${
                        isReverse ? "lg:order-2 lg:col-start-6" : ""
                      }`}
                    >
                      {img && (
                        <figure className="relative h-full">
                          <div className="relative rounded-3xl overflow-hidden shadow-glass-lg group">
                            <div className="relative aspect-[4/3] lg:aspect-[5/4]">
                              <Image
                                src={img.url}
                                alt={img.alt}
                                fill
                                sizes="(max-width: 1024px) 100vw, 700px"
                                className="object-cover group-hover:scale-105 transition-transform duration-[1500ms] ease-out"
                              />
                              {/* rich gradient for legibility */}
                              <div className="absolute inset-0 bg-gradient-to-t from-marian-deep/90 via-marian-deep/30 to-transparent" />
                              {/* gold hairline */}
                              <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-light to-transparent opacity-80" />

                              {/* eyebrow + title overlay on image */}
                              <div className="absolute inset-x-0 bottom-0 p-6 lg:p-10 text-white">
                                <p className="text-[10px] uppercase tracking-[0.4em] text-gold-light mb-3 font-semibold">
                                  ✦ Miracle № {String(i + 1).padStart(2, "0")}
                                </p>
                                <h2 className="font-serif uppercase font-medium text-3xl lg:text-5xl tracking-tight leading-[0.95]">
                                  {m.title}
                                </h2>
                              </div>
                            </div>
                          </div>
                          <div className="mt-3 px-2">
                            <Attribution image={img} />
                          </div>
                        </figure>
                      )}
                    </div>

                    {/* CONTENT PANEL */}
                    <div
                      className={`lg:col-span-5 ${
                        isReverse ? "lg:order-1 lg:col-start-1 lg:row-start-1" : ""
                      } flex`}
                    >
                      <div className="glass-card rounded-3xl p-8 lg:p-10 flex flex-col w-full">
                        {/* meta pills */}
                        <ul className="flex flex-wrap gap-2 mb-6">
                          <MetaPill icon={<Calendar size={12} />} text={m.date} />
                          <MetaPill icon={<MapPin size={12} />} text={m.location} />
                        </ul>

                        {/* witnesses */}
                        <div className="mb-6 pb-6 border-b border-gold/20">
                          <p className="text-[10px] uppercase tracking-[0.3em] text-gold-deep mb-2 font-semibold flex items-center gap-1.5">
                            <Users size={12} />
                            Witnesses
                          </p>
                          <p className="text-sm text-charcoal/75 leading-relaxed">
                            {m.witnesses}
                          </p>
                        </div>

                        {/* story */}
                        <p className="text-[15px] leading-[1.85] text-charcoal/85 mb-6 flex-1">
                          {m.story}
                        </p>

                        {/* verification */}
                        <div className="mt-auto relative bg-gradient-to-br from-marian-light/10 via-transparent to-gold/10 border border-gold/30 rounded-2xl p-5 lg:p-6">
                          <Quote
                            size={28}
                            className="absolute -top-3 -left-3 text-gold-light bg-warm rounded-full p-1.5 border border-gold/30"
                          />
                          <p className="text-[10px] uppercase tracking-[0.3em] text-marian-deep font-semibold mb-2 flex items-center gap-1.5">
                            <ShieldCheck size={13} />
                            Church Verification
                          </p>
                          <p className="text-sm text-charcoal/85 leading-relaxed italic font-light">
                            {m.verification}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>
    </>
  );
}

function MetaPill({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <li className="inline-flex items-center gap-1.5 glass-pill rounded-full px-3 py-1.5 text-[11px] tracking-wide text-marian-deep font-medium">
      <span className="text-gold-deep">{icon}</span>
      <span className="line-clamp-1">{text}</span>
    </li>
  );
}
