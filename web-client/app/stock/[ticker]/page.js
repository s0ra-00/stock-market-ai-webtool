"use client";
import StockLoadingSkeleton from "./stockLoadingSkeleton";
import { getLogoSources, handleLogoError } from "../../utils/stockLogo";
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Bell, BookmarkPlus, BrainCircuit, Check, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Brand from '../../components/Brand';
import RangeBar from '../../components/RangeBar';
import ScoreGauge from '../../components/ScoreGauge';
import { use } from 'react';

export default function StockPage({ params }) {
  const unwrappedParams = use(params);
  const ticker = decodeURIComponent(unwrappedParams.ticker);

  const { data: session } = useSession(); 

  const [stockData, setStockData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [goalPrice, setGoalPrice] = useState("");
  
  const [isWatching, setIsWatching] = useState(false);
  const [isAlertSet, setIsAlertSet] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [currentRes, historyRes] = await Promise.all([
          fetch(`/api/fetch-stock?ticker=${ticker}&includeAi=true`).then(res => res.json()),
          fetch(`/api/stock-history?ticker=${ticker}`).then(res => res.json())
        ]);

        if (currentRes.status === "Success") setStockData(currentRes.data);
        if (historyRes.data) setChartData(historyRes.data);

        if (session?.user?.email) {
          const watchRes = await fetch(`/api/watchlist?email=${session.user.email}`).then(res => res.json());
          if (watchRes.watchlist?.includes(ticker)) {
            setIsWatching(true);
          }
        }
      } catch (error) {
        console.error("Failed to load stock data");
      }
      setLoading(false);
    };
    
    if (session !== undefined) loadData(); 
  }, [ticker, session]);

  const handleWatchlist = async () => {
    if (!session) {
      alert("Please login to add stocks to your watchlist!");
      return;
    }

    setIsWatching(!isWatching);

    try {
      await fetch('/api/watchlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: session.user.email, ticker })
      });
    } catch (error) {
      console.error("Failed to update watchlist DB");
    }
  };

  const handleSetAlert = () => {
    if(!goalPrice) return;
    setIsAlertSet(true); 
  };

  if (loading) return <StockLoadingSkeleton />;
  if (!stockData) return (
    <div className="app-shell flex flex-col items-center justify-center gap-6 p-8 text-white">
      <p>Error loading stock.</p>
      <Link href="/" className="btn-primary">Back to Dashboard</Link>
    </div>
  );
  const logo = getLogoSources(ticker, stockData.companyName);
  const trend = stockData.aiAnalysis?.predictedTrend || "HOLD";
  const trendColor = trend === "BUY" ? "text-emerald-400" : trend === "SELL" ? "text-red-400" : "text-yellow-400";
  const headlines = stockData.aiAnalysis?.analyzedHeadlines || [];
  const inr = (value) => value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="app-shell px-4 py-5 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">

        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Brand />
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-emerald-400">
            <ArrowLeft size={18} /> Back to Dashboard
          </Link>
        </div>

        {/* Header Section */}
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5">
              <img
                src={logo.primary}
                alt={`${stockData.companyName} logo`}
                className="h-full w-full object-contain"
                onError={(e) => handleLogoError(e, logo.secondary, logo.fallback)}
              />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{stockData.companyName}</h1>
              <div className="mt-1 font-mono text-sm text-gray-400">{stockData.exchange} · {stockData.stockId}</div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="font-mono text-4xl tabular-nums sm:text-5xl">₹{inr(stockData.currentPrice)}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Live
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleWatchlist}
              aria-pressed={isWatching}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2 transition-colors ${
                isWatching
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                  : 'border-white/15 bg-gray-800/60 hover:border-white/30'
              }`}
            >
              {isWatching ? <Check size={18} /> : <BookmarkPlus size={18} />}
              {isWatching ? 'Watching' : 'Watchlist'}
            </button>

            <div className={`flex items-center gap-2 rounded-xl border bg-gray-800/60 p-1 transition-colors ${
              isAlertSet ? 'border-emerald-500/50 ring-1 ring-emerald-500/50' : 'border-white/15'
            }`}>
              <input
                type="number"
                aria-label="Target price"
                placeholder="Target Price"
                value={goalPrice}
                onChange={(e) => {
                  setGoalPrice(e.target.value);
                  setIsAlertSet(false);
                }}
                className="w-32 bg-transparent px-3 text-sm text-white outline-none"
              />
              <button
                onClick={handleSetAlert}
                aria-label="Set price alert"
                className="rounded-lg bg-emerald-500 p-2 text-emerald-950 transition-colors hover:bg-emerald-400"
              >
                {isAlertSet ? <Check size={16} strokeWidth={3} /> : <Bell size={16} />}
              </button>
            </div>
          </div>
        </div>

        {/* Today's range */}
        <div className="mb-6">
          <RangeBar low={stockData.dayLow} high={stockData.dayHigh} price={stockData.currentPrice} />
          <div className="mt-2 flex justify-between font-mono text-xs tabular-nums text-gray-400">
            <span>Day low ₹{inr(stockData.dayLow)}</span>
            <span>Day high ₹{inr(stockData.dayHigh)}</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.9fr_1fr]">
          {/* Graph */}
          <div className="panel min-w-0 p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-semibold">Closing price</h2>
              {chartData.length > 0 && (
                <span className="text-xs text-gray-500">{chartData[0].date} to {chartData[chartData.length - 1].date}</span>
              )}
            </div>
            <div className="h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.35}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} minTickGap={30} />
                  <YAxis domain={['auto', 'auto']} width={52} axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <Tooltip
                    cursor={{ stroke: '#34d399', strokeDasharray: '4 4' }}
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '10px' }}
                    itemStyle={{ color: '#34d399', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="price" stroke="#34d399" strokeWidth={2.5} fillOpacity={1} fill="url(#colorPrice)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI score */}
          <div className="panel flex flex-col items-center p-6 text-center">
            <h2 className="mb-5 flex items-center gap-2 self-start font-semibold">
              <BrainCircuit size={20} className="text-blue-400" /> AI Sentiment Engine
            </h2>
            <ScoreGauge score={stockData.aiAnalysis?.sentimentScore} />
            <div className="mt-5 text-sm text-gray-400">
              Current trend
              <div className={`text-3xl font-semibold ${trendColor}`}>{trend}</div>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              Our Hybrid ML model combines historical price regression with real-time NLP news analysis.
            </p>
          </div>
        </div>

        {/* Live News Feed */}
        {headlines.length > 0 && (
          <div className="panel my-6 p-6">
            <h2 className="mb-2 font-semibold">Live sources analyzed</h2>
            <ul className="divide-y divide-white/5">
              {headlines.map((headline, idx) => (
                <li key={idx} className="flex items-start gap-3 py-3 text-sm leading-relaxed text-gray-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                  {headline}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
