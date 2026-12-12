import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const url = `https://query2.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(
      query
    )}&quotesCount=10&newsCount=0&enableFuzzyQuery=true`;

    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      next: { revalidate: 3600 }, // Cache identical queries for 1 hour
    });

    if (!res.ok) {
      return NextResponse.json({ results: [] });
    }

    const data = await res.json();
    const quotes = data.quotes || [];

    // Filter to equities/indices and prioritize NSE/BSE Indian stocks first
    const formatted = quotes
      .filter((q) => q.symbol && (q.quoteType === "EQUITY" || q.quoteType === "INDEX"))
      .sort((a, b) => {
        const aIndian = a.symbol.endsWith(".NS") || a.symbol.endsWith(".BO") ? 0 : 1;
        const bIndian = b.symbol.endsWith(".NS") || b.symbol.endsWith(".BO") ? 0 : 1;
        return aIndian - bIndian;
      })
      .slice(0, 8)
      .map((q) => ({
        symbol: q.symbol,
        name: q.shortname || q.longname || q.symbol,
        exchange: q.exchDisp || q.exchange || "",
      }));

    return NextResponse.json({ results: formatted });
  } catch (error) {
    console.error("Stock search error:", error);
    return NextResponse.json({ results: [] });
  }
}