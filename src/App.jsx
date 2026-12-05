
import { useState } from 'react'
import './App.css'

const navigation = [
  {
    title: 'GENERAL',
    items: [
      { id: 'dashboard', label: 'Tableau de bord', icon: '◈' },
      { id: 'assistant', label: 'ARCH AI Assistant', icon: '✧' },
    ],
  },
  {
    title: 'MACROECONOMIE',
    items: [
      { id: 'economic', label: 'Données économiques', icon: '▤' },
      { id: 'central-banks', label: 'Banques centrales', icon: '▦' },
      { id: 'dollar', label: 'Dollar & Obligations', icon: '＄' },
      { id: 'calendar', label: 'Calendrier économique', icon: '▣' },
    ],
  },
  {
    title: 'GOLD INTELLIGENCE',
    items: [
      { id: 'gold', label: 'Analyse fondamentale GOLD', icon: '◆' },
      { id: 'cot', label: 'COT Report', icon: '▥' },
      { id: 'etf', label: 'Gold ETF & Réserves', icon: '◉' },
      { id: 'geopolitics', label: 'Géopolitique', icon: '◎' },
    ],
  },
  {
    title: 'ARCHIVES',
    items: [
      { id: 'history', label: 'Historique des données', icon: '◷' },
      { id: 'sources', label: 'Sources & Vérification', icon: '⌕' },
    ],
  },
]

const pageInfo = {
  dashboard: {
    title: 'Tableau de bord',
    subtitle: 'Vue globale de l’environnement macroéconomique',
  },
  assistant: {
    title: 'ARCH AI Assistant',
    subtitle: 'Votre assistant intelligent d’analyse fondamentale',
  },
  economic: {
    title: 'Données économiques',
    subtitle: 'Indicateurs macroéconomiques des principales économies',
  },
  'central-banks': {
    title: 'Banques centrales',
    subtitle: 'Politique monétaire et décisions des banques centrales',
  },
  dollar: {
    title: 'Dollar & Obligations',
    subtitle: 'Dollar américain, rendements obligataires et taux réels',
  },
  calendar: {
    title: 'Calendrier économique',
    subtitle: 'Publications économiques et événements à venir',
  },
  gold: {
    title: 'Gold Intelligence',
    subtitle: 'Analyse fondamentale approfondie de l’or XAUUSD',
  },
  cot: {
    title: 'COT Report',
    subtitle: 'Positionnement des acteurs institutionnels sur les marchés',
  },
  etf: {
    title: 'Gold ETF & Réserves',
    subtitle: 'Flux des ETF et achats des banques centrales',
  },
  geopolitics: {
    title: 'Géopolitique',
    subtitle: 'Événements mondiaux et risques macroéconomiques',
  },
  history: {
    title: 'Historique des données',
    subtitle: 'Archives, évolutions et révisions des indicateurs',
  },
  sources: {
    title: 'Sources & Vérification',
    subtitle: 'Fiabilité, traçabilité et actualisation des informations',
  },
}

