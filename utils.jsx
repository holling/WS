/* Formatting + small UI atoms shared across screens. */

function fmt(n, opts = {}) {
  const { sign = false, decimals = 2, compact = false } = opts;
  if (compact && Math.abs(n) >= 1000) {
    const units = [['B', 1e9], ['M', 1e6], ['K', 1e3]];
    for (const [u, v] of units) {
      if (Math.abs(n) >= v) return (n / v).toFixed(1).replace(/\.0$/, '') + u;
    }
  }
  const s = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const prefix = n < 0 ? '−' : (sign && n > 0 ? '+' : '');
  return prefix + s;
}

function money(n, { sign = false, decimals = 2, compact = false } = {}) {
  const s = fmt(Math.abs(n), { decimals, compact });
  const prefix = n < 0 ? '−$' : (sign && n > 0 ? '+$' : '$');
  return prefix + s;
}

function pct(n, { sign = true, decimals = 2 } = {}) {
  return `${sign && n > 0 ? '+' : ''}${n.toFixed(decimals)}%`;
}

/** Privacy-aware money element. Renders with .balance class + data-masked
 *  so the .priv wrapper can hide it via CSS. */
function Balance({ value, sign = false, decimals = 2, className = '', as: As = 'span' }) {
  const text = money(value, { sign, decimals });
  // mask = same width, dots
  const mask = '••••••';
  return (
    <As className={`num balance ${className}`} data-masked={mask}>{text}</As>
  );
}

/** Delta chip */
function DeltaChip({ value, pctValue, decimals = 2 }) {
  const up = value >= 0;
  return (
    <span className={`chip ${up ? 'pos' : 'neg'}`}>
      {up ? '▲' : '▼'} {money(Math.abs(value), { decimals })} ({pctValue >= 0 ? '+' : '−'}{Math.abs(pctValue).toFixed(2)}%)
    </span>
  );
}

function Delta({ value, pctValue, decimals = 2 }) {
  const up = value >= 0;
  return (
    <span className={`num ${up ? '' : ''}`} style={{ color: up ? 'var(--pos)' : 'var(--neg)' }}>
      {up ? '+' : '−'}{money(Math.abs(value), { decimals })} · {up ? '+' : '−'}{Math.abs(pctValue).toFixed(2)}%
    </span>
  );
}

window.fmt = fmt;
window.money = money;
window.pct = pct;
window.Balance = Balance;
window.DeltaChip = DeltaChip;
window.Delta = Delta;
