/* Trade sheet — bottom sheet to place a buy/sell order */

function Trade({ ticker = 'AAPL', side: initialSide = 'buy', onClose, onSubmit }) {
  const t = DATA.ticker[ticker] || DATA.ticker.AAPL;
  const [side, setSide] = React.useState(initialSide);
  const [orderType, setOrderType] = React.useState('Market');
  const [shares, setShares] = React.useState('10');
  const [account, setAccount] = React.useState(DATA.accounts[2].code);

  const est = (Number(shares) || 0) * t.price;
  const acct = DATA.accounts.find(a => a.code === account) || DATA.accounts[2];

  return (
    <div className="scrim" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="grabber" />
        <div className="sheet-hd">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
            <span style={{ width: 36, height: 36, borderRadius: 999, background: 'var(--fg)', color: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600 }}>
              {t.ticker.slice(0, 2)}
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{t.ticker}</div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)' }} className="num">${t.price.toFixed(2)}  ·  {pct(t.dayPct, { decimals: 2 })}</div>
            </div>
          </div>
          <button className="header-icon" onClick={onClose}><Icons.x /></button>
        </div>

        <div style={{ padding: '0 20px 16px' }}>
          <div className="seg">
            <button className={`seg-item ${side === 'buy' ? 'active' : ''}`} onClick={() => setSide('buy')}>Buy</button>
            <button className={`seg-item ${side === 'sell' ? 'active' : ''}`} onClick={() => setSide('sell')}>Sell</button>
          </div>
        </div>

        <div className="sheet-body">
          <div className="field" style={{ marginBottom: 16 }}>
            <div className="field-label">Shares</div>
            <input
              className="input amount"
              value={shares}
              onChange={(e) => setShares(e.target.value.replace(/[^0-9.]/g, ''))}
              inputMode="decimal"
              style={{ fontSize: 44 }}
            />
          </div>

          <div className="row" style={{ justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid var(--line)' }}>
            <span className="muted" style={{ fontSize: 13, whiteSpace: 'nowrap' }}>Order type</span>
            <button className="row" style={{ background: 'transparent', border: 0, color: 'var(--fg)', fontFamily: 'var(--font-sans)', fontSize: 14, cursor: 'pointer', whiteSpace: 'nowrap' }}
              onClick={() => setOrderType(orderType === 'Market' ? 'Limit' : 'Market')}>
              {orderType} <Icons.chevronRight size={14} />
            </button>
          </div>
          <div className="row" style={{ justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid var(--line)' }}>
            <span className="muted" style={{ fontSize: 13, whiteSpace: 'nowrap' }}>Account</span>
            <span className="num" style={{ fontSize: 14, whiteSpace: 'nowrap' }}>{acct.code} · {acct.name}</span>
          </div>
          <div className="row" style={{ justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid var(--line)' }}>
            <span className="muted" style={{ fontSize: 13, whiteSpace: 'nowrap' }}>Time in force</span>
            <span className="num" style={{ fontSize: 14, whiteSpace: 'nowrap' }}>Day</span>
          </div>
          <div className="row" style={{ justifyContent: 'space-between', padding: '12px 0 8px', borderTop: '1px solid var(--line)', marginTop: 4 }}>
            <span style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap' }}>Estimated {side === 'buy' ? 'cost' : 'credit'}</span>
            <span className="num" style={{ fontSize: 18, fontWeight: 500, whiteSpace: 'nowrap' }}>
              {money(est)}
            </span>
          </div>
        </div>

        <div className="sheet-foot">
          <button
            className="btn"
            onClick={() => onSubmit({
              side, ticker: t.ticker, shares: Number(shares), price: t.price, account: acct.code,
            })}
            style={{
              background: side === 'sell' ? 'var(--neg)' : 'var(--fg)',
              color: side === 'sell' ? '#fff' : 'var(--bg)',
            }}
          >
            Review {side === 'buy' ? 'buy' : 'sell'} · {shares || 0} {Number(shares) === 1 ? 'share' : 'shares'}
          </button>
          <div className="muted center" style={{ fontSize: 11, marginTop: 8 }}>
            Market price quotes update every 15s
          </div>
        </div>
      </div>
    </div>
  );
}

window.Trade = Trade;
