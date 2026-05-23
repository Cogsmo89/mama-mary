import Image from "next/image";
import Link from "next/link";
import { FleurOrnament } from "@/components/decorative/FleurOrnament";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full bg-marian-light/30 blur-[120px]" />
        <div className="absolute -bottom-48 -right-32 w-[640px] h-[640px] rounded-full bg-gold/25 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-6 lg:px-12 min-h-[calc(100vh-4rem)] flex flex-col justify-center py-12">
        {/* Two-column row: headline + image, vertically centered to each other */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-6 w-full">
          {/* Headline column — text block vertically centered to image */}
          <div className="lg:flex-1 lg:basis-7/12 relative z-20 self-center">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-12 bg-gold/60" />
              <p className="text-[11px] uppercase tracking-[0.45em] text-marian/70 font-semibold">
                A Marian Devotional
              </p>
            </div>
            <h1 className="font-serif uppercase font-medium leading-[0.9] tracking-tight">
              <span className="block text-[clamp(4rem,11vw,10rem)] text-gradient-marian">
                Behold
              </span>
              <span className="block text-[clamp(3rem,9vw,8rem)] font-light text-gradient-gold lg:translate-x-12 -mt-1 lg:-mt-2">
                your Mother.
              </span>
            </h1>
            <p className="mt-8 text-sm text-charcoal/55 italic tracking-wider lg:translate-x-12 font-sans">
              — John 19:27
            </p>
          </div>

          {/* Image column */}
          <div className="lg:flex-1 lg:basis-5/12 relative z-10 flex justify-center items-center self-center">
            <div className="relative w-full max-w-[560px]">
              <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-marian-light/35 via-gold/30 to-marian-glow/35 blur-3xl" />
              <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-tr from-gold-light/40 to-marian-glow/40 blur-xl opacity-70" />

              <div className="relative rounded-[2rem] glass overflow-hidden shadow-glass-lg animate-float">
                <div className="relative aspect-square">
                  <Image
                    src="/images/hero-throne.png"
                    alt="Mama Mary enthroned in glory, surrounded by adoring angels"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 560px"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/30" />
                  <div className="pointer-events-none absolute inset-3 rounded-[1.7rem] border border-white/30" />
                </div>
              </div>

              <span className="absolute -top-6 -left-6 w-8 h-8 rounded-full bg-gold-light/70 blur-[3px] animate-shimmer" />
              <span
                className="absolute top-12 -right-8 w-6 h-6 rounded-full bg-marian-glow/70 blur-[2px] animate-shimmer"
                style={{ animationDelay: "1s" }}
              />
              <span
                className="absolute -bottom-6 left-12 w-10 h-10 rounded-full bg-gold/60 blur-[4px] animate-shimmer"
                style={{ animationDelay: "2s" }}
              />

              <div className="absolute -bottom-8 -right-4 lg:-bottom-12 lg:-right-8 hidden md:block">
                <div className="glass-pill rounded-full p-4 shadow-glass">
                  <FleurOrnament size={48} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA bar below */}
        <div className="mt-10 lg:mt-16 relative z-20">
          <div className="glass rounded-2xl px-6 py-5 lg:px-10 lg:py-6 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-glass">
            <p className="font-sans italic text-base lg:text-lg text-charcoal/80 max-w-xl text-center lg:text-left font-light">
              From Tepeyac to Lourdes, from Manaoag to Akita — walk with her here, in prayer and silence.
            </p>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/rosary"
                className="group relative inline-flex items-center px-7 py-3.5 rounded-full bg-gradient-to-r from-marian-deep to-marian-light text-white text-xs uppercase tracking-[0.18em] font-semibold overflow-hidden shadow-glass hover:shadow-glass-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <span className="relative z-10">Pray the Rosary</span>
                <span className="absolute inset-0 bg-gradient-to-r from-marian-light to-marian-deep opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <Link
                href="/devotions"
                className="inline-flex items-center px-7 py-3.5 rounded-full glass-pill text-marian-deep text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                Explore Devotions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
