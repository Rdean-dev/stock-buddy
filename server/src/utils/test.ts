import type {
  TwelveDataTSResponse,
  WatchlistStock,
  StockProfile,
} from '../types/stock.js';

export const mockWatchlist: WatchlistStock[] = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'TSLA', name: 'Tesla, Inc.' },
  { symbol: 'AMZN', name: 'Amazon.com, Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corporation' },
  { symbol: 'DELL', name: 'Dell Technologies Inc.' },
];

export const mockProfileData: Record<string, StockProfile> = {
  AAPL: {
    price: 343.58,
    change: 4.08,
    changePercentage: 1.2,
    image: 'https://images.financialmodelingprep.com/symbol/AAPL.png',
    volume: 4981981,
  },
  TSLA: {
    price: 386.28,
    change: 12.57,
    changePercentage: 3.36,
    image: 'https://images.financialmodelingprep.com/symbol/TSLA.png',
    volume: 4125232,
  },
  AMZN: {
    price: 262.43,
    change: -0.2,
    changePercentage: -0.08,
    image: 'https://images.financialmodelingprep.com/symbol/AMZN.png',
    volume: 2365481,
  },
  MSFT: {
    price: 531.64,
    change: -0.23,
    changePercentage: -0.04,
    image: 'https://images.financialmodelingprep.com/symbol/MSFT.png',
    volume: 3659847,
  },
  DELL: {
    price: 481.71,
    change: 20.15,
    changePercentage: 4.37,
    image: 'https://images.financialmodelingprep.com/symbol/DELL.png',
    volume: 5654891,
  },
};

// Generate fictional daily candles in newest-first order.
function createMockHistory(
  startingPrice: number,
  startingVolume: number
): TwelveDataTSResponse {
  const values = Array.from({ length: 250 }, (_, index) => {
    const date = new Date(Date.UTC(2026, 10, 6));

    let daysBack = 0;

    while (daysBack < index) {
      date.setUTCDate(date.getUTCDate() - 1);

      const day = date.getUTCDay();

      if (day !== 0 && day !== 6) {
        daysBack++;
      }
    }

    const trend = startingPrice - index * 0.2;
    const fluctuation = Math.sin(index / 5) * 8;

    const close = trend + fluctuation;
    const open = close + Math.sin(index / 3) * 2;
    const volatility = index % 30 === 0 ? 5 : 2;

    const high = Math.max(open, close) + volatility;
    const low = Math.min(open, close) - volatility;

    const volume =
      index === 0
        ? startingVolume
        : Math.round(startingVolume * (1 + Math.sin(index / 7) * 0.3));

    return {
      datetime: date.toISOString().split('T')[0]!,
      open: open.toFixed(2),
      high: high.toFixed(2),
      low: low.toFixed(2),
      close: close.toFixed(2),
      volume: String(volume),
    };
  });

  return { values };
}

export const mockHistoricalData: Partial<
  Record<string, TwelveDataTSResponse>
> = {
  AAPL: createMockHistory(343.58, 4981981),
  TSLA: createMockHistory(386.28, 4125232),
  AMZN: createMockHistory(262.43, 2365481),
  MSFT: createMockHistory(531.64, 3659847),
  DELL: createMockHistory(481.71, 5654891),
};