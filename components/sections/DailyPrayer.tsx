import { getDailyPrayer } from "@/lib/utils/content";
import { FleurOrnament } from "@/components/decorative/FleurOrnament";

const DAY_NAMES = [
  "Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday",
];

export function DailyPrayer() {
  const prayer = getDailyPrayer();
  const today = new Date();
  const dayName = DAY_NAMES[today.getDay()];
  const date = today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className="py-24 px-6" aria-labelledby="daily-prayer-heading">
      <div className="mx-auto max-w-3xl">
        <div className="relative glass-card rounded-3xl p-10 lg:p-16 text-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-marian-light/25 blur-3xl"
          />
          <p className="text-[11px] uppercase tracking-[0.4em] text-gold-deep mb-2 font-medium relative">
            {dayName} · {date}
          </p>
          <p className="text-[10px] uppercase tracking-[0.35em] text-marian/50 mb-6 relative">
            ✦ Today&rsquo;s Prayer
          </p>
          <h2
            id="daily-prayer-heading"
            className="font-serif font-light text-4xl lg:text-6xl text-gradient-marian mb-8 relative tracking-tight leading-[0.95]"
          >
            {prayer.title}
          </h2>
          <div className="flex justify-center mb-10 relative">
            <FleurOrnament size={36} />
          </div>
          <p className="font-sans italic text-xl lg:text-2xl text-charcoal/85 leading-[1.6] relative font-light max-w-2xl mx-auto">
            &ldquo;{prayer.text}&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
