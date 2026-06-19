/* Documents — statements, tax docs, reports */

function Documents({ onBack }) {
  const [filter, setFilter] = React.useState('All');
  const filtered = filter === 'All'
    ? DATA.documents
    : DATA.documents.filter(d => d.kind === filter);

  return (
    <div className="screen-enter">
      <div className="app-header">
        <button className="header-icon" onClick={onBack} aria-label="Back"><Icons.arrowLeft /></button>
        <div className="greeting" style={{ textAlign: 'center', flex: 1, minWidth: 0 }}>
          <div className="hello">Documents</div>
          <div className="name">Statements & tax</div>
        </div>
        <button className="header-icon" aria-label="Search"><Icons.search /></button>
      </div>

      <div style={{ padding: '4px 20px 16px' }}>
        <div className="seg">
          {['All', 'Statement', 'Tax document', 'Report'].map(k => (
            <button key={k} className={`seg-item ${filter === k ? 'active' : ''}`} onClick={() => setFilter(k)}>
              {k === 'Tax document' ? 'Tax' : k}
            </button>
          ))}
        </div>
      </div>

      <div className="list">
        {filtered.map(d => (
          <button key={d.id} className="list-row">
            <span className="lr-icon" style={{ background: 'var(--bg-soft)' }}><Icons.doc size={14} /></span>
            <span className="lr-text">
              <span className="lr-title">{d.title}</span>
              <span className="lr-sub">{d.kind} · {d.size}</span>
            </span>
            <span className="lr-right">
              <span className="lr-meta">{d.date}</span>
              <Icons.download size={16} style={{ marginTop: 4, color: 'var(--fg-muted)' }} />
            </span>
          </button>
        ))}
      </div>

      <div style={{ height: 24 }} />
    </div>
  );
}

window.Documents = Documents;
