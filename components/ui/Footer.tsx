import Link from "next/link";
import { CrossDivider } from "@/components/decorative/CrossDivider";

export function Footer() {
  return (
    <footer className="mt-24 relative">
      <div className="absolute inset-0 -z-10 bg-marian-gradient" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at top, rgba(228,192,122,0.18), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 text-white/90">
        <CrossDivider className="my-2 [&>svg_path]:stroke-gold-light [&>svg_circle]:fill-gold-light" />
        <div className="grid md:grid-cols-3 gap-10 mt-10">
          <div>
            <h2 className="font-serif text-3xl text-gradient-gold mb-3">Mama Mary</h2>
            <p className="text-sm leading-relaxed text-white/75">
              A devotional companion for the faithful — celebrating the Blessed
              Virgin Mary across continents, devotions, and centuries.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-lg text-gold-light mb-3">Explore</h3>
            <ul className="text-sm space-y-2 text-white/80">
              <li><Link href="/devotions" className="hover:text-gold-light transition-colors">Devotions</Link></li>
              <li><Link href="/apparitions" className="hover:text-gold-light transition-colors">Apparitions</Link></li>
              <li><Link href="/miracles" className="hover:text-gold-light transition-colors">Miracles</Link></li>
              <li><Link href="/prayers" className="hover:text-gold-light transition-colors">Prayers</Link></li>
              <li><Link href="/rosary" className="hover:text-gold-light transition-colors">Pray the Rosary</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-lg text-gold-light mb-3">A Final Word</h3>
            <p className="italic text-white/85 leading-relaxed font-sans text-base">
              &ldquo;Behold your mother.&rdquo;
              <br />
              <span className="not-italic text-xs text-white/55 mt-1 block">— John 19:27</span>
            </p>
          </div>
        </div>
        <p className="text-xs text-white/45 mt-12 text-center">
          Built with reverence. Imagery courtesy of Wikimedia Commons.{" "}
          <Link href="/about" className="underline decoration-gold-light/60 hover:text-gold-light">About this site</Link>.
        </p>
      </div>
    </footer>
  );
}
