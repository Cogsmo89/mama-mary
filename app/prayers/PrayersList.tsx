"use client";

import { useState, useMemo } from "react";
import type { Prayer } from "@/lib/utils/content";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export function PrayersList({ items }: { items: Prayer[] }) {
  const [query, setQuery] = useState("");
  const [occasion, setOccasion] = useState<string>("All");

  const allOccasions = useMemo(() => {
    const set = new Set<string>();
    for (const p of items) p.occasion.forEach((o) => set.add(o));
    return ["All", ...Array.from(set).sort()];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((p) => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.latin.toLowerCase().includes(q) ||
        p.text.toLowerCase().includes(q);
      const matchesOccasion =
        occasion === "All" || p.occasion.includes(occasion);
      return matchesQuery && matchesOccasion;
    });
  }, [items, query, occasion]);

  return (
    <section className="px-6 pb-24">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col sm:flex-row gap-3 mb-10">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40"
            />
            <input
              type="search"
              placeholder="Search prayers…"
              aria-label="Search prayers"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-warm border border-gold/30 rounded-sm pl-10 pr-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
            />
          </div>
          <select
            aria-label="Filter by occasion"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className="bg-warm border border-gold/30 rounded-sm px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
          >
            {allOccasions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>

        <div className="space-y-10">
          {filtered.map((p) => (
            <article
              key={p.slug}
              className="bg-warm border border-gold/20 rounded-sm p-8 lg:p-10"
            >
              <header className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2 className="font-serif text-3xl text-marian">{p.title}</h2>
                {p.latin && (
                  <p className="italic text-sm text-gold-deep">{p.latin}</p>
                )}
              </header>
              <p className="font-sans text-lg leading-[1.8] text-charcoal/90 whitespace-pre-line italic font-light">
                {p.text}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.occasion.map((o) => (
                  <span
                    key={o}
                    className={cn(
                      "text-xs px-2.5 py-1 rounded-sm border",
                      "bg-ivory border-gold/30 text-charcoal/70"
                    )}
                  >
                    {o}
                  </span>
                ))}
              </div>
              {p.note && (
                <p className="mt-6 text-xs text-charcoal/55 leading-relaxed border-t border-gold/15 pt-4">
                  {p.note}
                </p>
              )}
            </article>
          ))}

          {filtered.length === 0 && (
            <p className="text-center text-charcoal/60 py-16 italic">
              No prayer matches your search.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
