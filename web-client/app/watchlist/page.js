"use client";
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { ArrowLeft, BookmarkMinus } from 'lucide-react';
import Brand from '../components/Brand';
import StockTable from '../components/StockTable';

export default function Watchlist() {
  const { data: session, status } = useSession();
  const [watchlistedStocks, setWatchlistedStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyWatchlist = async () => {
      if (!session?.user?.email) return;

      try {
        const res = await fetch(`/api/watchlist?email=${session.user.email}`);
        const data = await res.json();
        
        const myTickers = data.watchlist || [];

        if (myTickers.length > 0) {
          const promises = myTickers.map(ticker => 
            fetch(`/api/fetch-stock?ticker=${ticker}`).then(res => res.json())
          );
          const results = await Promise.all(promises);
          const validStocks = results.filter(r => r.status === "Success").map(r => r.data);
          setWatchlistedStocks(validStocks);
        }
      } catch (error) {
        console.error("Failed to fetch watchlist");
      }
      setLoading(false);
    };

    if (status === 'authenticated') {
      fetchMyWatchlist();
    } else if (status === 'unauthenticated') {
      setLoading(false);
    }
  }, [session, status]);

  if (status === 'unauthenticated') {
    return (
      <div className="app-shell flex flex-col items-center justify-center p-4 text-center text-white">
        <Brand className="mb-6" />
        <h2 className="mb-6 text-2xl font-semibold">You must be logged in to view your Watchlist.</h2>
        <Link href="/login" className="btn-primary">Log In</Link>
      </div>
    );
  }

  return (
    <div className="app-shell px-4 py-5 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">

        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Brand />
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-emerald-400">
            <ArrowLeft size={18} /> Back to Dashboard
          </Link>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">My Watchlist</h1>
        <p className="mt-1 mb-8 text-gray-400">Track your favorite assets in real-time.</p>

        {loading ? (
          <p className="animate-pulse py-10 text-lg text-gray-400">Loading your saved stocks...</p>
        ) : watchlistedStocks.length === 0 ? (
          <div className="panel flex flex-col items-center p-12 text-center">
            <BookmarkMinus size={40} className="mb-4 text-emerald-400" />
            <h3 className="text-xl font-semibold text-gray-200">Your watchlist is empty</h3>
            <p className="mt-2 mb-6 text-gray-500">Search for stocks on the dashboard to add them here.</p>
            <Link href="/" className="btn-primary">Explore Stocks</Link>
          </div>
        ) : (
          <StockTable stocks={watchlistedStocks} />
        )}
      </div>
    </div>
  );
}
