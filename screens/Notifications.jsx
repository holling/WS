/* Notifications — chronological feed */

function Notifications({ onBack }) {
  return (
    <div className="screen-enter">
      <div className="app-header">
        <button className="header-icon" onClick={onBack} aria-label="Back"><Icons.arrowLeft /></button>
        <div className="greeting" style={{ textAlign: 'center', flex: 1, minWidth: 0 }}>
          <div className="hello">Notifications</div>
          <div className="name">3 new</div>
        </div>
        <button className="header-icon" aria-label="Settings"><Icons.more /></button>
      </div>

      <div className="list" style={{ padding: '0' }}>
        {DATA.notifications.map(n => (
          <div key={n.id} className="list-row" style={{ alignItems: 'flex-start', cursor: 'pointer', padding: '16px 20px' }}>
            <span className="lr-icon" style={{
              background: n.accent ? 'var(--fg)' : 'var(--bg-soft)',
              color: n.accent ? 'var(--bg)' : 'var(--fg)',
              border: n.accent ? '0' : '1px solid var(--line)',
            }}>
              {n.kind === 'doc' && <Icons.doc size={14} />}
              {n.kind === 'trade' && <Icons.trade size={14} />}
              {n.kind === 'alert' && <Icons.bolt size={14} />}
              {n.kind === 'shield' && <Icons.shield size={14} />}
            </span>
            <span className="lr-text">
              <span className="lr-title">{n.title}</span>
              <span className="lr-sub">{n.sub}</span>
            </span>
            <span className="lr-right">
              <span className="lr-meta">{n.time}</span>
              {n.accent && <span className="chip pos" style={{ marginTop: 4 }}>New</span>}
            </span>
          </div>
        ))}
      </div>

      <div style={{ height: 24 }} />
    </div>
  );
}

window.Notifications = Notifications;
