export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div
      role="status"
      aria-label={label}
      className="flex flex-col items-center justify-center py-24"
    >
      <svg
        className="animate-spin"
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
      >
        <circle cx="18" cy="18" r="14" stroke="#D4A574" strokeWidth="2" opacity="0.25" />
        <path
          d="M32 18 A14 14 0 0 0 18 4"
          stroke="#1E3A8A"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <span className="mt-3 text-xs uppercase tracking-[0.2em] text-charcoal/60">
        {label}
      </span>
    </div>
  );
}
