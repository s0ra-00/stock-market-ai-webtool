import Link from 'next/link';
import RangeBar from './RangeBar';
import { getLogoSources, handleLogoError } from '../utils/stockLogo';

const COLUMNS = "grid grid-cols-[1fr_auto] sm:grid-cols-[1.4fr_1fr_1.3fr] items-center gap-x-4 gap-y-3 px-5";
const inr = (value) => value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function StockTable({ stocks, getDomain }) {
  return (
    <div className="panel overflow-hidden">
      <div className={`${COLUMNS} border-b border-white/10 py-3 text-sm text-gray-400`}>
        <div>Company</div>
        <div className="text-right">Live price</div>
        <div className="hidden sm:block sm:pl-8">Day range</div>
      </div>

      <div className="thin-scroll max-h-[640px] overflow-y-auto">
        {stocks.map(stock => {
          const logo = getLogoSources(stock.stockId, stock.companyName, getDomain?.(stock.stockId));

          return (
            <Link
              href={`/stock/${stock.stockId}`}
              key={stock.stockId}
              className={`${COLUMNS} group border-b border-white/5 py-4 transition-colors last:border-0 hover:bg-emerald-400/5`}
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1">
                  <img
                    src={logo.primary}
                    alt={`${stock.companyName} logo`}
                    className="h-full w-full object-contain"
                    onError={(e) => handleLogoError(e, logo.secondary, logo.fallback)}
                  />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-semibold text-gray-100 transition-colors group-hover:text-emerald-300">
                    {stock.companyName}
                  </div>
                  <div className="mt-0.5 truncate font-mono text-xs text-gray-500">
                    {stock.stockId.replace('.NS', '')}
                  </div>
                </div>
              </div>

              <div className="text-right font-mono text-lg tabular-nums">₹{inr(stock.currentPrice)}</div>

              <div className="col-span-2 sm:col-span-1 sm:pl-8">
                <RangeBar low={stock.dayLow} high={stock.dayHigh} price={stock.currentPrice} />
                <div className="mt-2 flex justify-between font-mono text-xs tabular-nums">
                  <span className="text-red-400">₹{inr(stock.dayLow)}</span>
                  <span className="text-emerald-400">₹{inr(stock.dayHigh)}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
