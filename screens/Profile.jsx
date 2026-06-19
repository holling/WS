/* Profile — user, security, accounts, support */

function Profile({ onBack, theme, toggleTheme, priv, togglePriv, onOpen }) {
  return (
    <div className="screen-enter">
      <div className="app-header">
        <button className="header-icon" onClick={onBack} aria-label="Back"><Icons.arrowLeft /></button>
        <div className="greeting" style={{ textAlign: 'center', flex: 1, minWidth: 0 }}>
          <div className="hello">Profile</div>
          <div className="name">Account & settings</div>
        </div>
        <div style={{ width: 36 }} />
      </div>

      <div className="pad" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 72, height: 72, borderRadius: 999, overflow: 'hidden', background: 'var(--bg-soft)' }}>
          <img src={DATA.user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.01em', marginTop: 8 }}>{DATA.user.name}</div>
        <div className="muted" style={{ fontSize: 13 }}>{DATA.user.email}</div>
        <div className="row" style={{ marginTop: 8 }}>
          <span className="chip">Tier: Private</span>
          <span className="chip">Advisor: D. Chen</span>
        </div>
      </div>

      <div className="list-section-hd">Accounts</div>
      <div className="list">
        {DATA.accounts.map(a => (
          <button key={a.id} className="list-row" onClick={() => onOpen({ type: 'account', accountId: a.id })}>
            <span className="lr-icon">{a.code.split('-')[0]}</span>
            <span className="lr-text">
              <span className="lr-title">{a.name}</span>
              <span className="lr-sub">{a.type} · {a.code}</span>
            </span>
            <Icons.chevronRight size={18} />
          </button>
        ))}
        <button className="list-row">
          <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}><Icons.plus size={14} /></span>
          <span className="lr-text"><span className="lr-title">Open new account</span></span>
          <Icons.chevronRight size={18} />
        </button>
      </div>

      <div className="list-section-hd">Documents</div>
      <div className="list">
        {DATA.documents.slice(0, 3).map(d => (
          <button key={d.id} className="list-row">
            <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}><Icons.doc size={14} /></span>
            <span className="lr-text">
              <span className="lr-title">{d.title}</span>
              <span className="lr-sub">{d.kind} · {d.date}</span>
            </span>
            <span className="lr-right">
              <Icons.download size={16} />
            </span>
          </button>
        ))}
        <button className="list-row">
          <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}><Icons.doc size={14} /></span>
          <span className="lr-text">
            <span className="lr-title">All documents</span>
            <span className="lr-sub">Statements · 1099s · reports</span>
          </span>
          <Icons.chevronRight size={18} />
        </button>
      </div>

      <div className="list-section-hd">Preferences</div>
      <div className="list">
        <div className="list-row" style={{ cursor: 'default' }}>
          <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}>
            {theme === 'dark' ? <Icons.moon size={14} /> : <Icons.sun size={14} />}
          </span>
          <span className="lr-text">
            <span className="lr-title">Theme</span>
            <span className="lr-sub">{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span>
          </span>
          <button onClick={toggleTheme} style={{
            width: 44, height: 26, borderRadius: 999,
            background: theme === 'dark' ? 'var(--fg)' : 'var(--bg-soft)',
            border: '1px solid var(--line)',
            position: 'relative', cursor: 'pointer',
          }}>
            <span style={{
              position: 'absolute', top: 2, left: theme === 'dark' ? 20 : 2,
              width: 20, height: 20, borderRadius: 999,
              background: theme === 'dark' ? 'var(--bg)' : 'var(--fg)',
              transition: 'left 160ms',
            }} />
          </button>
        </div>
        <div className="list-row" style={{ cursor: 'default' }}>
          <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}>
            {priv ? <Icons.eyeOff size={14} /> : <Icons.eye size={14} />}
          </span>
          <span className="lr-text">
            <span className="lr-title">Privacy mode</span>
            <span className="lr-sub">{priv ? 'Balances hidden' : 'Balances visible'}</span>
          </span>
          <button onClick={togglePriv} style={{
            width: 44, height: 26, borderRadius: 999,
            background: priv ? 'var(--fg)' : 'var(--bg-soft)',
            border: '1px solid var(--line)',
            position: 'relative', cursor: 'pointer',
          }}>
            <span style={{
              position: 'absolute', top: 2, left: priv ? 20 : 2,
              width: 20, height: 20, borderRadius: 999,
              background: priv ? 'var(--bg)' : 'var(--fg)',
              transition: 'left 160ms',
            }} />
          </button>
        </div>
        <button className="list-row">
          <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}><Icons.bell size={14} /></span>
          <span className="lr-text"><span className="lr-title">Notifications</span></span>
          <Icons.chevronRight size={18} />
        </button>
        <button className="list-row">
          <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}><Icons.lock size={14} /></span>
          <span className="lr-text"><span className="lr-title">Security & sign-in</span></span>
          <Icons.chevronRight size={18} />
        </button>
        <button className="list-row">
          <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}><Icons.bank size={14} /></span>
          <span className="lr-text"><span className="lr-title">Linked banks</span><span className="lr-sub">1 connected</span></span>
          <Icons.chevronRight size={18} />
        </button>
        <button className="list-row">
          <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}><Icons.shield size={14} /></span>
          <span className="lr-text"><span className="lr-title">Tax & beneficiaries</span></span>
          <Icons.chevronRight size={18} />
        </button>
      </div>

      <div className="pad">
        <button className="btn outline">Sign out</button>
      </div>
      <div style={{ height: 12, textAlign: 'center', color: 'var(--fg-subtle)', fontSize: 11, marginBottom: 24 }}>
        Meridian Wealth · v2.4.0
      </div>
    </div>
  );
}

window.Profile = Profile;
