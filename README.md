# Stock Dummy API

Dummy stock data (25 stocks) for a demo Android stock / watchlist app. Prices are fake.

## Endpoints (GitHub Pages)

Base URL: `https://amanjn38.github.io/stock-dummy-api/`

| Endpoint | Returns |
|---|---|
| `GET api/stocks.json` | Array of all stocks |
| `GET api/stocks/{SYMBOL}.json` | Single stock, e.g. `api/stocks/AAPL.json` |

Static hosting: do sorting and search on the client.

## Stock model

```json
{
  "id": "AAPL",
  "symbol": "AAPL",
  "name": "Apple Inc.",
  "sector": "Technology",
  "currency": "USD",
  "price": 227.52,
  "change": 3.01,
  "changePercent": 1.34,
  "previousClose": 224.51,
  "marketCap": 3450000000000
}
```

## Regenerate

Edit `generate.js`, then `node generate.js`.