function App() {
  const [activePage, setActivePage] = useState('dashboard')

  const currentPage = pageInfo[activePage]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-symbol">A</div>
          <div className="brand-text">
            <strong>ARCH <span>GOLD</span></strong>
            <small>FUNDAMENTAL INTELLIGENCE</small>
          </div>
        </div>

        <div className="sidebar-divider" />

        <div className="workspace-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.title}>
              <div className="nav-heading">{group.title}</div>

              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                  onClick={() => setActivePage(item.id)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.label}</span>
                  {activePage === item.id && <span className="active-indicator" />}
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="connection-card">
            <div className="connection-heading">
              <span className="connection-dot" />
              SYSTÈME
            </div>
            <strong>Initialisation</strong>
            <small>Connexion aux sources en attente</small>
          </div>

          <div className="sidebar-footer">
            <span>ARCH GOLD</span>
            <span>V1.0</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>ARCH GOLD</span>
            <span className="breadcrumb-separator">/</span>
            <strong>{currentPage.title}</strong>
          </div>

          <div className="topbar-right">
            <div className="system-status">
              <span className="connection-dot" />
              Sources non connectées
            </div>
            <div className="user-avatar">A</div>
          </div>
        </header>

        <div className="page-container">
          <section className="welcome-section">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                FUNDAMENTAL INTELLIGENCE PLATFORM
              </div>

              <h1>{currentPage.title}</h1>
              <p>{currentPage.subtitle}</p>
            </div>

            <div className="date-display">
              <span>ESPACE PERSONNEL</span>
              <strong>ARCH GOLD</strong>
            </div>
          </section>

          {activePage === 'dashboard' ? (
            <Dashboard onNavigate={setActivePage} />
          ) : activePage === 'assistant' ? (
            <AssistantPage />
          ) : (
            <ModulePage page={activePage} />
          )}

          <footer className="main-footer">
            <span>ARCH GOLD FUNDAMENTAL ASSISTANT</span>
            <span>ANALYSE • VÉRIFICATION • INTELLIGENCE</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

function Dashboard({ onNavigate }) {
  const indicators = [
    { label: 'BIAS FONDAMENTAL GOLD', value: 'En attente', detail: 'Données non connectées' },
    { label: 'FORCE DU DOLLAR USD', value: 'Inconnue', detail: 'DXY non connecté' },
    { label: 'TAUX RÉELS US', value: 'Inconnus', detail: 'Source FRED en attente' },
    { label: 'POLITIQUE DE LA FED', value: 'En attente', detail: 'Données non disponibles' },
  ]

  return (
    <>
      <section className="section-heading">
        <div>
          <h2>Vue macroéconomique</h2>
          <p>État général des données fondamentales</p>
        </div>
        <span className="section-tag">APERÇU GLOBAL</span>
      </section>

      <div className="indicator-grid">
        {indicators.map((item, index) => (
          <article className="indicator-card" key={item.label}>
            <div className="card-topline">
              <span>{item.label}</span>
              <span className="card-number">0{index + 1}</span>
            </div>
            <strong className="indicator-value">{item.value}</strong>
            <div className="indicator-detail">
              <span className="status-dot" />
              {item.detail}
            </div>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="panel overview-panel">
          <div className="panel-header">
            <div>
              <h3>Analyse fondamentale GOLD</h3>
              <p>Interprétation globale du contexte XAUUSD</p>
            </div>
            <span className="panel-icon">◆</span>
          </div>

          <div className="gold-overview">
            <div className="gold-symbol">Au</div>
            <div>
              <strong>XAUUSD</strong>
              <span>GOLD / US DOLLAR</span>
            </div>
          </div>

          <div className="analysis-placeholder">
            <span className="placeholder-icon">⌁</span>
            <strong>Analyse en attente de données</strong>
            <p>
              L'assistant ne formulera aucun biais fondamental sans
              informations fiables et vérifiées.
            </p>
          </div>

          <button
            className="text-action"
            type="button"
            onClick={() => onNavigate('gold')}
          >
            Explorer GOLD <span>→</span>
          </button>
        </section>

        <section className="panel sources-panel">
          <div className="panel-header">
            <div>
              <h3>État des sources</h3>
              <p>Disponibilité des fournisseurs de données</p>
            </div>
            <span className="panel-icon">⌕</span>
          </div>

          <SourceRow name="FRED / Federal Reserve" category="Données économiques" />
          <SourceRow name="Bureau of Labor Statistics" category="Inflation & emploi" />
          <SourceRow name="CFTC" category="Positionnement COT" />
          <SourceRow name="World Gold Council" category="Marché de l'or" />
          <SourceRow name="U.S. Treasury" category="Obligations américaines" />

          <button
            className="text-action"
            type="button"
            onClick={() => onNavigate('sources')}
          >
            Voir les sources <span>→</span>
          </button>
        </section>
      </div>

      <section className="section-heading recent-heading">
        <div>
          <h2>Centre d'intelligence</h2>
          <p>Accès rapide aux principaux modules</p>
        </div>
      </section>

      <div className="quick-grid">
        <QuickCard
          icon="▤"
          title="Données économiques"
          description="Inflation, emploi, croissance et activité économique."
          onClick={() => onNavigate('economic')}
        />
        <QuickCard
          icon="▦"
          title="Banques centrales"
          description="Fed, taux directeurs et politique monétaire."
          onClick={() => onNavigate('central-banks')}
        />
        <QuickCard
          icon="＄"
          title="Dollar & Obligations"
          description="DXY, rendements nominaux et taux réels."
          onClick={() => onNavigate('dollar')}
        />
        <QuickCard
          icon="✧"
          title="ARCH AI Assistant"
          description="Interroger les données et comprendre les mécanismes."
          onClick={() => onNavigate('assistant')}
        />
      </div>
    </>
  )
}

function SourceRow({ name, category }) {
  return (
    <div className="source-row">
      <div className="source-indicator" />
      <div className="source-info">
        <strong>{name}</strong>
        <span>{category}</span>
      </div>
      <span className="source-status">EN ATTENTE</span>
    </div>
  )
}

function QuickCard({ icon, title, description, onClick }) {
  return (
    <button className="quick-card" type="button" onClick={onClick}>
      <span className="quick-icon">{icon}</span>
      <strong>{title}</strong>
      <p>{description}</p>
      <span className="quick-arrow">↗</span>
    </button>
  )
}

function AssistantPage() {
  const [question, setQuestion] = useState('')

  return (
    <section className="panel assistant-panel">
      <div className="assistant-intro">
        <div className="assistant-emblem">✧</div>
        <div>
          <span className="eyebrow">ARCH ARTIFICIAL INTELLIGENCE</span>
          <h2>Votre analyste fondamental personnel</h2>
          <p>
            Comprendre les données macroéconomiques, leurs mécanismes et
            leurs implications potentielles sur l'or.
          </p>
        </div>
      </div>

      <div className="assistant-notice">
        <span>ⓘ</span>
        L'assistant IA sera activé après la configuration sécurisée de
        l'API et des sources de données.
      </div>

      <div className="chat-placeholder">
        <span>✧</span>
        <strong>Votre espace d'analyse vous attend.</strong>
        <p>Les réponses futures seront accompagnées de sources vérifiables.</p>
      </div>

      <form
        className="chat-input-area"
        onSubmit={(event) => {
          event.preventDefault()
          setQuestion('')
        }}
      >
        <input
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Posez une question sur l'économie ou le GOLD..."
          disabled
        />
        <button type="submit" disabled>
          Envoyer →
        </button>
      </form>
    </section>
  )
}

function ModulePage({ page }) {
  const modules = {
    economic: {
      label: 'INDICATEURS MACROÉCONOMIQUES',
      description: 'Suivi des publications économiques et de leurs révisions.',
      cards: ['NFP & Emploi', 'CPI & Core CPI', 'PCE & Core PCE', 'PPI & Core PPI', 'PIB américain', 'ISM Manufacturing', 'ISM Services', 'Ventes au détail'],
    },
    'central-banks': {
      label: 'POLITIQUE MONÉTAIRE',
      description: 'Suivi des décisions et communications des banques centrales.',
      cards: ['Federal Reserve (Fed)', 'European Central Bank (ECB)', 'Bank of England (BoE)', 'Bank of Japan (BoJ)', 'People’s Bank of China', 'Swiss National Bank'],
    },
    dollar: {
      label: 'MARCHÉ MONÉTAIRE',
      description: 'Surveillance du dollar, des rendements et des taux réels.',
      cards: ['DXY', 'US 02Y Yield', 'US 10Y Yield', 'US 30Y Yield', 'DFII10 - Taux réel 10Y', 'T10YIE - Inflation anticipée'],
    },
    calendar: {
      label: 'ÉVÉNEMENTS ÉCONOMIQUES',
      description: 'Publications, décisions et événements à surveiller.',
      cards: ['Emploi américain', 'Inflation américaine', 'Décisions de la Fed', 'Croissance économique', 'Discours des banquiers centraux', 'Autres événements mondiaux'],
    },
    gold: {
      label: 'GOLD FUNDAMENTAL INTELLIGENCE',
      description: 'Évaluation du contexte fondamental de XAUUSD.',
      cards: ['Dollar américain', 'Taux réels américains', 'Politique monétaire', 'Inflation', 'Demande institutionnelle', 'Risques géopolitiques'],
    },
    cot: {
      label: 'COMMITMENTS OF TRADERS',
      description: 'Positionnement des différentes catégories d’acteurs.',
      cards: ['Managed Money', 'Producer / Merchant', 'Swap Dealers', 'Other Reportables', 'Open Interest', 'Évolution hebdomadaire'],
    },
    etf: {
      label: 'DEMANDE INSTITUTIONNELLE',
      description: 'Suivi des flux d’investissement et des réserves officielles.',
      cards: ['Flux des Gold ETF', 'Holdings des ETF', 'Achats des banques centrales', 'Réserves officielles', 'Demande mondiale', 'Offre et production'],
    },
    geopolitics: {
      label: 'RISQUES MONDIAUX',
      description: 'Événements susceptibles de modifier le contexte macroéconomique.',
      cards: ['Conflits internationaux', 'Sanctions économiques', 'Commerce mondial', 'Crises financières', 'Risques énergétiques', 'Décisions politiques'],
    },
    history: {
      label: 'DATA HISTORY',
      description: 'Conservation des observations et de leurs évolutions dans le temps.',
      cards: ['Historique économique', 'Historique des rendements', 'Historique COT', 'Historique ETF', 'Révisions des données', 'Archives des analyses IA'],
    },
    sources: {
      label: 'DATA SOURCE MONITOR',
      description: 'Chaque information devra être traçable jusqu’à sa source.',
      cards: ['FRED / ALFRED', 'BLS', 'BEA', 'Federal Reserve', 'U.S. Treasury', 'CFTC', 'World Gold Council', 'Sources géopolitiques'],
    },
  }

  const module = modules[page]

  return (
    <section className="module-content">
      <div className="module-notice">
        <span className="notice-icon">ⓘ</span>
        <div>
          <strong>Module en cours de préparation</strong>
          <p>
            Aucun chiffre n'est affiché tant qu'il n'a pas été collecté,
            contrôlé et associé à une source fiable.
          </p>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>{module.label}</h2>
          <p>{module.description}</p>
        </div>
        <span className="section-tag">STRUCTURE DU MODULE</span>
      </div>

      <div className="module-grid">
        {module.cards.map((card, index) => (
          <article className="module-card" key={card}>
            <div className="module-card-top">
              <span className="module-card-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="module-card-status">NON CONNECTÉ</span>
            </div>
            <strong>{card}</strong>
            <span className="module-card-bottom">
              Données en attente <span>↗</span>
            </span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default App
