/* Home / Dashboard — hero value, stacked area, accounts row, actions, activity */

function Home({ onOpen, onNavigate, priv, togglePriv }) {
  const [tf, setTf] = React.useState('3M');
  const totals = DATA.total;

  // Single area chart: aggregate all account values into one portfolio series.
  const data = totalSeries(DATA.series, tf);

  return (
    <div className="screen-enter">
      <div className="app-header">
        <button className="header-icon" onClick={() => onNavigate('profile')} aria-label="Profile">
          <img src={DATA.user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '999px' }} />
        </button>
        <div className="greeting">
          <div className="hello">Good morning</div>
          <div className="name">{DATA.user.first}</div>
        </div>
        <button className="header-icon" onClick={togglePriv} aria-label="Privacy">
          {priv ? <Icons.eyeOff /> : <Icons.eye />}
        </button>
        <button className="header-icon" onClick={() => onNavigate('notifications')} aria-label="Notifications">
          <Icons.bell />
          <span className="dot" />
        </button>
      </div>

      <div className="hero">
        <div className="label">Total wealth · all accounts</div>
        <div className="value balance num" data-masked="••••••••">
          ${Math.floor(totals).toLocaleString('en-US')}
        </div>
        <div className={`delta ${DATA.delta1d >= 0 ? 'up' : 'down'}`}>
          <span style={{ fontWeight: 600 }}>{DATA.delta1d >= 0 ? '↑' : '↓'}&nbsp;{money(Math.abs(DATA.delta1d), { decimals: 0 })}</span>
          <span className="sep">·</span>
          <span>{pct(DATA.delta1dPct, { decimals: 2 })}&nbsp;today</span>
          <span style={{ marginLeft: 'auto' }} className="muted num">YTD&nbsp;{pct(DATA.deltaYTDPct, { decimals: 1 })}</span>
        </div>
      </div>

      <div className="chart-card">
        <SingleArea data={data} height={180} color="var(--area-1)" />
        <div className="timeframes" style={{ marginTop: 6 }}>
          {['1W', '1M', '3M', '1Y', 'ALL'].map(t => (
            <button key={t} className={`tf ${tf === t ? 'active' : ''}`} onClick={() => setTf(t)}>{t}</button>
          ))}
        </div>
      </div>

      <div className="actions">
        <button className="action" onClick={() => onNavigate('move')}>
          <div className="icon-bubble"><Icons.move size={18} /></div>
          <span className="lbl">Move</span>
        </button>
        <button className="action" onClick={() => onOpen({ type: 'trade' })}>
          <div className="icon-bubble"><Icons.trade size={18} /></div>
          <span className="lbl">Trade</span>
        </button>
        <button className="action" onClick={() => onNavigate('activity')}>
          <div className="icon-bubble"><Icons.activity size={18} /></div>
          <span className="lbl">Activity</span>
        </button>
        <button className="action" onClick={() => onNavigate('documents')}>
          <div className="icon-bubble"><Icons.doc size={18} /></div>
          <span className="lbl">Docs</span>
        </button>
      </div>

      <div className="section-hd">
        <span className="title">Accounts</span>
        <span className="meta">{DATA.accounts.length} accounts</span>
      </div>
      <div className="accounts-scroll">
        {DATA.accounts.map((a, i) => {
          const sparkColors = ['var(--area-1)', 'var(--area-2)', 'var(--area-3)', 'var(--area-4)'];
          return (
            <button
              key={a.id}
              className={`account-card ${a.type === 'Managed' ? 'managed' : ''}`}
              onClick={() => onOpen({ type: 'account', accountId: a.id })}
            >
              <div className="ac-type">{a.type} · {a.code}</div>
              <div className="ac-name">{a.name}</div>
              <Balance className="ac-balance" value={a.balance} decimals={0} />
              <div className="ac-delta" style={{ color: a.delta >= 0 ? 'var(--pos)' : 'var(--neg)' }}>
                {a.delta >= 0 ? '↑' : '↓'} {money(Math.abs(a.delta), { decimals: 0 })} · {pct(a.deltaPct, { decimals: 2 })}
              </div>
              <div className="ac-spark">
                <Sparkline data={DATA.series[i].slice(-30)} color={sparkColors[i]} height={40} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="section-hd">
        <span className="title">Top holdings</span>
        <button className="link" onClick={() => onOpen({ type: 'account', accountId: 'mgd' })}>See all →</button>
      </div>
      <div className="list">
        {DATA.holdings.slice(0, 4).map(h => (
          <button key={h.ticker} className="list-row holding-row" onClick={() => onOpen({ type: 'ticker', ticker: h.ticker })}>
            <span className="lr-icon">{h.ticker.slice(0, 2)}</span>
            <span className="lr-text">
              <span className="lr-title">{h.ticker}</span>
              <span className="lr-sub">{h.name}</span>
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

      <div className="section-hd">
        <span className="title">Recent activity</span>
        <button className="link" onClick={() => onNavigate('activity')}>See all →</button>
      </div>
      <div className="list">
        {DATA.activity.slice(0, 3).map(a => (
          <div key={a.id} className="list-row" style={{ cursor: 'default' }}>
            <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}>
              {a.type === 'Buy' && <Icons.plus size={14} />}
              {a.type === 'Sell' && <Icons.minus size={14} />}
              {a.type === 'Dividend' && <Icons.pie size={14} />}
              {a.type === 'Rebalance' && <Icons.bolt size={14} />}
              {a.type === 'Deposit' && <Icons.arrowDownLeft size={14} />}
            </span>
            <span className="lr-text">
              <span className="lr-title">{a.type}{a.ticker ? ` · ${a.ticker}` : ''}</span>
              <span className="lr-sub">{a.account} · {a.date}</span>
            </span>
            <span className="lr-right">
              {a.amount !== 0 ? (
                <Balance className="lr-amount" value={a.amount} sign decimals={2} />
              ) : (
                <span className="lr-meta">—</span>
              )}
            </span>
          </div>
        ))}
      </div>

      <div style={{ height: 24 }} />
    </div>
  );
}

window.Home = Home;
