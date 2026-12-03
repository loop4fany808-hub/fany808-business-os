'use client';

import { useMemo, useState } from 'react';

type Deal = {
  id: number;
  artist: string;
  initials: string;
  project: string;
  value: number;
  stage: string;
  source: string;
  followUp: string;
  color: string;
};

const initialDeals: Deal[] = [
  { id: 1, artist: 'Amara J', initials: 'AJ', project: 'Exclusive beat license', value: 2400, stage: 'New lead', source: 'Instagram', followUp: 'Today', color: 'violet' },
  { id: 2, artist: 'Kai Rivers', initials: 'KR', project: 'EP production', value: 5200, stage: 'Contacted', source: 'Referral', followUp: 'Tomorrow', color: 'blue' },
  { id: 3, artist: 'Nia Sol', initials: 'NS', project: 'Mix & mastering', value: 850, stage: 'Negotiation', source: 'Website', followUp: 'Dec 08', color: 'rose' },
  { id: 4, artist: 'Milo Banks', initials: 'MB', project: 'Artist development', value: 1800, stage: 'New lead', source: 'Instagram', followUp: 'Dec 09', color: 'green' },
  { id: 5, artist: 'Zara Moon', initials: 'ZM', project: 'Premium license', value: 1200, stage: 'Won', source: 'YouTube', followUp: 'Complete', color: 'amber' },
  { id: 6, artist: 'Theo West', initials: 'TW', project: 'Production package', value: 3500, stage: 'Negotiation', source: 'Referral', followUp: 'Dec 10', color: 'cyan' },
];

const stages = ['New lead', 'Contacted', 'Negotiation', 'Won'];
const money = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);

