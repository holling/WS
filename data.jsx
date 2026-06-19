/* Sample HNW portfolio data — $4.2M across 4 accounts. */

const DATA = {
  user: {
    name: 'Eleanor Whitfield',
    first: 'Eleanor',
    email: 'eleanor@whitfield.co',
    avatar: 'assets/avatars/03.png',
  },
  total: 4264820.42,
  delta1d: 8472.30,
  delta1dPct: 0.20,
  deltaYTD: 412380.10,
  deltaYTDPct: 10.7,

  accounts: [
    {
      id: 'mgd', code: 'MGD-7', name: 'Core Managed', type: 'Managed',
      strategy: 'Diversified Equity 80/20',
      balance: 2480200.18, delta: 5320.10, deltaPct: 0.21,
      yieldPct: 2.8, ytdPct: 11.4,
      areaIndex: 0,
    },
    {
      id: 'ira', code: 'IRA-3', name: 'Roth IRA', type: 'Managed',
      strategy: 'Long-Term Growth',
      balance: 612400.50, delta: 1820.00, deltaPct: 0.30,
      yieldPct: 1.4, ytdPct: 13.2,
      areaIndex: 1,
    },
    {
      id: 'brk', code: 'BRK-1', name: 'Brokerage', type: 'Self-directed',
      strategy: 'Tactical',
      balance: 968100.74, delta: -1240.00, deltaPct: -0.13,
      yieldPct: 0.8, ytdPct: 8.1,
      areaIndex: 2,
    },
    {
      id: 'csh', code: 'CSH-2', name: 'Cash Reserve', type: 'High-yield cash',
      strategy: '4.85% APY',
      balance: 204119.00, delta: 27.20, deltaPct: 0.01,
      yieldPct: 4.85, ytdPct: 4.85,
      areaIndex: 3,
    },
  ],

  // 90 trading days of synthetic data for stacked area
  series: (() => {
    const days = 90;
    // each account series — values per day in $
    const base = [2400000, 590000, 950000, 200000];
    const drift = [4000, 1100, 1800, 80];
    const noise = [22000, 8000, 28000, 200];
    const out = base.map(() => []);
    for (let i = 0; i < days; i++) {
      for (let k = 0; k < base.length; k++) {
        const t = i / days;
        // smooth low-freq + jitter
        const trend = base[k] + drift[k] * i + Math.sin(t * 5 + k) * noise[k] * 0.6;
        const jitter = (Math.sin(i * (k+1) * 1.7) + Math.cos(i * 0.9 + k * 2)) * noise[k] * 0.5;
        out[k].push(Math.max(0, trend + jitter));
      }
    }
    return out;
  })(),

  holdings: [
    { ticker: 'VTI',  name: 'Vanguard Total Stock Market', shares: 1820,   price: 287.42, costBasis: 198.40, value: 523104.40, dayPct:  0.62, weight: 12.3 },
    { ticker: 'BND',  name: 'Vanguard Total Bond Market',  shares: 4100,   price: 73.18,  costBasis: 78.20,  value: 300038.00, dayPct: -0.08, weight:  7.0 },
    { ticker: 'VXUS', name: 'Vanguard Total Intl Stock',   shares: 3200,   price: 64.55,  costBasis: 58.10,  value: 206560.00, dayPct:  0.31, weight:  4.8 },
    { ticker: 'AAPL', name: 'Apple Inc.',                  shares: 920,    price: 218.50, costBasis: 142.20, value: 201020.00, dayPct:  1.45, weight:  4.7 },
    { ticker: 'MSFT', name: 'Microsoft Corp.',             shares: 380,    price: 442.10, costBasis: 312.40, value: 167998.00, dayPct:  0.84, weight:  3.9 },
    { ticker: 'NVDA', name: 'NVIDIA Corporation',          shares: 280,    price: 502.30, costBasis: 280.50, value: 140644.00, dayPct: -1.20, weight:  3.3 },
    { ticker: 'BRK.B',name: 'Berkshire Hathaway Class B',  shares: 240,    price: 438.40, costBasis: 380.10, value: 105216.00, dayPct:  0.18, weight:  2.5 },
    { ticker: 'JPM',  name: 'JPMorgan Chase & Co.',        shares: 410,    price: 225.80, costBasis: 168.20, value:  92578.00, dayPct:  0.46, weight:  2.2 },
  ],

  watchlist: [
    { ticker: 'COST', name: 'Costco Wholesale',     price:  912.30, dayPct:  1.20 },
    { ticker: 'GOOGL',name: 'Alphabet Inc.',        price:  198.40, dayPct:  0.45 },
    { ticker: 'TSLA', name: 'Tesla, Inc.',          price:  254.10, dayPct: -2.31 },
  ],

  activity: [
    { id: 1, date: 'Today',      time: '9:34',  type: 'Dividend',  account: 'MGD-7', amount:  4280.20, ticker: 'VTI'  },
    { id: 2, date: 'Today',      time: '9:31',  type: 'Buy',       account: 'BRK-1', amount: -8420.00, ticker: 'NVDA', detail: '+18 shares · $467.78' },
    { id: 3, date: 'Yesterday',  time: '15:58', type: 'Rebalance', account: 'MGD-7', amount:     0,    detail: 'Quarterly · drift > 4%' },
    { id: 4, date: 'Yesterday',  time: '11:12', type: 'Deposit',   account: 'CSH-2', amount: 25000.00, detail: 'ACH from Chase ••3041' },
    { id: 5, date: 'Mar 12',     time: '16:00', type: 'Sell',      account: 'BRK-1', amount:  6210.00, ticker: 'TSLA', detail: '−24 shares · $258.75' },
    { id: 6, date: 'Mar 10',     time: '14:22', type: 'Interest',  account: 'CSH-2', amount:    827.40, detail: 'Monthly · 4.85% APY' },
    { id: 7, date: 'Mar 08',     time: '09:30', type: 'Buy',       account: 'IRA-3', amount: -3200.00, ticker: 'VXUS', detail: '+49 shares · $65.30' },
    { id: 8, date: 'Mar 04',     time: '10:14', type: 'Transfer',  account: 'MGD-7', amount: 50000.00, detail: 'From CSH-2 Cash Reserve' },
    { id: 9, date: 'Mar 01',     time: '08:00', type: 'Statement', account: 'All',   amount: 0,        detail: 'February statement available' },
  ],

  notifications: [
    { id: 1, kind: 'doc',   title: 'Form 1099 ready',            sub: 'Tax document for 2025 is available', time: 'Today',     accent: true },
    { id: 2, kind: 'trade', title: 'Limit order filled',         sub: 'NVDA · 18 shares @ $467.78',         time: 'Today' },
    { id: 3, kind: 'alert', title: 'AAPL up 5% today',           sub: 'Watchlist alert · price target hit', time: 'Today' },
    { id: 4, kind: 'doc',   title: 'Quarterly statement',        sub: 'February statement is available',    time: 'Yesterday' },
    { id: 5, kind: 'shield',title: 'New sign-in from MacBook',   sub: 'San Francisco · just now',           time: 'Yesterday' },
    { id: 6, kind: 'trade', title: 'Rebalance complete',         sub: 'Core Managed · drift restored',      time: 'Mar 12' },
  ],

  documents: [
    { id: 1, title: '2025 Form 1099-DIV', kind: 'Tax document', date: 'Feb 15, 2026', size: '184 KB' },
    { id: 2, title: '2025 Form 1099-B',   kind: 'Tax document', date: 'Feb 15, 2026', size: '92 KB' },
    { id: 3, title: 'February 2026 Statement', kind: 'Statement', date: 'Mar 1, 2026',  size: '1.2 MB' },
    { id: 4, title: 'Q4 2025 Performance Review', kind: 'Report', date: 'Jan 10, 2026', size: '3.8 MB' },
    { id: 5, title: 'January 2026 Statement',  kind: 'Statement', date: 'Feb 1, 2026',  size: '1.1 MB' },
  ],

  // ticker detail (AAPL example)
  ticker: {
    AAPL: {
      ticker: 'AAPL', name: 'Apple Inc.',
      price: 218.50, dayChange: 3.12, dayPct: 1.45,
      shares: 920, costBasis: 142.20,
      marketCap: '3.32T', peRatio: 32.4, yield: 0.45,
      // 60 points of price data
      series: (() => {
        const n = 60;
        const out = [];
        let p = 198;
        for (let i = 0; i < n; i++) {
          p += (Math.sin(i * 0.42) + Math.cos(i * 0.21)) * 1.6;
          p += (Math.random() - 0.5) * 1.8;
          out.push(Math.max(180, p));
        }
        // end at 218.50
        const last = out[out.length - 1];
        return out.map(v => v + (218.50 - last));
      })(),
    },
  },

  allocation: [
    { kind: 'US Equity',    pct: 48, color: 'var(--area-1)' },
    { kind: 'Intl Equity',  pct: 18, color: 'var(--area-2)' },
    { kind: 'Fixed Income', pct: 22, color: 'var(--area-3)' },
    { kind: 'Cash & Alts',  pct: 12, color: 'var(--area-4)' },
  ],
};

window.DATA = DATA;
