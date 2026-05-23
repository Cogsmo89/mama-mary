import { Hero } from "@/components/sections/Hero";
import { DailyPrayer } from "@/components/sections/DailyPrayer";
import { FeaturedDevotions } from "@/components/sections/FeaturedDevotions";
import { MiraclesPreview } from "@/components/sections/MiraclesPreview";
import { QuoteRotator } from "@/components/sections/QuoteRotator";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DailyPrayer />
      <FeaturedDevotions />
      <QuoteRotator />
      <MiraclesPreview />
    </>
  );
}
