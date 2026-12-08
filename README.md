# Stock Dummy API

Dummy stock data (25 stocks) for a demo Android stock / watchlist app. Prices are fake.

## Option A: GitHub Pages (static, most reliable)

Base URL: `https://amanjn38.github.io/stock-dummy-api/`

| Endpoint | Returns |
|---|---|
| `GET api/stocks.json` | Array of all stocks |
| `GET api/stocks/{SYMBOL}.json` | Single stock, e.g. `api/stocks/AAPL.json` |

Sort/search client-side.

## Option B: my-json-server (REST with search/sort)

Base URL: `https://my-json-server.typicode.com/amanjn38/stock-dummy-api/`

| Endpoint | Returns |
|---|---|
| `GET stocks` | Array of all stocks |
| `GET stocks/{SYMBOL}` | Single stock |
| `GET stocks?q=apple` | Full-text search (symbol, name, sector) |
| `GET stocks?_sort=price&_order=desc` | Sort by price / changePercent |
| `GET stocks?sector=Energy` | Filter by field |

Writes (POST/PUT/DELETE) are faked, not persisted. Free service, may be slow on first call.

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
