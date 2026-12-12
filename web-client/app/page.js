"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import { getLogoSources, handleLogoError } from "./utils/stockLogo";
import Brand from "./components/Brand";
import RangeBar from "./components/RangeBar";
import StockTable from "./components/StockTable";

const STOCK_DIRECTORY = [
  { symbol: 'HDFCBANK.NS', name: 'HDFC Bank', domain: 'hdfcbank.com' },
  { symbol: 'RELIANCE.NS', name: 'Reliance Industries', domain: 'ril.com' },
  { symbol: 'ICICIBANK.NS', name: 'ICICI Bank', domain: 'icicibank.com' },
  { symbol: 'INFY.NS', name: 'Infosys', domain: 'infosys.com' },
  { symbol: 'ITC.NS', name: 'ITC Limited', domain: 'itcportal.com' },
  { symbol: 'TCS.NS', name: 'Tata Consultancy Services', domain: 'tcs.com' },
  { symbol: 'LT.NS', name: 'Larsen & Toubro', domain: 'larsentoubro.com' },
  { symbol: 'AXISBANK.NS', name: 'Axis Bank', domain: 'axisbank.com' },
  { symbol: 'KOTAKBANK.NS', name: 'Kotak Mahindra Bank', domain: 'kotak.com' },
  { symbol: 'BHARTIARTL.NS', name: 'Bharti Airtel', domain: 'airtel.in' },
  { symbol: 'SBIN.NS', name: 'State Bank of India', domain: 'sbi.co.in' },
  { symbol: 'BAJFINANCE.NS', name: 'Bajaj Finance', domain: 'bajajfinserv.in' },
  { symbol: 'BAJAJFINSV.NS', name: 'Bajaj Finserv', domain: 'bajajfinserv.in' },
  { symbol: 'INDUSINDBK.NS', name: 'IndusInd Bank', domain: 'indusind.com' },
  { symbol: 'SBILIFE.NS', name: 'SBI Life Insurance', domain: 'sbilife.co.in' },
  { symbol: 'HDFCLIFE.NS', name: 'HDFC Life', domain: 'hdfclife.com' },
  { symbol: 'JIOFIN.NS', name: 'Jio Financial Services', domain: 'jfs.in' },
  { symbol: 'HCLTECH.NS', name: 'HCL Technologies', domain: 'hcltech.com' },
  { symbol: 'WIPRO.NS', name: 'Wipro Limited', domain: 'wipro.com' },
  { symbol: 'TECHM.NS', name: 'Tech Mahindra', domain: 'techmahindra.com' },
  { symbol: 'LTIM.NS', name: 'LTIMindtree', domain: 'ltimindtree.com' },
  { symbol: 'TATAMOTORS.NS', name: 'Tata Motors', domain: 'tatamotors.com' },
  { symbol: 'M&M.NS', name: 'Mahindra & Mahindra', domain: 'mahindra.com' },
  { symbol: 'MARUTI.NS', name: 'Maruti Suzuki', domain: 'marutisuzuki.com' },
  { symbol: 'BAJAJ-AUTO.NS', name: 'Bajaj Auto', domain: 'bajajauto.com' },
  { symbol: 'EICHERMOT.NS', name: 'Eicher Motors', domain: 'eichermotors.com' },
  { symbol: 'HEROMOTOCO.NS', name: 'Hero MotoCorp', domain: 'heromotocorp.com' },
  { symbol: 'TVSMOTOR.NS', name: 'TVS Motor Company', domain: 'tvsmotor.com' },
  { symbol: 'HINDUNILVR.NS', name: 'Hindustan Unilever', domain: 'hul.co.in' },
  { symbol: 'ASIANPAINT.NS', name: 'Asian Paints', domain: 'asianpaints.com' },
  { symbol: 'NESTLEIND.NS', name: 'Nestle India', domain: 'nestle.in' },
  { symbol: 'TITAN.NS', name: 'Titan Company', domain: 'titancompany.in' },
  { symbol: 'BRITANNIA.NS', name: 'Britannia Industries', domain: 'britannia.co.in' },
  { symbol: 'TATACONSUM.NS', name: 'Tata Consumer Products', domain: 'tataconsumer.com' },
  { symbol: 'VBL.NS', name: 'Varun Beverages', domain: 'varunpepsi.com' },
  { symbol: 'NTPC.NS', name: 'NTPC Limited', domain: 'ntpc.co.in' },
  { symbol: 'ONGC.NS', name: 'Oil & Natural Gas Corp', domain: 'ongcindia.com' },
  { symbol: 'POWERGRID.NS', name: 'Power Grid Corp', domain: 'powergrid.in' },
  { symbol: 'COALINDIA.NS', name: 'Coal India', domain: 'coalindia.in' },
  { symbol: 'TATAPOWER.NS', name: 'Tata Power', domain: 'tatapower.com' },
  { symbol: 'ADANIENT.NS', name: 'Adani Enterprises', domain: 'adanienterprises.com' },
  { symbol: 'TATASTEEL.NS', name: 'Tata Steel', domain: 'tatasteel.com' },
  { symbol: 'HINDALCO.NS', name: 'Hindalco Industries', domain: 'hindalco.com' },
  { symbol: 'JSWSTEEL.NS', name: 'JSW Steel', domain: 'jsw.in' },
  { symbol: 'VEDL.NS', name: 'Vedanta Limited', domain: 'vedantalimited.com' },
  { symbol: 'JINDALSTEL.NS', name: 'Jindal Steel & Power', domain: 'jindalsteelpower.com' },
  { symbol: 'SUNPHARMA.NS', name: 'Sun Pharmaceutical', domain: 'sunpharma.com' },
  { symbol: 'DRREDDY.NS', name: 'Dr. Reddy\'s Labs', domain: 'drreddys.com' },
  { symbol: 'CIPLA.NS', name: 'Cipla Limited', domain: 'cipla.com' },
  { symbol: 'DIVISLAB.NS', name: 'Divi\'s Laboratories', domain: 'divislabs.com' },
  { symbol: 'APOLLOHOSP.NS', name: 'Apollo Hospitals', domain: 'apollohospitals.com' },
  { symbol: 'ULTRACEMCO.NS', name: 'UltraTech Cement', domain: 'ultratechcement.com' },
  { symbol: 'GRASIM.NS', name: 'Grasim Industries', domain: 'grasim.com' },
  { symbol: 'ADANIPORTS.NS', name: 'Adani Ports', domain: 'adaniports.com' },
  { symbol: 'DLF.NS', name: 'DLF Limited', domain: 'dlf.in' },
  { symbol: 'SIEMENS.NS', name: 'Siemens India', domain: 'siemens.co.in' },
  { symbol: 'HAL.NS', name: 'Hindustan Aeronautics', domain: 'hal-india.co.in' },
  { symbol: 'ZOMATO.NS', name: 'Zomato Ltd', domain: 'zomato.com' },
  { symbol: 'PAYTM.NS', name: 'Paytm (One97)', domain: 'paytm.com' },
  { symbol: 'IRCTC.NS', name: 'IRCTC', domain: 'irctc.co.in' }
];

