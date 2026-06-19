/* Ticker detail — price chart, position, buy/sell. Demo uses AAPL data. */

function Ticker({ ticker, onBack, onTrade }) {
  const t = DATA.ticker[ticker] || DATA.ticker.AAPL;
  const holding = DATA.holdings.find(h => h.ticker === t.ticker);
  const [tf, setTf] = React.useState('1M');
  const [watched, setWatched] = React.useState(false);
  const up = t.dayChange >= 0;

  // slice the price series for time frame
  const sliceFor = {
    '1D': t.series.slice(-12),
    '1W': t.series.slice(-20),
    '1M': t.series,
    '3M': t.series,
    '1Y': t.series,
  };
  const data = sliceFor[tf];

  const posValue = holding ? holding.value : 0;
  const posGain = holding ? (holding.price - holding.costBasis) * holding.shares : 0;
  const posPct = holding ? ((holding.price / holding.costBasis - 1) * 100) : 0;

  return (
    <div className="screen-enter">
      <div className="app-header">
        <button className="header-icon" onClick={onBack} aria-label="Back"><Icons.arrowLeft /></button>
        <div className="greeting" style={{ textAlign: 'center', flex: 1, minWidth: 0 }}>
          <div className="hello">{t.ticker}</div>
          <div className="name">{t.name}</div>
        </div>
        <button className="header-icon" onClick={() => setWatched(!watched)} aria-label="Watchlist">
          {watched ? <Icons.starFilled /> : <Icons.star />}
        </button>
      </div>

      <div className="hero">
        <div className="label">Current price</div>
        <div className="ticker-price">${t.price.toFixed(2)}</div>
        <div className={`delta ${up ? 'up' : 'down'}`}>
          <span style={{ fontWeight: 600 }}>
            {up ? '↑' : '↓'} {money(Math.abs(t.dayChange))}
          </span>
          <span className="sep">·</span>
          <span>{pct(t.dayPct, { decimals: 2 })}</span>
          <span className="sep">·</span>
          <span className="period">today</span>
        </div>
      </div>

      <div className="chart-card">
        <PriceChart data={data} height={180} up={up} />
        <div className="timeframes" style={{ marginTop: 4 }}>
          {['1D', '1W', '1M', '3M', '1Y', 'ALL'].map(k => (
            <button key={k} className={`tf ${tf === k ? 'active' : ''}`} onClick={() => setTf(k)}>{k}</button>
          ))}
        </div>
      </div>

      {holding && (
        <>
          <div className="section-hd">
            <span className="title">Your position</span>
            <span className="meta">{holding.shares} shares</span>
          </div>
          <div className="pad" style={{ paddingTop: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                ['Market value', money(posValue, { decimals: 2 })],
                ['Cost basis', money(holding.costBasis * holding.shares, { decimals: 2 })],
                ['Total return', money(posGain, { sign: true, decimals: 2 }), posGain >= 0 ? 'var(--pos)' : 'var(--neg)'],
                ['Avg cost', money(holding.costBasis, { decimals: 2 })],
              ].map(([k, v, c]) => (
                <div key={k} style={{ background: 'var(--bg-soft)', borderRadius: 'var(--radius-sm)', padding: '12px 14px' }}>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{k}</div>
                  <div className="num balance" data-masked="••••••" style={{ fontSize: 16, fontWeight: 500, color: c || 'var(--fg)', marginTop: 4 }}>
                    {v}
                  </div>
                </div>
              ))}
            </div>
            {posPct !== 0 && (
              <div className="num" style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 12, textAlign: 'center' }}>
                {pct(posPct, { decimals: 1 })} since purchase
              </div>
            )}
          </div>
        </>
      )}

      <div className="section-hd">
        <span className="title">About</span>
      </div>
      <div className="pad" style={{ paddingTop: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {[
            ['Market cap', t.marketCap],
            ['P/E ratio', t.peRatio.toFixed(1)],
            ['Yield', `${t.yield}%`],
          ].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontSize: 11, color: 'var(--fg-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{k}</div>
              <div className="num" style={{ fontSize: 14, fontWeight: 500, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 100 }} />

      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 84,
        padding: '12px 20px', background: 'linear-gradient(to top, var(--bg) 60%, transparent)',
        display: 'flex', gap: 8,
      }}>
        <button className="btn outline" onClick={() => onTrade({ side: 'sell', ticker: t.ticker })} style={{ flex: 1 }}>Sell</button>
        <button className="btn" onClick={() => onTrade({ side: 'buy', ticker: t.ticker })} style={{ flex: 1 }}>Buy</button>
      </div>
    </div>
  );
}

window.Ticker = Ticker;
