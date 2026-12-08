// Generates db.json (for my-json-server) and static JSON files (for GitHub Pages).
const fs = require("fs");
const path = require("path");

const RAW = [
  ["AAPL", "Apple Inc.", "Technology", 227.52, 1.34, 3.45e12],
  ["MSFT", "Microsoft Corporation", "Technology", 438.11, -0.82, 3.26e12],
  ["GOOGL", "Alphabet Inc.", "Technology", 176.43, 2.11, 2.17e12],
  ["AMZN", "Amazon.com, Inc.", "Consumer Cyclical", 198.27, -1.45, 2.08e12],
  ["META", "Meta Platforms, Inc.", "Technology", 583.17, 3.02, 1.47e12],
  ["NVDA", "NVIDIA Corporation", "Technology", 138.25, 4.67, 3.39e12],
  ["TSLA", "Tesla, Inc.", "Consumer Cyclical", 251.44, -3.28, 8.02e11],
  ["NFLX", "Netflix, Inc.", "Communication Services", 702.85, 0.56, 3.01e11],
  ["AMD", "Advanced Micro Devices, Inc.", "Technology", 156.72, -2.04, 2.54e11],
  ["INTC", "Intel Corporation", "Technology", 22.63, -0.97, 9.76e10],
  ["ORCL", "Oracle Corporation", "Technology", 172.94, 1.12, 4.79e11],
  ["CRM", "Salesforce, Inc.", "Technology", 289.61, 0.38, 2.77e11],
  ["ADBE", "Adobe Inc.", "Technology", 512.08, -1.76, 2.27e11],
  ["XOM", "Exxon Mobil Corporation", "Energy", 118.35, 0.92, 5.21e11],
  ["CVX", "Chevron Corporation", "Energy", 154.27, -0.64, 2.81e11],
  ["COP", "ConocoPhillips", "Energy", 108.49, 1.58, 1.41e11],
  ["SLB", "Schlumberger Limited", "Energy", 42.16, -2.31, 5.96e10],
  ["BP", "BP p.l.c.", "Energy", 30.84, 0.27, 8.42e10],
  ["SHEL", "Shell plc", "Energy", 66.12, -0.45, 2.07e11],
  ["NEE", "NextEra Energy, Inc.", "Utilities", 78.93, 2.46, 1.62e11],
  ["JPM", "JPMorgan Chase & Co.", "Financial Services", 221.48, 0.71, 6.24e11],
  ["V", "Visa Inc.", "Financial Services", 289.33, -0.29, 5.63e11],
  ["JNJ", "Johnson & Johnson", "Healthcare", 156.81, 0.18, 3.77e11],
  ["WMT", "Walmart Inc.", "Consumer Defensive", 83.57, 1.05, 6.71e11],
  ["KO", "The Coca-Cola Company", "Consumer Defensive", 63.94, -0.53, 2.75e11],
];

const round2 = (n) => Math.round(n * 100) / 100;

const stocks = RAW.map(([symbol, name, sector, price, changePercent, marketCap]) => {
  const previousClose = round2(price / (1 + changePercent / 100));
  return {
    id: symbol,
    symbol,
    name,
    sector,
    currency: "USD",
    price,
    change: round2(price - previousClose),
    changePercent,
    previousClose,
    marketCap,
  };
});

const out = __dirname;
fs.writeFileSync(path.join(out, "db.json"), JSON.stringify({ stocks }, null, 2) + "\n");

// Static API for GitHub Pages
const apiDir = path.join(out, "api", "stocks");
fs.mkdirSync(apiDir, { recursive: true });
fs.writeFileSync(path.join(out, "api", "stocks.json"), JSON.stringify(stocks, null, 2) + "\n");
for (const s of stocks) {
  fs.writeFileSync(path.join(apiDir, `${s.symbol}.json`), JSON.stringify(s, null, 2) + "\n");
}
console.log(`Generated ${stocks.length} stocks`);
