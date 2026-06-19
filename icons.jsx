/* Icons — financial app vocabulary, Lucide-style 1.5px stroke */

function Ic({ children, size = 20, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
         strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...rest}>{children}</svg>
  );
}

const Icons = {
  // tabs
  home:        (p) => <Ic {...p}><path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></Ic>,
  invest:      (p) => <Ic {...p}><path d="M3 17l6-6 4 4 8-9"/><path d="M14 6h7v7"/></Ic>,
  move:        (p) => <Ic {...p}><path d="M5 12h14M5 12l4-4M5 12l4 4"/><path d="M19 5l-2 2M19 19l-2-2"/></Ic>,
  activity:    (p) => <Ic {...p}><path d="M3 12h4l3-9 4 18 3-9h4"/></Ic>,
  profile:     (p) => <Ic {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></Ic>,

  // header
  bell:        (p) => <Ic {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></Ic>,
  search:      (p) => <Ic {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></Ic>,
  eye:         (p) => <Ic {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></Ic>,
  eyeOff:      (p) => <Ic {...p}><path d="M17.94 17.94A10 10 0 0 1 12 20c-7 0-11-8-11-8a18 18 0 0 1 5.06-5.94M9.9 4.24A10 10 0 0 1 12 4c7 0 11 8 11 8a18 18 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></Ic>,

  // actions
  arrowUpRight:(p) => <Ic {...p}><path d="M7 17L17 7M7 7h10v10"/></Ic>,
  arrowDownLeft:(p)=> <Ic {...p}><path d="M17 7L7 17M17 17H7V7"/></Ic>,
  arrowRight:  (p) => <Ic {...p}><path d="M5 12h14M13 5l7 7-7 7"/></Ic>,
  arrowLeft:   (p) => <Ic {...p}><path d="M19 12H5M11 5l-7 7 7 7"/></Ic>,
  chevronRight:(p) => <Ic {...p}><path d="M9 6l6 6-6 6"/></Ic>,
  chevronDown: (p) => <Ic {...p}><path d="M6 9l6 6 6-6"/></Ic>,
  chevronUp:   (p) => <Ic {...p}><path d="M18 15l-6-6-6 6"/></Ic>,
  plus:        (p) => <Ic {...p}><path d="M12 5v14M5 12h14"/></Ic>,
  minus:       (p) => <Ic {...p}><path d="M5 12h14"/></Ic>,
  x:           (p) => <Ic {...p}><path d="M18 6L6 18M6 6l12 12"/></Ic>,
  check:       (p) => <Ic {...p}><path d="M20 6L9 17l-5-5"/></Ic>,

  // domain
  trade:       (p) => <Ic {...p}><path d="M7 17h13M14 13l6 4-6 4"/><path d="M17 7H4M10 11L4 7l6-4"/></Ic>,
  send:        (p) => <Ic {...p}><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></Ic>,
  deposit:     (p) => <Ic {...p}><path d="M12 3v12M6 9l6 6 6-6"/><path d="M4 21h16"/></Ic>,
  doc:         (p) => <Ic {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></Ic>,
  bank:        (p) => <Ic {...p}><path d="M3 21h18"/><path d="M3 10h18"/><path d="M5 6l7-4 7 4"/><path d="M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/></Ic>,
  shield:      (p) => <Ic {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></Ic>,
  card:        (p) => <Ic {...p}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></Ic>,
  globe:       (p) => <Ic {...p}><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></Ic>,
  building:    (p) => <Ic {...p}><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01M10 21v-4h4v4"/></Ic>,
  star:        (p) => <Ic {...p}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01z"/></Ic>,
  starFilled:  (p) => <Ic {...p} fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01z"/></Ic>,
  bolt:        (p) => <Ic {...p}><path d="M13 2L3 14h8l-1 8 10-12h-8z"/></Ic>,
  briefcase:   (p) => <Ic {...p}><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></Ic>,
  pie:         (p) => <Ic {...p}><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></Ic>,
  more:        (p) => <Ic {...p}><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></Ic>,
  filter:      (p) => <Ic {...p}><path d="M22 3H2l8 9.46V19l4 2v-8.54z"/></Ic>,
  download:    (p) => <Ic {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></Ic>,
  lock:        (p) => <Ic {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></Ic>,
  user:        (p) => <Ic {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></Ic>,
  alert:       (p) => <Ic {...p}><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></Ic>,
  info:        (p) => <Ic {...p}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></Ic>,
  sun:         (p) => <Ic {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></Ic>,
  moon:        (p) => <Ic {...p}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></Ic>,
  trendUp:     (p) => <Ic {...p}><path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></Ic>,
  trendDown:   (p) => <Ic {...p}><path d="M22 17l-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/></Ic>,
};

window.Icons = Icons;
