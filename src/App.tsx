import './App.css'

function App() {
  return (
    <div className="app-shell">

      {/* ── SIDEBAR ── */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-emblem">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 14l-3-3 1.41-1.41L11 12.17l4.59-4.58L17 9l-6 6z"/>
              </svg>
            </div>
            <span className="logo-text">PenitTrack</span>
          </div>
          <div className="sidebar-subtitle">Direction Administration Pénitentiaire</div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-label">Navigation principale</div>

          <a className="nav-item active" href="#">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
            </svg>
            Tableau de bord
          </a>
          <a className="nav-item" href="#">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
            </svg>
            Registre des détenues
          </a>
          <a className="nav-item" href="#">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/>
            </svg>
            Dossiers individuels
          </a>
          <a className="nav-item" href="#">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/>
            </svg>
            Suivi des libérations
          </a>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-label">Administration</div>
          <a className="nav-item" href="#">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
            </svg>
            Archivage
          </a>
          <a className="nav-item" href="#">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
            </svg>
            Export CSV / PDF
          </a>
          <a className="nav-item" href="#">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 14l-3-3 1.41-1.41L11 12.17l4.59-4.58L17 9l-6 6z"/>
            </svg>
            Journal d'audit
          </a>
          <a className="nav-item" href="#">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94zM12,15.6c-1.98,0-3.6-1.62-3.6-3.6s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
            </svg>
            Paramètres
          </a>
        </div>

        <div className="sidebar-footer">
          <div className="user-card">
            <div className="user-avatar">SC</div>
            <div style={{ flex: 1 }}>
              <div className="user-name">Sgt. Coulibaly</div>
              <div className="user-role">Administrateur</div>
            </div>
            <svg viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)" width="14" height="14">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
          </div>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div className="main">

        {/* TOPBAR */}
        <div className="topbar">
          <div className="topbar-left">
            Accueil
            <span className="breadcrumb-sep">›</span>
            <span className="current-page">Tableau de bord</span>
          </div>
          <div className="topbar-right">
            <div className="topbar-date" id="currentDate">
              {new Date().toLocaleDateString('fr-FR', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
              })}
            </div>
            <button className="btn btn-outline">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M15 17v2H3v-2h12zm6-7v2H3v-2h18zM3 3h18v2H3V3z"/>
              </svg>
              Rapport
            </button>
            <button className="btn btn-primary">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
              Nouvelle entrée
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="content">

          {/* Page header */}
          <div className="page-header">
            <div>
              <div className="page-title">Tableau de bord opérationnel</div>
              <div className="page-subtitle">Suivi en temps réel — Maison d'Arrêt et de Correction de Thiès</div>
            </div>
          </div>

          {/* Alert banner */}
          <div className="alert-banner">
            <svg viewBox="0 0 24 24">
              <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
            </svg>
            <div>
              <strong>3 libérations prévues cette semaine</strong> — Dossiers à finaliser avant le 28/02/2026. Vérifier les conditions de mise en liberté.
            </div>
          </div>

          {/* Stats grid */}
          <div className="stats-grid">
            <div className="stat-card navy">
              <div className="stat-label">Effectif total</div>
              <div className="stat-value">248</div>
              <div className="stat-meta">
                <span className="stat-badge badge-up">↑ +5</span>
                <span>vs mois précédent</span>
              </div>
            </div>
            <div className="stat-card blue">
              <div className="stat-label">En détention</div>
              <div className="stat-value">211</div>
              <div className="stat-meta">
                Capacité max : 280 — <strong style={{ color: '#16a34a' }}>75%</strong>
              </div>
            </div>
            <div className="stat-card amber">
              <div className="stat-label">Libérées (2026)</div>
              <div className="stat-value">27</div>
              <div className="stat-meta">
                <span className="stat-badge badge-up">↑ +3</span>
                <span>ce mois-ci</span>
              </div>
            </div>
            <div className="stat-card red">
              <div className="stat-label">Transférées</div>
              <div className="stat-value">10</div>
              <div className="stat-meta">
                <span className="stat-badge badge-down">↓ -1</span>
                <span>vs mois précédent</span>
              </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="toolbar">
            <div className="search-wrap">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
              </svg>
              <input className="search-input" type="text" placeholder="Rechercher par nom, identifiant ou cellule..." />
            </div>
            <div className="toolbar-divider" />
            <select className="select-filter">
              <option>Statut (tous)</option>
              <option>En détention</option>
              <option>Libérée</option>
              <option>Transférée</option>
            </select>
            <select className="select-filter">
              <option>Cellule (toutes)</option>
              <option>Bloc A</option>
              <option>Bloc B</option>
              <option>Bloc C</option>
            </select>
            <select className="select-filter">
              <option>Période (toutes)</option>
              <option>Entrées ce mois</option>
              <option>Libérations à venir</option>
            </select>
            <div className="toolbar-divider" />
            <button className="btn btn-outline">
              <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 13, height: 13 }}>
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
              </svg>
              Exporter
            </button>
          </div>

          {/* Table */}
          <div className="table-wrap">
            <div className="table-header">
              <div className="table-title">Registre des détenues</div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="table-count">248 enregistrements</span>
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Identifiant</th>
                    <th>Nom complet</th>
                    <th>Cellule</th>
                    <th>Date d'entrée</th>
                    <th>Libération prévue</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="td-id">DET-2026-0012</td>
                    <td className="td-name">Awa Diop</td>
                    <td><span className="td-cell">A-12</span></td>
                    <td>12 jan. 2026</td>
                    <td>12 jan. 2028</td>
                    <td><span className="status-badge status-active"><span className="status-dot" />En détention</span></td>
                    <td><button className="action-btn">Consulter</button></td>
                  </tr>
                  <tr>
                    <td className="td-id">DET-2025-0345</td>
                    <td className="td-name">Fatou Ndiaye</td>
                    <td><span className="td-cell">B-08</span></td>
                    <td>03 sep. 2025</td>
                    <td>
                      <div className="release-indicator">
                        03 mars 2026
                        <span className="release-warning">⚠ Imminente</span>
                      </div>
                    </td>
                    <td><span className="status-badge status-released"><span className="status-dot" />Libérée</span></td>
                    <td><button className="action-btn">Consulter</button></td>
                  </tr>
                  <tr>
                    <td className="td-id">DET-2024-0187</td>
                    <td className="td-name">Mariam Sarr</td>
                    <td><span className="td-cell">C-15</span></td>
                    <td>18 juin 2024</td>
                    <td>18 déc. 2026</td>
                    <td><span className="status-badge status-transferred"><span className="status-dot" />Transférée</span></td>
                    <td><button className="action-btn">Consulter</button></td>
                  </tr>
                  <tr>
                    <td className="td-id">DET-2025-0209</td>
                    <td className="td-name">Rokhaya Fall</td>
                    <td><span className="td-cell">A-07</span></td>
                    <td>22 mai 2025</td>
                    <td>22 mai 2027</td>
                    <td><span className="status-badge status-active"><span className="status-dot" />En détention</span></td>
                    <td><button className="action-btn">Consulter</button></td>
                  </tr>
                  <tr>
                    <td className="td-id">DET-2026-0003</td>
                    <td className="td-name">Ndèye Mbaye</td>
                    <td><span className="td-cell">B-02</span></td>
                    <td>04 jan. 2026</td>
                    <td>
                      <div className="release-indicator">
                        04 avr. 2026
                        <span className="release-warning">⚠ Imminente</span>
                      </div>
                    </td>
                    <td><span className="status-badge status-active"><span className="status-dot" />En détention</span></td>
                    <td><button className="action-btn">Consulter</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="pagination">
              <div className="pagination-info">Affichage 1–5 sur 248 enregistrements</div>
              <div className="pagination-controls">
                <button className="page-btn">‹</button>
                <button className="page-btn active">1</button>
                <button className="page-btn">2</button>
                <button className="page-btn">3</button>
                <button className="page-btn">…</button>
                <button className="page-btn">50</button>
                <button className="page-btn">›</button>
              </div>
            </div>
          </div>

          {/* Bottom grid — chart + journal */}
          <div className="bottom-grid">
            <div className="chart-card">
              <div className="chart-card-header">
                <div>
                  <div className="chart-title">Évolution des entrées — 6 derniers mois</div>
                  <div className="chart-subtitle">Nouvelles incarcérations par mois</div>
                </div>
                <div className="chart-legend">
                  <div className="legend-item">
                    <div className="legend-dot" style={{ background: 'var(--blue)' }} />
                    Entrées
                  </div>
                  <div className="legend-item">
                    <div className="legend-dot" style={{ background: 'var(--surface-2)' }} />
                    Sorties
                  </div>
                </div>
              </div>
              <div className="chart-area">
                {[
                  { label: 'SEP', primary: 55, secondary: 40 },
                  { label: 'OCT', primary: 70, secondary: 30 },
                  { label: 'NOV', primary: 60, secondary: 50 },
                  { label: 'DÉC', primary: 85, secondary: 35 },
                  { label: 'JAN', primary: 75, secondary: 45 },
                  { label: 'FÉV', primary: 95, secondary: 28 },
                ].map(({ label, primary, secondary }) => (
                  <div key={label} className="chart-col">
                    <div className="bar-group">
                      <div className="bar bar-secondary" style={{ height: secondary }} />
                      <div className="bar bar-primary"   style={{ height: primary }} />
                    </div>
                    <div className="chart-label">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="activity-card">
              <div className="activity-title">
                Journal récent
                <span style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 400 }}>Aujourd'hui</span>
              </div>
              {[
                { type: 'entry',    icon: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z', text: <>Entrée enregistrée — <strong>Aïssatou Camara</strong> (DET-2026-0025)</>, time: '09:14 — Sgt. Coulibaly' },
                { type: 'release',  icon: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z', text: <>Libération effective — <strong>Fatou Ndiaye</strong> (DET-2025-0345)</>, time: '08:30 — Chef de garde' },
                { type: 'transfer', icon: 'M10 9h4V6h3l-5-5-5 5h3v3zm-1 1H6V7l-5 5 5 5v-3h3v-4zm14 2l-5-5v3h-3v4h3v3l5-5zm-9 3h-4v3H7l5 5 5-5h-3v-3z', text: <>Transfert vers MAC Dakar — <strong>Mariam Sarr</strong></>, time: 'Hier, 16:45 — Inspecteur Diallo' },
                { type: 'entry',    icon: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z', text: <>Dossier mis à jour — <strong>Awa Diop</strong> (DET-2026-0012)</>, time: 'Hier, 14:20 — Sgt. Coulibaly' },
              ].map(({ type, icon, text, time }, i) => (
                <div key={i} className="activity-item">
                  <div className={`activity-icon act-${type === 'entry' ? 'entry' : type === 'release' ? 'release' : 'transfer'}`}>
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d={icon}/></svg>
                  </div>
                  <div className="activity-body">
                    <div className="activity-text">{text}</div>
                    <div className="activity-time">{time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>{/* /content */}
      </div>{/* /main */}
    </div>   /* /app-shell */
  )
}

export default App