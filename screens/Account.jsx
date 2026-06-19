/* Account detail — managed/self-directed view with performance + holdings + alloc */

function Account({ accountId, onBack, onOpen }) {
  const a = DATA.accounts.find(x => x.id === accountId) || DATA.accounts[0];
  const [tab, setTab] = React.useState('Performance');
  const colors = ['var(--area-1)', 'var(--area-2)', 'var(--area-3)', 'var(--area-4)'];
  const accentColor = colors[a.areaIndex];

  return (
    <div className="screen-enter">
      <div className="app-header">
        <button className="header-icon" onClick={onBack} aria-label="Back"><Icons.arrowLeft /></button>
        <div className="greeting" style={{ textAlign: 'center', flex: 1, minWidth: 0 }}>
          <div className="hello">{a.type} · {a.code}</div>
          <div className="name">{a.name}</div>
        </div>
        <button className="header-icon" aria-label="Menu"><Icons.more /></button>
      </div>

      <div className="hero">
        <div className="label">
          <span style={{ display: 'inline-block', width: 8, height: 8, background: accentColor, borderRadius: 2 }} />
          Account value
        </div>
        <div className="value balance num" data-masked="••••••••">
          <span>${Math.floor(a.balance).toLocaleString('en-US')}</span>
          <span className="cents">.{Math.round((a.balance % 1) * 100).toString().padStart(2, '0')}</span>
        </div>
        <div className={`delta ${a.delta >= 0 ? 'up' : 'down'}`}>
          <span style={{ fontWeight: 600 }}>
            {a.delta >= 0 ? '↑' : '↓'} {money(Math.abs(a.delta))}
          </span>
          <span className="sep">·</span>
          <span>{pct(a.deltaPct, { decimals: 2 })}</span>
          <span className="sep">·</span>
          <span className="period">today</span>
          <span style={{ marginLeft: 12 }} className="muted num">YTD {pct(a.ytdPct, { decimals: 1 })}</span>
        </div>
      </div>

      <div className="chart-card">
        <Sparkline data={DATA.series[a.areaIndex]} color={accentColor} height={120} fill strokeWidth={2} />
      </div>

      <div style={{ padding: '0 20px', marginTop: 16 }}>
        <div className="seg">
          {['Performance', 'Holdings', 'Activity'].map(t => (
            <button key={t} className={`seg-item ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'Performance' && (
        <>
          <div className="section-hd">
            <span className="title">Returns</span>
            <span className="meta">vs S&P 500</span>
          </div>
          <div className="pad" style={{ paddingTop: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {[
                ['1D', a.deltaPct],
                ['1M', a.ytdPct * 0.18],
                ['YTD', a.ytdPct],
                ['1Y', a.ytdPct * 1.4],
              ].map(([k, v]) => (
                <div key={k} style={{ background: 'var(--bg-soft)', borderRadius: 'var(--radius-sm)', padding: '12px 10px' }}>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{k}</div>
                  <div className="num" style={{ fontSize: 16, fontWeight: 500, color: v >= 0 ? 'var(--pos)' : 'var(--neg)', marginTop: 4 }}>
                    {pct(v, { decimals: 2 })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="section-hd">
            <span className="title">Allocation</span>
            <span className="meta">{a.strategy}</span>
          </div>
          <div className="pad" style={{ paddingTop: 0 }}>
            <div className="alloc-bar">
              {DATA.allocation.map(seg => (
                <div key={seg.kind} className="alloc-seg" style={{ width: `${seg.pct}%`, background: seg.color }} />
              ))}
            </div>
            <div className="alloc-legend">
              {DATA.allocation.map(seg => (
                <div key={seg.kind} className="alloc-item">
                  <span className="swatch" style={{ background: seg.color }} />
                  <span className="lbl">{seg.kind}</span>
                  <span className="pct">{seg.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === 'Holdings' && (
        <>
          <div className="section-hd">
            <span className="title">{DATA.holdings.length} positions</span>
            <button className="link"><Icons.filter size={14} /></button>
          </div>
          <div className="list">
            {DATA.holdings.map(h => (
              <button key={h.ticker} className="list-row holding-row" onClick={() => onOpen({ type: 'ticker', ticker: h.ticker })}>
                <span className="lr-icon">{h.ticker.slice(0, 2)}</span>
                <span className="lr-text">
                  <span className="lr-title">{h.ticker}</span>
                  <span className="lr-sub">{h.shares.toLocaleString()} shares · {h.weight}%</span>
                </span>
                <span className="lr-right">
                  <Balance className="lr-amount" value={h.value} decimals={0} />
                  <span className="lr-meta" style={{ color: h.dayPct >= 0 ? 'var(--pos)' : 'var(--neg)' }}>
                    {pct(h.dayPct, { decimals: 2 })}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {tab === 'Activity' && (
        <>
          <div className="section-hd">
            <span className="title">Account activity</span>
          </div>
          <div className="list">
            {DATA.activity.filter(x => x.account === a.code || x.account === 'All').slice(0, 6).map(act => (
              <div key={act.id} className="list-row" style={{ cursor: 'default' }}>
                <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}>
                  {act.type === 'Buy' && <Icons.plus size={14} />}
                  {act.type === 'Sell' && <Icons.minus size={14} />}
                  {act.type === 'Dividend' && <Icons.pie size={14} />}
                  {act.type === 'Rebalance' && <Icons.bolt size={14} />}
                  {act.type === 'Deposit' && <Icons.arrowDownLeft size={14} />}
                  {act.type === 'Interest' && <Icons.pie size={14} />}
                  {act.type === 'Transfer' && <Icons.move size={14} />}
                  {act.type === 'Statement' && <Icons.doc size={14} />}
                </span>
                <span className="lr-text">
                  <span className="lr-title">{act.type}{act.ticker ? ` · ${act.ticker}` : ''}</span>
                  <span className="lr-sub">{act.detail || act.account}</span>
                </span>
                <span className="lr-right">
                  {act.amount !== 0
                    ? <Balance className="lr-amount" value={act.amount} sign />
                    : <span className="lr-meta">—</span>}
                  <span className="lr-meta">{act.date}</span>
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      <div style={{ height: 24 }} />
    </div>
  );
}

window.Account = Account;