export default function Home() {
  const [deals, setDeals] = useState(initialDeals);
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newArtist, setNewArtist] = useState('');
  const [newProject, setNewProject] = useState('');
  const [newValue, setNewValue] = useState('');

  const filteredDeals = useMemo(() => deals.filter((deal) => `${deal.artist} ${deal.project} ${deal.source}`.toLowerCase().includes(query.toLowerCase())), [deals, query]);
  const pipelineValue = deals.filter((deal) => !['Won', 'Lost'].includes(deal.stage)).reduce((sum, deal) => sum + deal.value, 0);
  const closeDeal = (id: number) => setDeals((all) => all.map((deal) => deal.id === id ? { ...deal, stage: stages[Math.min(stages.indexOf(deal.stage) + 1, stages.length - 1)] } : deal));
  const addDeal = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newArtist.trim() || !newProject.trim() || !Number(newValue)) return;
    setDeals((all) => [{ id: Date.now(), artist: newArtist.trim(), initials: newArtist.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(), project: newProject.trim(), value: Number(newValue), stage: 'New lead', source: 'Direct', followUp: 'Set reminder', color: 'gold' }, ...all]);
    setNewArtist(''); setNewProject(''); setNewValue(''); setShowForm(false);
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark">F</span><span>FANY<span className="brand-gold">808</span><small>BUSINESS OS</small></span></a>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list" aria-label="Main navigation">
          <a className="nav-item active" href="#pipeline"><span className="nav-icon">◫</span> Overview</a>
          <a className="nav-item" href="#pipeline"><span className="nav-icon">◎</span> CRM <span className="nav-count">06</span></a>
          <a className="nav-item disabled" href="#beats"><span className="nav-icon">♫</span> Beat catalog <span className="soon">SOON</span></a>
          <a className="nav-item disabled" href="#clients"><span className="nav-icon">♧</span> Clients <span className="soon">SOON</span></a>
          <a className="nav-item disabled" href="#finance"><span className="nav-icon">▤</span> Finances <span className="soon">SOON</span></a>
        </nav>
        <div className="sidebar-bottom"><div className="workspace-card"><span className="status-dot"/> <span><b>Workspace ready</b><small>CRM preview mode</small></span></div><div className="profile"><div className="avatar avatar-gold">F</div><span><b>FANY808</b><small>Administrator</small></span><span className="profile-menu">···</span></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Overview</b></div><div className="top-actions"><div className="date-chip"><span>◷</span> December 2026</div><button className="icon-button" aria-label="Notifications">♧<i /></button><div className="avatar avatar-small">F</div></div></header>
        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> YOUR BUSINESS AT A GLANCE</div><h1>Good business starts <em>here.</em></h1><p className="subheading">A clear view of your artist relationships and opportunities.</p></div><button className="primary-button" onClick={() => setShowForm(true)}><span>＋</span> Add lead</button></div>

          <section className="metrics" aria-label="CRM summary">
            <article className="metric-card"><div className="metric-top"><span>OPEN PIPELINE</span><span className="metric-icon gold-icon">↗</span></div><div className="metric-value">{money(pipelineValue)}</div><div className="metric-foot"><span className="metric-note">Potential deal value</span><span className="trend">↗ Live</span></div></article>
            <article className="metric-card"><div className="metric-top"><span>ACTIVE LEADS</span><span className="metric-icon">◎</span></div><div className="metric-value">{deals.filter((d) => !['Won', 'Lost'].includes(d.stage)).length.toString().padStart(2, '0')}</div><div className="metric-foot"><span className="metric-note">Across your pipeline</span><span className="metric-badge">+2 this week</span></div></article>
            <article className="metric-card"><div className="metric-top"><span>FOLLOW-UPS</span><span className="metric-icon">◷</span></div><div className="metric-value">03 <small>due soon</small></div><div className="metric-foot"><span className="metric-note">Keep the momentum</span><span className="metric-badge neutral">View tasks →</span></div></article>
            <article className="metric-card"><div className="metric-top"><span>CONVERSION</span><span className="metric-icon">⌁</span></div><div className="metric-value">24<small>%</small></div><div className="metric-foot"><span className="metric-note">Lead to client</span><span className="metric-badge">+4.2% this month</span></div></article>
          </section>

          <section className="pipeline-section" id="pipeline">
            <div className="section-heading"><div><div className="eyebrow">SALES WORKSPACE</div><h2>Sales pipeline <span className="total-pill">{deals.length}</span></h2></div><div className="pipeline-actions"><label className="search-box"><span>⌕</span><input aria-label="Search leads" placeholder="Search leads..." value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>⌘ K</kbd></label><button className="view-toggle selected" aria-label="Kanban view">▦</button><button className="view-toggle" aria-label="List view">☷</button></div></div>
            <div className="pipeline-board">{stages.map((stage) => {
              const stageDeals = filteredDeals.filter((deal) => deal.stage === stage);
              return <div className="pipeline-column" key={stage}><div className="column-heading"><div><span className={`stage-dot stage-${stage.toLowerCase().replace(' ', '-')}`} />{stage}<span className="column-count">{stageDeals.length}</span></div><button className="more-button" aria-label={`More ${stage} options`}>···</button></div><div className="deal-list">{stageDeals.map((deal) => <article className="deal-card" key={deal.id}><div className="deal-card-top"><div className={`avatar avatar-${deal.color}`}>{deal.initials}</div><button className="more-button" aria-label={`Options for ${deal.artist}`}>···</button></div><h3>{deal.artist}</h3><p className="deal-project">{deal.project}</p><div className="deal-value">{money(deal.value)} <span>USD</span></div><div className="deal-divider"/><div className="deal-meta"><span className="source-tag">{deal.source}</span><span className="follow-up">◷ {deal.followUp}</span></div><button className="advance-button" onClick={() => closeDeal(deal.id)}>{deal.stage === 'Won' ? 'Deal won ✓' : 'Move to next stage →'}</button></article>)}{stageDeals.length === 0 && <div className="empty-column">{query ? 'No matching leads' : 'Drop a deal here'}</div>}</div><button className="add-deal-link" onClick={() => setShowForm(true)}>＋ Add deal</button></div>;
            })}</div>
          </section>
          <footer className="footer-note"><span><span className="live-dot"/> Preview workspace</span><span>Your changes stay in this browser for now. Connect Supabase to save them securely.</span></footer>
        </div>
      </section>

      {showForm && <div className="modal-backdrop" onClick={() => setShowForm(false)}><form className="lead-modal" onSubmit={addDeal} onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close" onClick={() => setShowForm(false)}>×</button><div className="eyebrow">CRM · NEW OPPORTUNITY</div><h2>Add a lead</h2><p>Capture an artist or project to follow up with.</p><label>Artist / contact name<input autoFocus required value={newArtist} onChange={(event) => setNewArtist(event.target.value)} placeholder="e.g. Alex Rivers" /></label><label>Opportunity<input required value={newProject} onChange={(event) => setNewProject(event.target.value)} placeholder="e.g. Beat license" /></label><label>Estimated value (USD)<input required type="number" min="1" value={newValue} onChange={(event) => setNewValue(event.target.value)} placeholder="500" /></label><button className="primary-button modal-submit" type="submit">Create lead <span>→</span></button></form></div>}
    </main>
  );
}
