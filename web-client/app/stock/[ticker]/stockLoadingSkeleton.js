export default function StockLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button Placeholder */}
        <div className="h-5 w-40 rounded bg-gray-800 animate-pulse mb-6" />

        {/* Header Section (Matches your logo + price + Watchlist/Alert buttons) */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-gray-700 animate-pulse shrink-0" />
            <div className="space-y-2.5">
              <div className="h-4 w-32 rounded bg-gray-800 animate-pulse" />
              <div className="h-9 w-56 rounded-lg bg-gray-800 animate-pulse" />
              <div className="flex items-center gap-3 pt-1">
                <div className="h-8 w-32 rounded bg-gray-800 animate-pulse" />
                <div className="h-6 w-12 rounded bg-emerald-900/30 animate-pulse" />
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="h-10 w-28 rounded-lg bg-gray-800 border border-gray-700 animate-pulse" />
            <div className="h-10 w-44 rounded-lg bg-gray-800 border border-gray-700 animate-pulse" />
          </div>
        </div>

        {/* Graph Card (Matches your h-[400px] Recharts container) */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 mb-8 shadow-2xl h-[400px] flex flex-col justify-between">
          <div className="flex-1 flex items-end gap-2.5 pt-6 px-2 border-b border-l border-gray-700/80">
            {[40, 52, 46, 61, 68, 59, 73, 80, 66, 77, 86, 82, 90, 76, 85, 93].map(
              (height, idx) => (
                <div
                  key={idx}
                  style={{ height: `${height}%` }}
                  className="flex-1 rounded-t bg-gradient-to-t from-gray-700/30 to-emerald-500/20 animate-pulse"
                />
              )
            )}
          </div>
          <div className="flex justify-between pt-3 px-2">
            {[1, 2, 3, 4, 5].map((tick) => (
              <div key={tick} className="h-3 w-12 rounded bg-gray-700/70 animate-pulse" />
            ))}
          </div>
        </div>

        {/* AI Sentiment Engine Card (Matches your BrainCircuit + Trend/Score + Headlines card) */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 flex items-start gap-4 mb-8">
          <div className="bg-blue-900/30 p-3 rounded-lg w-12 h-12 shrink-0 animate-pulse" />
          <div className="w-full space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="h-6 w-48 rounded bg-gray-700 animate-pulse" />
                <span className="text-xs font-mono text-emerald-400 animate-pulse">
                  ANALYZING MARKET &amp; NEWS...
                </span>
              </div>
              <div className="h-4 w-3/4 rounded bg-gray-700/60 animate-pulse" />
            </div>

            <div className="flex gap-4">
              <div className="h-8 w-36 rounded-md bg-gray-700 animate-pulse" />
              <div className="h-8 w-36 rounded-md bg-gray-700 animate-pulse" />
            </div>

            <div className="pt-4 border-t border-gray-700/70 space-y-3">
              <div className="h-3 w-40 rounded bg-gray-700/80 animate-pulse" />
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-2.5 w-2.5 rounded-xs bg-blue-500/50 animate-pulse shrink-0" />
                  <div className="h-4 w-5/6 rounded bg-gray-700/70 animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}