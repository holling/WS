/* Chart components — pure SVG, no chart lib */

// Smooth path generator using monotone cubic interpolation (simple version)
function smoothPath(points) {
  if (points.length < 2) return '';
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const mx = (x0 + x1) / 2;
    d += ` C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`;
  }
  return d;
}

/**
 * StackedArea — 4-layer stacked area chart with smooth curves.
 * series: number[][]  (one array per account, each same length)
 * colors: string[]    (one CSS color per account)
 */
function StackedArea({ series, colors, height = 200, padding = 0 }) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(360);
  React.useLayoutEffect(() => {
    if (ref.current) setW(ref.current.clientWidth);
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const n = series[0].length;
  const xs = Array.from({ length: n }, (_, i) => (i / (n - 1)) * w);
  // build cumulative for stacking (bottom -> top: top-of-stack drawn first as background)
  const cum = Array.from({ length: n }, () => 0);
  const stacked = series.map(arr => {
    const layer = arr.map((v, i) => {
      cum[i] += v;
      return cum[i];
    });
    return layer.slice();
  });

  const total = cum.slice();
  const maxV = Math.max(...total) * 1.04;
  const yScale = v => height - (v / maxV) * height;

  // Draw from largest (top of stack) to smallest so smaller layers paint on top.
  // We pre-compute fill paths: between top of cumulative and bottom (0 or prev cum).
  const layers = stacked.map((cum, idx) => {
    const topPts = cum.map((v, i) => [xs[i], yScale(v)]);
    const prevCum = idx === 0 ? Array(n).fill(0) : stacked[idx - 1];
    const botPts = prevCum.map((v, i) => [xs[i], yScale(v)]);
    const top = smoothPath(topPts);
    const bot = botPts.slice().reverse().map(([x, y], i) =>
      `${i === 0 ? 'L' : 'L'} ${x} ${y}`).join(' ');
    return { top, fill: `${top} ${bot} Z` };
  });

  return (
    <div ref={ref} style={{ width: '100%' }}>
      <svg
        viewBox={`0 0 ${w} ${height}`}
        width={w}
        height={height}
        preserveAspectRatio="none"
        style={{ display: 'block' }}
      >
        {layers.map((layer, idx) => (
          <g key={idx}>
            <path d={layer.fill} fill={colors[idx]} opacity={0.95} />
          </g>
        )).reverse() /* draw biggest first so smallest is on top */}
        {/* Top stroke line on the overall envelope */}
        <path d={smoothPath(stacked[stacked.length - 1].map((v, i) => [xs[i], yScale(v)]))}
              fill="none" stroke="var(--fg)" strokeWidth="1.5" strokeLinecap="round" />
        {/* End marker */}
        {(() => {
          const last = stacked[stacked.length - 1];
          const x = xs[n - 1];
          const y = yScale(last[n - 1]);
          return <circle cx={x} cy={y} r="3.5" fill="var(--fg)" />;
        })()}
      </svg>
    </div>
  );
}

/** Sparkline — single line, no fill, no axes */
function Sparkline({ data, width = 200, height = 32, color = 'currentColor', strokeWidth = 1.5, fill = false }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = (max - min) || 1;
  const n = data.length;
  const pts = data.map((v, i) => [
    (i / (n - 1)) * width,
    height - ((v - min) / range) * height * 0.9 - height * 0.05,
  ]);
  const path = smoothPath(pts);
  const area = `${path} L ${width} ${height} L 0 ${height} Z`;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" width="100%" height={height}>
      {fill && <path d={area} fill={color} opacity="0.10" />}
      <path d={path} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** PriceChart — line + area for a single asset, with hover dot at end */
function PriceChart({ data, height = 180, up = true }) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(360);
  React.useLayoutEffect(() => {
    if (ref.current) setW(ref.current.clientWidth);
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const min = Math.min(...data) * 0.995;
  const max = Math.max(...data) * 1.005;
  const range = max - min;
  const n = data.length;
  const pts = data.map((v, i) => [
    (i / (n - 1)) * w,
    height - ((v - min) / range) * height * 0.85 - height * 0.075,
  ]);
  const path = smoothPath(pts);
  const area = `${path} L ${w} ${height} L 0 ${height} Z`;
  const color = up ? 'var(--pos)' : 'var(--neg)';
  const [end] = pts.slice(-1);

  return (
    <div ref={ref} style={{ width: '100%' }}>
      <svg viewBox={`0 0 ${w} ${height}`} width={w} height={height} preserveAspectRatio="none" style={{ display: 'block' }}>
        <defs>
          <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.20" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#priceFill)" />
        <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={end[0]} cy={end[1]} r="4" fill={color} />
        <circle cx={end[0]} cy={end[1]} r="9" fill={color} opacity="0.15" />
      </svg>
    </div>
  );
}

/* PriceChart already used. Add a SingleArea component for the home chart. */

function SingleArea({ data, height = 200, color, fillFrom, fillTo }) {
  const ref = React.useRef(null);
  const [w, setW] = React.useState(360);
  React.useLayoutEffect(() => {
    if (ref.current) setW(ref.current.clientWidth);
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const min = Math.min(...data) * 0.985;
  const max = Math.max(...data) * 1.005;
  const range = (max - min) || 1;
  const n = data.length;
  const pts = data.map((v, i) => [
    (i / (n - 1)) * w,
    height - ((v - min) / range) * height * 0.88 - height * 0.06,
  ]);
  const path = smoothPath(pts);
  const area = `${path} L ${w} ${height} L 0 ${height} Z`;
  const stroke = color || 'var(--brand)';
  const a = fillFrom || stroke;
  const b = fillTo || stroke;
  const gid = React.useId();

  // last point
  const [ex, ey] = pts[pts.length - 1];

  return (
    <div ref={ref} style={{ width: '100%' }}>
      <svg viewBox={`0 0 ${w} ${height}`} width={w} height={height} preserveAspectRatio="none" style={{ display: 'block' }}>
        <defs>
          <linearGradient id={`g-${gid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={a} stopOpacity="0.55" />
            <stop offset="60%"  stopColor={a} stopOpacity="0.18" />
            <stop offset="100%" stopColor={b} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#g-${gid})`} />
        <path d={path} fill="none" stroke={stroke} strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={ex} cy={ey} r="9" fill={stroke} opacity="0.15" />
        <circle cx={ex} cy={ey} r="3.5" fill={stroke} />
      </svg>
    </div>
  );
}

window.StackedArea = StackedArea;
window.Sparkline = Sparkline;
window.PriceChart = PriceChart;
window.SingleArea = SingleArea;

// Compute total-portfolio series by summing all account series, then slice for a timeframe.
function totalSeries(allSeries, tf) {
  const n = allSeries[0].length;
  const total = Array.from({ length: n }, (_, i) =>
    allSeries.reduce((sum, arr) => sum + arr[i], 0));
  if (tf === '1W') return total.slice(-7);
  if (tf === '1M') return total.slice(-30);
  if (tf === '3M') return total.slice(-90);
  return total;
}
window.totalSeries = totalSeries;
