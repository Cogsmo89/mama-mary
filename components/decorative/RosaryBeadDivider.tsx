type Props = { className?: string };

export function RosaryBeadDivider({ className = "" }: Props) {
  return (
    <div
      className={`flex items-center justify-center my-8 ${className}`}
      aria-hidden="true"
    >
      <svg width="240" height="14" viewBox="0 0 240 14" fill="none">
        <line x1="10" y1="7" x2="230" y2="7" stroke="#D4A574" strokeWidth="0.8" opacity="0.5" />
        {[20, 60, 100, 120, 140, 180, 220].map((cx, i) => (
          <circle
            key={i}
            cx={cx}
            cy="7"
            r={i === 3 ? "4" : "2.5"}
            fill={i === 3 ? "#1E3A8A" : "#D4A574"}
          />
        ))}
      </svg>
    </div>
  );
}
