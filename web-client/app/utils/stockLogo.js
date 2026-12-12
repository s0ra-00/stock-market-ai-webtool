const KNOWN_DOMAINS = {
  "HDFCBANK.NS": "hdfcbank.com",
  "RELIANCE.NS": "ril.com",
  "ICICIBANK.NS": "icicibank.com",
  "INFY.NS": "infosys.com",
  "ITC.NS": "itcportal.com",
  "TCS.NS": "tcs.com",
  "LT.NS": "larsentoubro.com",
  "AXISBANK.NS": "axisbank.com",
  "KOTAKBANK.NS": "kotak.com",
  "BHARTIARTL.NS": "airtel.in",
  "SBIN.NS": "sbi.co.in",
  "BAJFINANCE.NS": "bajajfinserv.in",
  "BAJAJFINSV.NS": "bajajfinserv.in",
  "INDUSINDBK.NS": "indusind.com",
  "SBILIFE.NS": "sbilife.co.in",
  "HDFCLIFE.NS": "hdfclife.com",
  "JIOFIN.NS": "jfs.in",
  "HCLTECH.NS": "hcltech.com",
  "WIPRO.NS": "wipro.com",
  "TECHM.NS": "techmahindra.com",
  "LTIM.NS": "ltimindtree.com",
  "TATAMOTORS.NS": "tatamotors.com",
  "M&M.NS": "mahindra.com",
  "MARUTI.NS": "marutisuzuki.com",
  "BAJAJ-AUTO.NS": "bajajauto.com",
  "EICHERMOT.NS": "eichermotors.com",
  "HEROMOTOCO.NS": "heromotocorp.com",
  "TVSMOTOR.NS": "tvsmotor.com",
  "HINDUNILVR.NS": "hul.co.in",
  "ASIANPAINT.NS": "asianpaints.com",
  "NESTLEIND.NS": "nestle.in",
  "TITAN.NS": "titancompany.in",
  "BRITANNIA.NS": "britannia.co.in",
  "TATACONSUM.NS": "tataconsumer.com",
  "VBL.NS": "varunpepsi.com",
  "NTPC.NS": "ntpc.co.in",
  "ONGC.NS": "ongcindia.com",
  "POWERGRID.NS": "powergrid.in",
  "COALINDIA.NS": "coalindia.in",
  "TATAPOWER.NS": "tatapower.com",
  "ADANIENT.NS": "adanienterprises.com",
  "TATASTEEL.NS": "tatasteel.com",
  "HINDALCO.NS": "hindalco.com",
  "JSWSTEEL.NS": "jsw.in",
  "VEDL.NS": "vedantalimited.com",
  "JINDALSTEL.NS": "jindalsteelpower.com",
  "SUNPHARMA.NS": "sunpharma.com",
  "DRREDDY.NS": "drreddys.com",
  "CIPLA.NS": "cipla.com",
  "DIVISLAB.NS": "divislabs.com",
  "APOLLOHOSP.NS": "apollohospitals.com",
  "ULTRACEMCO.NS": "ultratechcement.com",
  "GRASIM.NS": "grasim.com",
  "ADANIPORTS.NS": "adaniports.com",
  "DLF.NS": "dlf.in",
  "SIEMENS.NS": "siemens.co.in",
  "HAL.NS": "hal-india.co.in",
  "ZOMATO.NS": "zomato.com",
  "ETERNAL.NS": "eternal.com",
  "SWIGGY.NS": "swiggy.com",
  "PAYTM.NS": "paytm.com",
  "IRCTC.NS": "irctc.co.in",
};

export function getLogoSources(ticker, companyName = "", explicitDomain = "") {
  const upperTicker = (ticker || "").toUpperCase();
  const cleanSymbol = upperTicker.replace(".NS", "").replace(".BO", "").replace("^", "");
  const label = companyName || cleanSymbol || "ST";

  // 1. Primary: Elbstream Ticker Logo CDN (works for global & many major Indian stocks)
  const primary = `https://api.elbstream.com/logos/symbol/${encodeURIComponent(cleanSymbol)}?format=png&size=128`;

  // 2. Secondary: Known domain or inferred domain favicon
  const domain =
    explicitDomain ||
    KNOWN_DOMAINS[upperTicker] ||
    `${cleanSymbol.toLowerCase().replace(/[^a-z0-9]/g, "")}.com`;
  const secondary = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

  // 3. Final Guarantee: Crisp emerald letter avatar (never fails)
  const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    label
  )}&background=059669&color=fff&size=128&bold=true`;

  return { primary, secondary, fallback };
}

export function handleLogoError(e, secondary, fallback) {
  const img = e.currentTarget;
  if (!img.dataset.triedSecondary && secondary) {
    img.dataset.triedSecondary = "true";
    img.src = secondary;
  } else {
    img.onerror = null;
    img.src = fallback;
  }
}