/* Move — money transfer. From → To accounts (or external bank), amount, schedule. */

function Move({ onBack, onSubmit }) {
  const [mode, setMode] = React.useState('between'); // between | in | out
  const [from, setFrom] = React.useState(DATA.accounts[3].id);
  const [to, setTo] = React.useState(DATA.accounts[0].id);
  const [amount, setAmount] = React.useState('5000');
  const [picker, setPicker] = React.useState(null); // 'from' | 'to' | null
  const externalBank = { id: 'ext', code: 'EXT-1', name: 'Chase Checking ••3041', type: 'External bank', balance: 84200.00 };

  const accountsList = [...DATA.accounts, externalBank];
  const fromAcc = accountsList.find(a => a.id === from) || DATA.accounts[0];
  const toAcc = accountsList.find(a => a.id === to) || DATA.accounts[0];

  // Adjust default endpoints when switching mode
  React.useEffect(() => {
    if (mode === 'in')  { setFrom('ext'); setTo(DATA.accounts[0].id); }
    if (mode === 'out') { setFrom(DATA.accounts[0].id); setTo('ext'); }
    if (mode === 'between') { setFrom(DATA.accounts[3].id); setTo(DATA.accounts[0].id); }
  }, [mode]);

  return (
    <div className="screen-enter">
      <div className="app-header">
        <button className="header-icon" onClick={onBack} aria-label="Back"><Icons.arrowLeft /></button>
        <div className="greeting" style={{ textAlign: 'center', flex: 1, minWidth: 0 }}>
          <div className="hello">Transfer</div>
          <div className="name">Move money</div>
        </div>
        <div style={{ width: 36 }} />
      </div>

      <div style={{ padding: '0 20px 8px' }}>
        <div className="seg">
          <button className={`seg-item ${mode === 'between' ? 'active' : ''}`} onClick={() => setMode('between')}>Between</button>
          <button className={`seg-item ${mode === 'in' ? 'active' : ''}`} onClick={() => setMode('in')}>Deposit</button>
          <button className={`seg-item ${mode === 'out' ? 'active' : ''}`} onClick={() => setMode('out')}>Withdraw</button>
        </div>
      </div>

      <div style={{ padding: '24px 20px 12px' }}>
        <div className="field-label" style={{ textAlign: 'center', marginBottom: 8 }}>Amount</div>
        <input
          className="input amount"
          inputMode="decimal"
          value={'$' + (amount ? Number(amount).toLocaleString('en-US') : '0')}
          onChange={(e) => {
            const v = e.target.value.replace(/[^0-9]/g, '');
            setAmount(v);
          }}
        />
        <div className="row" style={{ justifyContent: 'center', gap: 8, marginTop: 8 }}>
          {['1,000', '5,000', '25,000', 'Max'].map(s => (
            <button key={s}
              className="chip"
              onClick={() => setAmount(s === 'Max' ? Math.floor(fromAcc.balance).toString() : s.replace(/,/g, ''))}
              style={{ cursor: 'pointer', border: 0, padding: '6px 12px' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <AccountRow label="From" account={fromAcc} onClick={() => setPicker('from')} />
        <div style={{ position: 'relative', height: 0 }}>
          <div style={{
            position: 'absolute', left: '50%', top: -22, transform: 'translateX(-50%)',
            width: 32, height: 32, borderRadius: 999,
            background: 'var(--bg-soft)', border: '3px solid var(--bg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
          }}>
            <Icons.chevronDown size={16} />
          </div>
        </div>
        <AccountRow label="To" account={toAcc} onClick={() => setPicker('to')} />
      </div>

      <div className="pad" style={{ paddingTop: 24 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span className="muted" style={{ fontSize: 13 }}>Arrives</span>
          <span className="num" style={{ fontSize: 13 }}>
            {mode === 'between' ? 'Instantly' : 'Mar 26 · ACH'}
          </span>
        </div>
        <div className="row" style={{ justifyContent: 'space-between', marginTop: 8 }}>
          <span className="muted" style={{ fontSize: 13 }}>Fee</span>
          <span className="num" style={{ fontSize: 13 }}>$0.00</span>
        </div>
      </div>

      <div style={{ padding: '12px 20px 24px' }}>
        <button
          className="btn"
          disabled={!amount || Number(amount) === 0}
          onClick={() => onSubmit({
            from: fromAcc.code, to: toAcc.code, amount: Number(amount),
          })}
        >
          Transfer {money(Number(amount || 0), { decimals: 0 })}
        </button>
      </div>

      {picker && (
        <div className="scrim" onClick={() => setPicker(null)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div className="grabber" />
            <div className="sheet-hd">
              <div className="title">Select account</div>
              <button className="header-icon" onClick={() => setPicker(null)}><Icons.x /></button>
            </div>
            <div className="sheet-body">
              <div className="list">
                {accountsList.map(a => (
                  <button
                    key={a.id}
                    className="list-row"
                    onClick={() => {
                      if (picker === 'from') setFrom(a.id);
                      else setTo(a.id);
                      setPicker(null);
                    }}
                  >
                    <span className="lr-icon">{a.code.split('-')[0]}</span>
                    <span className="lr-text">
                      <span className="lr-title">{a.name}</span>
                      <span className="lr-sub">{a.type} · {a.code}</span>
                    </span>
                    <span className="lr-right">
                      <Balance className="lr-amount" value={a.balance} decimals={0} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AccountRow({ label, account, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '14px 16px',
        background: 'var(--bg-soft)', border: '1px solid var(--line)',
        borderRadius: 'var(--radius)',
        cursor: 'pointer', color: 'var(--fg)', textAlign: 'left',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <span style={{
        width: 36, height: 36, borderRadius: 999,
        background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600,
        border: '1px solid var(--line)',
      }}>{account.code.split('-')[0]}</span>
      <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <span style={{ fontSize: 11, color: 'var(--fg-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
        <span style={{ fontSize: 15, fontWeight: 500 }}>{account.name}</span>
        <Balance className="" value={account.balance} decimals={2}
          as="span" />
      </span>
      <Icons.chevronRight size={18} />
    </button>
  );
}

window.Move = Move;
