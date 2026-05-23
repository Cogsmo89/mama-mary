import { CrossDivider } from "@/components/decorative/CrossDivider";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function PageHeader({ eyebrow, title, description }: Props) {
  return (
    <header className="relative text-center pt-24 pb-14 px-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-marian-light/25 blur-[120px]" />
        <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-gold/15 blur-3xl" />
      </div>
      <div className="max-w-3xl mx-auto">
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.3em] text-gold-deep mb-5 font-medium">
            ✦ {eyebrow}
          </p>
        )}
        <h1 className="font-serif uppercase font-medium text-5xl lg:text-7xl text-gradient-marian leading-[0.95] tracking-tight">
          {title}
        </h1>
        <CrossDivider className="my-8" />
        {description && (
          <p className="text-lg text-charcoal/75 leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
