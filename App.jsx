/* App shell — tab navigation, push-stack, modal sheets, tweaks integration */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "dark",
  "privacy": false
}/*EDITMODE-END*/;

function App() {
  const [t, setT] = useTweaks(TWEAK_DEFAULTS);
  const theme = t.theme;
  const priv = t.privacy;

  const [tab, setTab] = React.useState('home');
  const [stack, setStack] = React.useState([]); // pushed screens (overlay tab)
  const [sheet, setSheet] = React.useState(null); // modal sheet
  const [toast, setToast] = React.useState(null);

  function showToast(text) {
    setToast(text);
    setTimeout(() => setToast(null), 2400);
  }

  function open(item) {
    if (item.type === 'trade') {
      setSheet({ type: 'trade', ticker: item.ticker || 'AAPL', side: item.side || 'buy' });
    } else {
      setStack((s) => [...s, item]);
    }
  }

  function back() {
    setStack((s) => s.slice(0, -1));
  }

  function navigate(screen) {
    if (['notifications', 'documents'].includes(screen)) {
      setStack((s) => [...s, { type: screen }]);
    } else if (screen === 'profile') {
      setTab('profile');
    } else if (screen === 'move') {
      setTab('move');
    } else if (screen === 'activity') {
      setTab('activity');
    }
  }

  const top = stack[stack.length - 1];

  // Tabbed screen
  let tabScreen;
  if (tab === 'home') {
    tabScreen = (
      <Home
        onOpen={open}
        onNavigate={navigate}
        priv={priv}
        togglePriv={() => setT('privacy', !priv)}
      />
    );
  } else if (tab === 'move') {
    tabScreen = (
      <Move
        onBack={() => setTab('home')}
        onSubmit={(d) => { setTab('home'); showToast(`Transferred ${money(d.amount, { decimals: 0 })} → ${d.to}`); }}
      />
    );
  } else if (tab === 'activity') {
    tabScreen = <Activity onBack={() => setTab('home')} />;
  } else if (tab === 'profile') {
    tabScreen = (
      <Profile
        onBack={() => setTab('home')}
        theme={theme}
        toggleTheme={() => setT('theme', theme === 'dark' ? 'light' : 'dark')}
        priv={priv}
        togglePriv={() => setT('privacy', !priv)}
        onOpen={open}
      />
    );
  }

  // Push (overlay)
  let pushScreen = null;
  if (top) {
    if (top.type === 'account') {
      pushScreen = <Account accountId={top.accountId} onBack={back} onOpen={open} />;
    } else if (top.type === 'ticker') {
      pushScreen = <Ticker ticker={top.ticker} onBack={back}
                           onTrade={({ side, ticker }) => setSheet({ type: 'trade', side, ticker })} />;
    } else if (top.type === 'notifications') {
      pushScreen = <Notifications onBack={back} />;
    } else if (top.type === 'documents') {
      pushScreen = <Documents onBack={back} />;
    }
  }

  const dark = theme === 'dark';

  return (
    <>
      <IOSDevice dark={dark}>
        <div
          className={`app-root ${priv ? 'priv' : ''}`}
          data-theme={theme}
          data-screen-label={top ? `Push: ${top.type}` : `Tab: ${tab}`}
        >
          <div className="scroll">
            {pushScreen || tabScreen}
          </div>

          <div className="tabbar">
            {[
              { id: 'home',     label: 'Home',     icon: 'home' },
              { id: 'move',     label: 'Move',     icon: 'move' },
              { id: 'activity', label: 'Activity', icon: 'activity' },
              { id: 'profile',  label: 'Profile',  icon: 'profile' },
            ].map((tb) => (
              <button
                key={tb.id}
                className={`tab-btn ${tab === tb.id && stack.length === 0 ? 'active' : ''}`}
                onClick={() => { setStack([]); setTab(tb.id); }}
              >
                {React.createElement(Icons[tb.icon], { size: 22 })}
                <span className="lbl">{tb.label}</span>
              </button>
            ))}
          </div>

          {sheet?.type === 'trade' && (
            <Trade
              ticker={sheet.ticker}
              side={sheet.side}
              onClose={() => setSheet(null)}
              onSubmit={(o) => {
                setSheet(null);
                showToast(`${o.side === 'buy' ? 'Buy' : 'Sell'} order placed · ${o.shares} ${o.ticker}`);
              }}
            />
          )}

          {toast && (
            <div className="toast">
              <Icons.check size={18} />
              <span>{toast}</span>
            </div>
          )}
        </div>
      </IOSDevice>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Appearance">
          <TweakRadio
            label="Theme"
            value={theme}
            options={[{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }]}
            onChange={(v) => setT('theme', v)}
          />
          <TweakToggle
            label="Privacy mode"
            value={priv}
            onChange={(v) => setT('privacy', v)}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

window.App = App;
window.TWEAK_DEFAULTS = TWEAK_DEFAULTS;
