import { getDailyQuote } from "@/lib/utils/content";
import { RosaryBeadDivider } from "@/components/decorative/RosaryBeadDivider";

export function QuoteRotator() {
  const q = getDailyQuote();
  return (
    <section
      className="relative py-24 px-6 overflow-hidden"
      aria-labelledby="quote-heading"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-marian-gradient"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(228,192,122,0.25), transparent 40%), radial-gradient(circle at 80% 80%, rgba(111,160,255,0.35), transparent 50%)",
        }}
      />
      <div className="mx-auto max-w-3xl text-center relative">
        <h2 id="quote-heading" className="sr-only">
          Quote of the day
        </h2>
        <RosaryBeadDivider className="my-2 [&_circle]:fill-gold-light" />
        <blockquote className="font-sans text-2xl lg:text-4xl italic font-light leading-[1.4] mt-10 text-white/95">
          &ldquo;{q.text}&rdquo;
        </blockquote>
        <p className="mt-8 text-sm tracking-[0.3em] uppercase text-gold-light font-medium">
          — {q.author}
        </p>
      </div>
    </section>
  );
}
