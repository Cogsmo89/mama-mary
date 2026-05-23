import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { ImageRef } from "@/lib/constants/images";

type Props = {
  href: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: ImageRef;
  className?: string;
};

export function Card({ href, title, subtitle, description, image, className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative block rounded-3xl overflow-hidden glass-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glass-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        className
      )}
    >
      {/* corner ornament */}
      <span className="pointer-events-none absolute top-3 right-3 z-20 w-9 h-9 rounded-full glass-pill flex items-center justify-center text-marian-deep opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-300">
        <ArrowUpRight size={16} />
      </span>

      {image && (
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-110 transition-transform duration-[1200ms] ease-out"
          />
          {/* dark gradient bottom for text contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-marian-deep/85 via-marian-deep/15 to-transparent" />
          {/* gold hairline */}
          <div className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-light to-transparent opacity-70" />

          {/* overlay title */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            {subtitle && (
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-light mb-2 font-semibold">
                {subtitle}
              </p>
            )}
            <h3 className="font-serif uppercase font-medium text-2xl lg:text-3xl tracking-tight leading-tight">
              {title}
            </h3>
          </div>
        </div>
      )}

      {description && (
        <div className="p-6 lg:p-7 relative">
          {!image && (
            <>
              {subtitle && (
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold-deep mb-2 font-semibold">
                  {subtitle}
                </p>
              )}
              <h3 className="font-serif uppercase font-medium text-2xl text-marian-deep mb-3 tracking-tight">
                {title}
              </h3>
            </>
          )}
          <p className="text-sm text-charcoal/75 leading-relaxed line-clamp-3">
            {description}
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-marian-deep font-semibold opacity-70 group-hover:opacity-100 transition-opacity">
            Read More
            <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      )}
    </Link>
  );
}
