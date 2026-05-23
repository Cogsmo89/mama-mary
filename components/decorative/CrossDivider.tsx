type Props = { className?: string };

export function CrossDivider({ className = "" }: Props) {
  return (
    <div
      className={`flex items-center justify-center gap-4 my-10 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-24 bg-gradient-to-r from-transparent to-gold/60" />
      <svg
        width="22"
        height="32"
        viewBox="0 0 22 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11 1 L11 31 M3 11 L19 11"
          stroke="#D4A574"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="11" cy="11" r="2.5" fill="#D4A574" />
      </svg>
      <span className="h-px w-24 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
