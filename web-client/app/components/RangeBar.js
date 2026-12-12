// Shows where the current price sits between today's low and high.
export default function RangeBar({ low, high, price }) {
  const span = high - low;
  const position = span > 0 ? Math.min(100, Math.max(0, ((price - low) / span) * 100)) : 50;

  return (
    <div
      className="relative h-1 rounded-full bg-gradient-to-r from-red-400/60 via-gray-600 to-emerald-400/70"
      role="img"
      aria-label={`Price is ${Math.round(position)}% of the way from today's low to today's high`}
    >
      <span
        className="absolute top-1/2 h-3 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
        style={{ left: `${position}%` }}
      />
    </div>
  );
}
