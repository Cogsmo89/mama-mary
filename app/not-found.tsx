import Link from "next/link";
import { CrossDivider } from "@/components/decorative/CrossDivider";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 bg-ivory">
      <div className="text-center max-w-lg">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-deep mb-4">
          404 — Page Not Found
        </p>
        <h1 className="font-serif text-5xl text-marian mb-6">Pax tecum.</h1>
        <CrossDivider className="my-6" />
        <p className="text-charcoal/75 leading-relaxed mb-10">
          The page you sought has gone with the angels. Yet Mary&rsquo;s mantle
          is wide; come back and rest under it.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-marian text-warm hover:bg-marian-deep text-sm tracking-wider rounded-sm"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
