"use client";

import { useState, useMemo } from "react";
import type { Apparition } from "@/lib/utils/content";
import { APPARITION_IMAGES } from "@/lib/constants/images";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils/cn";

const CONTINENTS: ("All" | Apparition["continent"])[] = [
  "All",
  "Europe",
  "Americas",
  "Asia",
  "Africa",
];

export function ApparitionsGrid({ items }: { items: Apparition[] }) {
  const [filter, setFilter] = useState<(typeof CONTINENTS)[number]>("All");

  const filtered = useMemo(
    () => (filter === "All" ? items : items.filter((a) => a.continent === filter)),
    [items, filter]
  );

  return (
    <section className="py-12 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Filter by continent">
          {CONTINENTS.map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c)}
                className={cn(
                  "px-5 py-2 text-xs uppercase tracking-[0.2em] rounded-sm transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
                  active
                    ? "bg-marian text-warm border-marian"
                    : "bg-warm text-charcoal/70 border-gold/30 hover:border-gold/60"
                )}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((a, i) => (
            <FadeIn key={a.slug} delay={i * 0.04}>
              <Card
                href={`/apparitions/${a.slug}`}
                title={a.title}
                subtitle={`${a.country} · ${a.year.split(",")[0]}`}
                description={a.location}
                image={APPARITION_IMAGES[a.slug]}
                className="h-full"
              />
            </FadeIn>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-charcoal/60 py-16 italic">
            No apparitions in this continent.
          </p>
        )}
      </div>
    </section>
  );
}