const TOP_STOCKS = STOCK_DIRECTORY.slice(0, 12).map(s => s.symbol);

const MARKET_INDICES = [
  { symbol: '^NSEI', name: 'NIFTY 50' },
  { symbol: '^BSESN', name: 'SENSEX' },
  { symbol: '^NSEBANK', name: 'BANKNIFTY' },
  { symbol: '^CNXIT', name: 'NIFTY IT' }
];

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stocks, setStocks] = useState([]);
  const [indices, setIndices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [liveResults, setLiveResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        const stockPromises = TOP_STOCKS.map(ticker => 
          fetch(`/api/fetch-stock?ticker=${ticker}`).then(res => res.json())
        );
        const indexPromises = MARKET_INDICES.map(idx => 
          fetch(`/api/fetch-stock?ticker=${idx.symbol}`).then(res => res.json())
        );

        const [stockResults, indexResults] = await Promise.all([
          Promise.all(stockPromises), 
          Promise.all(indexPromises)
        ]);

        setStocks(stockResults.filter(r => r.status === "Success").map(r => r.data));
        
        const validIndices = indexResults
          .filter(r => r.status === "Success")
          .map(r => {
            const match = MARKET_INDICES.find(m => m.symbol === r.data.stockId);
            return { ...r.data, displayName: match?.name || r.data.stockId };
          });
        setIndices(validIndices);

      } catch (error) {
        console.error("Failed to fetch market data");
      }
      setLoading(false);
    };
    fetchMarketData();
  }, []);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (trimmed.length < 2) {
      setLiveResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search-stocks?q=${encodeURIComponent(trimmed)}`);
        const data = await res.json();
        setLiveResults(data.results || []);
      } catch (err) {
        console.error("Search fetch failed:", err);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const localMatches = STOCK_DIRECTORY.filter(
    (stock) =>
      searchQuery &&
      (stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const mergedResults = [...localMatches];
  for (const item of liveResults) {
    if (!mergedResults.some((existing) => existing.symbol === item.symbol)) {
      mergedResults.push(item);
    }
  }
  const searchResults = mergedResults.slice(0, 7);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && searchQuery.trim() !== '') {
      let formatTicker = searchQuery.toUpperCase();
      if (!formatTicker.includes('.') && !formatTicker.startsWith('^')) {
        formatTicker += '.NS';
      }
      router.push(`/stock/${formatTicker}`);
    }
  };

  return (
    <div className="app-shell px-4 py-5 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Navbar */}
        <nav className="relative z-50 mb-8 flex flex-wrap items-center justify-between gap-4">
          <Brand />

          <div className="relative order-last w-full md:order-none md:mx-6 md:w-auto md:flex-1">
            <div className="group relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-emerald-400" size={18} />
              <input
                type="text"
                aria-label="Search stocks"
                placeholder="Search by name or ticker, e.g. Reliance, Swiggy"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="field"
                style={{ paddingLeft: '2.75rem' }}
              />
            </div>

            {(searchResults.length > 0 || (isSearching && searchQuery.trim().length >= 2)) && (
              <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-gray-900/95 shadow-2xl backdrop-blur-xl">
                {isSearching && searchResults.length === 0 && (
                  <div className="animate-pulse p-4 text-sm text-gray-400">
                    Searching NSE, BSE &amp; global markets...
                  </div>
                )}
                {searchResults.map((result) => {
                  const logo = getLogoSources(result.symbol, result.name, result.domain);

                  return (
                    <Link
                      href={`/stock/${result.symbol}`}
                      key={result.symbol}
                      className="flex items-center justify-between gap-3 border-b border-white/5 p-3 transition-colors last:border-0 hover:bg-emerald-400/10"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5">
                          <img
                            src={logo.primary}
                            alt={`${result.name} logo`}
                            className="h-full w-full object-contain"
                            onError={(e) => handleLogoError(e, logo.secondary, logo.fallback)}
                          />
                        </div>
                        <div className="overflow-hidden">
                          <div className="truncate text-sm font-semibold text-gray-100">{result.name}</div>
                          <div className="font-mono text-xs text-gray-400">{result.symbol}</div>
                        </div>
                      </div>
                      {result.exchange && (
                        <span className="shrink-0 rounded-md border border-white/10 px-2 py-0.5 font-mono text-[11px] text-gray-400">
                          {result.exchange}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            {status === 'authenticated' ? (
              <>
                <span className="hidden max-w-44 truncate text-sm text-gray-400 lg:inline-block">
                  {session.user.email}
                </span>
                <button onClick={() => signOut()} className="text-sm font-medium transition-colors hover:text-red-400">
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="text-sm font-medium transition-colors hover:text-emerald-400">
                Login
              </Link>
            )}
            <Link href="/watchlist" className="btn-primary text-sm">Watchlist</Link>
          </div>
        </nav>

        {/* Market indices */}
        <div className="mb-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {loading ? (
            MARKET_INDICES.map(idx => (
              <div key={idx.symbol} className="panel animate-pulse p-4">
                <div className="text-sm text-gray-500">{idx.name}</div>
                <div className="mt-2 h-7 w-28 rounded bg-gray-700/60" />
                <div className="mt-4 h-1 rounded-full bg-gray-700/60" />
              </div>
            ))
          ) : (
            indices.map(idx => {
              const isPositive = idx.currentPrice > ((idx.dayHigh + idx.dayLow) / 2);
              const colorClass = isPositive ? "text-emerald-400" : "text-red-400";

              return (
                <Link href={`/stock/${idx.stockId}`} key={idx.stockId} className="panel p-4 transition-colors hover:border-emerald-400/40">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">{idx.displayName}</span>
                    <span className={`${colorClass} text-xs`}>{isPositive ? "▲" : "▼"}</span>
                  </div>
                  <div className="mt-1 mb-3 font-mono text-lg tabular-nums sm:text-2xl">
                    {idx.currentPrice.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                  </div>
                  <RangeBar low={idx.dayLow} high={idx.dayHigh} price={idx.currentPrice} />
                </Link>
              );
            })
          )}
        </div>

        {/* Main Content */}
        <h2 className="mb-4 text-xl font-semibold tracking-tight">Top Movers on StonksAI</h2>

        {loading ? (
          <div className="panel animate-pulse space-y-4 p-5" aria-label="Loading stocks">
            {[1, 2, 3, 4, 5, 6].map(row => (
              <div key={row} className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-gray-700/60" />
                <div className="h-4 w-1/3 rounded bg-gray-700/60" />
                <div className="ml-auto h-4 w-24 rounded bg-gray-700/60" />
              </div>
            ))}
          </div>
        ) : (
          <StockTable
            stocks={stocks}
            getDomain={(id) => STOCK_DIRECTORY.find(s => s.symbol === id)?.domain}
          />
        )}

        {/* Attribution Footer */}
        <footer className="mt-10 border-t border-white/10 pt-4 text-center text-xs text-gray-500">
          Market data via Yahoo Finance •{" "}
          <a
            href="https://elbstream.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-gray-300"
          >
            Logos by Elbstream
          </a>
        </footer>
      </div>
    </div>
  );
}
