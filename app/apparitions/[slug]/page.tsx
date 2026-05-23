import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { apparitions, getApparition } from "@/lib/utils/content";
import { APPARITION_IMAGES } from "@/lib/constants/images";
import { CrossDivider } from "@/components/decorative/CrossDivider";
import { Attribution } from "@/components/ui/Attribution";
import { ChevronLeft, MapPin, Calendar, Users, ShieldCheck, Plane } from "lucide-react";

export async function generateStaticParams() {
  return apparitions.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const a = getApparition(params.slug);
  if (!a) return { title: "Apparition" };
  return {
    title: a.title,
    description: `${a.title} — ${a.location}, ${a.year}.`,
  };
}

export default function ApparitionDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const a = getApparition(params.slug);
  if (!a) notFound();
  const image = APPARITION_IMAGES[a.slug];

  return (
    <article className="bg-ivory">
      <div className="mx-auto max-w-4xl px-6 pt-10">
        <Link href="/apparitions" className="inline-flex items-center text-sm text-marian/80 hover:text-marian">
          <ChevronLeft size={16} className="mr-1" /> All Apparitions
        </Link>
      </div>

      <header className="mx-auto max-w-4xl px-6 pt-10 pb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-deep mb-3">
          {a.country} · {a.continent}
        </p>
        <h1 className="font-serif text-5xl lg:text-6xl text-marian-deep leading-tight mb-4">
          {a.title}
        </h1>
        <p className="text-lg italic text-charcoal/70">{a.location}</p>
      </header>

      {image && (
        <figure className="mx-auto max-w-4xl px-6">
          <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
            <Image src={image.url} alt={image.alt} fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
          </div>
          <Attribution image={image} />
        </figure>
      )}

      <div className="mx-auto max-w-3xl px-6 mt-12 grid sm:grid-cols-2 gap-4 text-sm">
        <FactRow icon={<Calendar size={14} />} label="Year" value={a.year} />
        <FactRow icon={<MapPin size={14} />} label="Location" value={a.location} />
        <FactRow icon={<Users size={14} />} label="Visionaries" value={a.visionaries.join(", ")} />
        <FactRow icon={<Calendar size={14} />} label="Feast" value={a.feast} />
      </div>

      <CrossDivider />

      <div className="mx-auto max-w-3xl px-6 pb-20 prose-marian space-y-12">
        <section>
          <h2 className="font-serif text-3xl text-marian mb-4">The Account</h2>
          <p className="dropcap leading-[1.85]">{a.story}</p>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-marian mb-4">Her Words</h2>
          <ul className="space-y-4">
            {a.messages.map((m, i) => (
              <li
                key={i}
                className="border-l-2 border-gold pl-5 py-1 italic font-sans font-light text-lg text-charcoal/85 leading-relaxed"
              >
                {m}
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-warm p-8 rounded-sm border border-gold/20">
          <div className="flex items-start gap-3 mb-3">
            <ShieldCheck className="text-marian shrink-0 mt-1" size={20} />
            <h2 className="font-serif text-2xl text-marian">Vatican Approval</h2>
          </div>
          <p className="text-charcoal/85 leading-relaxed">{a.approval}</p>
        </section>

        <section>
          <div className="flex items-start gap-3 mb-3">
            <Plane className="text-marian shrink-0 mt-1" size={20} />
            <h2 className="font-serif text-3xl text-marian">Pilgrimage</h2>
          </div>
          <p className="text-charcoal/85 leading-relaxed">{a.pilgrimage}</p>
        </section>
      </div>
    </article>
  );
}

function FactRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-warm border border-gold/20 rounded-sm p-4">
      <div className="flex items-center gap-2 text-gold-deep text-xs uppercase tracking-[0.18em] mb-1">
        {icon}
        {label}
      </div>
      <p className="text-charcoal/85">{value}</p>
    </div>
  );
}
