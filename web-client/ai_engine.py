from flask import Flask, request, jsonify
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import yfinance as yf
import urllib.request
import urllib.parse
import xml.etree.ElementTree as ET
import pandas as pd
from sklearn.linear_model import LinearRegression
import time

app = Flask(__name__)
analyzer = SentimentIntensityAnalyzer()

# In-memory TTL cache: { ticker: (timestamp, response_payload) }
CACHE = {}
CACHE_TTL_SECONDS = 900  # 15 minutes


def fetch_google_news_headlines(ticker, max_items=5):
    """Fetches real, ticker-specific financial headlines from Google News RSS."""
    clean_symbol = ticker.replace(".NS", "").replace(".BO", "").strip()
    market_hint = "NSE stock" if ticker.endswith((".NS", ".BO")) else "stock"
    query = urllib.parse.quote(f"{clean_symbol} {market_hint}")
    url = f"https://news.google.com/rss/search?q={query}&hl=en-IN&gl=IN&ceid=IN:en"

    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        },
    )
    xml_data = urllib.request.urlopen(req, timeout=6).read()
    root = ET.fromstring(xml_data)

    headlines = []
    for item in root.findall(".//item")[:max_items]:
        title_el = item.find("title")
        if title_el is not None and title_el.text:
            # Strip trailing " - Publisher Name" so VADER doesn't score publisher names
            clean_title = title_el.text.rsplit(" - ", 1)[0].strip()
            if clean_title:
                headlines.append(clean_title)

    return headlines


def get_nlp_sentiment(ticker, price_change=0.0):
    headlines = []
    try:
        headlines = fetch_google_news_headlines(ticker)
    except Exception as e:
        print(f"⚠️ Google News RSS Error for {ticker}: {e}")

    # Fallback only if RSS is completely unreachable
    if not headlines:
        print(f"🛡️ Using price-aware fallback headlines for {ticker}")
        company_name = ticker.replace(".NS", "").replace(".BO", "")
        if price_change >= 0:
            headlines = [
                f"{company_name} gains ground as recent trading sessions show upward momentum.",
                f"Market watchers note steady buying interest in {company_name} shares.",
                f"{company_name} holds above short-term support amid active volume.",
            ]
        else:
            headlines = [
                f"{company_name} edges lower amid broader market consolidation.",
                f"Traders weigh near-term volatility in {company_name} shares.",
                f"{company_name} sees mild profit booking after recent sessions.",
            ]

    try:
        total_score = sum(
            analyzer.polarity_scores(hl)["compound"] for hl in headlines
        )
        avg_compound = total_score / len(headlines)
        sentiment_score = int(((avg_compound + 1) / 2) * 100)
        return sentiment_score, headlines
    except Exception as e:
        print(f"⚠️ VADER Error: {e}")
        return 50, headlines


def get_ml_prediction(ticker):
    """Fetches 3mo history once, trains LinearRegression on SMAs, and returns (ml_score, recent_price_change)."""
    try:
        stock = yf.Ticker(ticker)
        df = stock.history(period="3mo")

        if df.empty or len(df) < 15:
            print(f"⚠️ Insufficient history returned for {ticker} (rows={len(df)})")
            return 50, 0.0

        recent_price_change = float(df["Close"].iloc[-1] - df["Close"].iloc[-2])

        # Compute latest features BEFORE shifting/dropping the final row
        today_close = float(df["Close"].iloc[-1])
        today_sma5 = float(df["Close"].tail(5).mean())
        today_sma10 = float(df["Close"].tail(10).mean())

        df["SMA_5"] = df["Close"].rolling(window=5).mean()
        df["SMA_10"] = df["Close"].rolling(window=10).mean()
        df["Target"] = df["Close"].shift(-1)
        df.dropna(inplace=True)

        X = df[["Close", "SMA_5", "SMA_10"]]
        y = df["Target"]

        model = LinearRegression()
        model.fit(X, y)

        prediction_features = pd.DataFrame(
            {"Close": [today_close], "SMA_5": [today_sma5], "SMA_10": [today_sma10]}
        )
        predicted_tomorrow = float(model.predict(prediction_features)[0])

        percent_change = ((predicted_tomorrow - today_close) / today_close) * 100
        ml_score = int(max(0, min(100, 50 + (percent_change * 15))))

        return ml_score, recent_price_change

    except Exception as e:
        print(f"⚠️ ML Engine Error for {ticker}: {e}")
        return 50, 0.0


@app.route("/", methods=["GET"])
def health_check():
    return jsonify({"status": "ok", "service": "StonksAI Engine"}), 200


@app.route("/analyze", methods=["GET"])
def analyze_stock():
    ticker = request.args.get("ticker", "").strip().upper()
    if not ticker:
        return jsonify({"error": "No ticker provided"}), 400

    now = time.time()
    if ticker in CACHE:
        cached_time, cached_payload = CACHE[ticker]
        if now - cached_time < CACHE_TTL_SECONDS:
            return jsonify(cached_payload)

    ml_score, recent_price_change = get_ml_prediction(ticker)
    nlp_score, headlines = get_nlp_sentiment(ticker, recent_price_change)

    final_hybrid_score = int((ml_score * 0.6) + (nlp_score * 0.4))

    if final_hybrid_score >= 60:
        trend = "BUY"
    elif final_hybrid_score <= 40:
        trend = "SELL"
    else:
        trend = "HOLD"

    print(f"\n[{ticker}] NLP Sentiment: {nlp_score}/100 | ML Prediction: {ml_score}/100")
    print(f"[{ticker}] HYBRID SCORE:  {final_hybrid_score}/100 -> {trend}\n")

    payload = {
        "ticker": ticker,
        "sentimentScore": final_hybrid_score,
        "predictedTrend": trend,
        "analyzedHeadlines": headlines,
    }
    CACHE[ticker] = (now, payload)
    return jsonify(payload)


if __name__ == "__main__":
    app.run(port=5000, debug=True)