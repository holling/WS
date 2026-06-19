/* Activity — full transaction list grouped by date */

function Activity({ onBack }) {
  const [filter, setFilter] = React.useState('All');
  const filtered = filter === 'All'
    ? DATA.activity
    : DATA.activity.filter(a => a.type === filter);

  // group by date
  const groups = {};
  for (const a of filtered) {
    (groups[a.date] = groups[a.date] || []).push(a);
  }

  return (
    <div className="screen-enter">
      <div className="app-header">
        <button className="header-icon" onClick={onBack} aria-label="Back"><Icons.arrowLeft /></button>
        <div className="greeting" style={{ textAlign: 'center', flex: 1, minWidth: 0 }}>
          <div className="hello">Activity</div>
          <div className="name">All accounts</div>
        </div>
        <button className="header-icon" aria-label="Filter"><Icons.filter /></button>
      </div>

      <div style={{ padding: '4px 20px 16px' }}>
        <div className="seg">
          {['All', 'Trades', 'Cash', 'Statements'].map(k => (
            <button
              key={k}
              className={`seg-item ${filter === k || (k === 'Trades' && (filter === 'Buy' || filter === 'Sell')) ? 'active' : ''}`}
              onClick={() => {
                if (k === 'Trades') setFilter('Buy');
                else if (k === 'Cash') setFilter('Deposit');
                else if (k === 'Statements') setFilter('Statement');
                else setFilter('All');
              }}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {Object.entries(groups).map(([date, items]) => (
        <React.Fragment key={date}>
          <div className="list-section-hd">{date}</div>
          <div className="list">
            {items.map(a => (
              <div key={a.id} className="list-row" style={{ cursor: 'default' }}>
                <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}>
                  {a.type === 'Buy' && <Icons.plus size={14} />}
                  {a.type === 'Sell' && <Icons.minus size={14} />}
                  {a.type === 'Dividend' && <Icons.pie size={14} />}
                  {a.type === 'Rebalance' && <Icons.bolt size={14} />}
                  {a.type === 'Deposit' && <Icons.arrowDownLeft size={14} />}
                  {a.type === 'Interest' && <Icons.pie size={14} />}
                  {a.type === 'Transfer' && <Icons.move size={14} />}
                  {a.type === 'Statement' && <Icons.doc size={14} />}
                </span>
                <span className="lr-text">
                  <span className="lr-title">{a.type}{a.ticker ? ` · ${a.ticker}` : ''}</span>
                  <span className="lr-sub">{a.detail || a.account}</span>
                </span>
                <span className="lr-right">
                  {a.amount !== 0
                    ? <Balance className="lr-amount" value={a.amount} sign />
                    : <span className="lr-meta">{a.account}</span>}
                  <span className="lr-meta">{a.time}</span>
                </span>
              </div>
            ))}
          </div>
        </React.Fragment>
      ))}

      <div style={{ height: 24 }} />
    </div>
  );
}

window.Activity = Activity;
