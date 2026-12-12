const Block = ({ className }) => <div className={`animate-pulse rounded-lg bg-gray-700/50 ${className}`} />;

export default function StockLoadingSkeleton() {
  return (
    <div className="app-shell px-4 py-5 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Block className="mb-10 h-8 w-36" />

        <div className="mb-8 flex items-start gap-4">
          <Block className="h-14 w-14 shrink-0" />
          <div className="space-y-3">
            <Block className="h-8 w-56" />
            <Block className="h-4 w-32" />
            <Block className="h-11 w-48" />
          </div>
        </div>

        <Block className="mb-10 h-1 w-full" />

        <div className="grid gap-6 lg:grid-cols-[1.9fr_1fr]">
          <div className="panel flex h-[420px] items-end gap-2 p-6">
            {[40, 52, 46, 61, 68, 59, 73, 80, 66, 77, 86, 82].map((height, idx) => (
              <div key={idx} style={{ height: `${height}%` }} className="flex-1 animate-pulse rounded-t bg-gradient-to-t from-transparent to-emerald-500/20" />
            ))}
          </div>
          <div className="panel flex flex-col items-center justify-center gap-5 p-6">
            <Block className="h-28 w-56 rounded-t-full" />
            <Block className="h-8 w-24" />
            <p className="animate-pulse text-sm text-emerald-400" role="status">Analyzing market and news...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
