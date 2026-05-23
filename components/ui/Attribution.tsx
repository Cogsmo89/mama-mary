import type { ImageRef } from "@/lib/constants/images";

export function Attribution({ image }: { image: ImageRef }) {
  return (
    <p className="text-[11px] text-charcoal/50 mt-2 italic">
      <a
        href={image.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-gold/40 hover:text-charcoal/80"
      >
        {image.alt}
      </a>
      {" — "}
      {image.attribution}
    </p>
  );
}
