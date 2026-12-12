// Dial for the hybrid score. Zones mirror the thresholds in ai_engine.py
// (SELL <= 40, BUY >= 60, otherwise HOLD), so keep the two in step.
const TICKS = 41;
const zoneColor = (value) => (value >= 60 ? "#34d399" : value <= 40 ? "#f87171" : "#facc15");

export default function ScoreGauge({ score }) {
  const hasScore = typeof score === "number";

  return (
    <div className="w-full max-w-[260px]">
      <svg viewBox="0 0 240 132" className="w-full" role="img" aria-label={hasScore ? `Hybrid score ${score} out of 100` : "Hybrid score unavailable"}>
        {Array.from({ length: TICKS }, (_, i) => {
          const value = (i / (TICKS - 1)) * 100;
          const angle = Math.PI * (1 - value / 100);
          const point = (r) => [
            (120 + r * Math.cos(angle)).toFixed(2),
            (120 - r * Math.sin(angle)).toFixed(2),
          ];
          const [x1, y1] = point(88);
          const [x2, y2] = point(110);
          const lit = hasScore && value <= score;

          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={zoneColor(lit ? score : value)} strokeOpacity={lit ? 1 : 0.18} strokeWidth="3.5" strokeLinecap="round" />
          );
        })}
        <text x="120" y="108" textAnchor="middle" fill="#fff" fontSize="46" fontWeight="600" fontFamily="var(--font-geist-mono)">
          {hasScore ? score : "—"}
        </text>
        <text x="120" y="128" textAnchor="middle" fill="#9ca3af" fontSize="12">Hybrid score out of 100</text>
      </svg>
      <div className="mt-1 flex justify-between text-xs text-gray-500">
        <span>Sell</span><span>Hold</span><span>Buy</span>
      </div>
    </div>
  );
}
