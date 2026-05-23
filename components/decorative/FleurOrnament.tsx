type Props = { className?: string; size?: number };

export function FleurOrnament({ className = "", size = 36 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      className={className}
      aria-hidden="true"
    >
      <g stroke="#D4A574" strokeWidth="1" fill="none" strokeLinecap="round">
        <path d="M18 4 C 14 12, 14 18, 18 22 C 22 18, 22 12, 18 4 Z" />
        <path d="M18 32 C 14 24, 14 18, 18 14" />
        <path d="M4 18 C 12 14, 18 14, 22 18" />
        <path d="M32 18 C 24 14, 18 14, 14 18" />
        <circle cx="18" cy="18" r="2" fill="#D4A574" />
      </g>
    </svg>
  );
}
