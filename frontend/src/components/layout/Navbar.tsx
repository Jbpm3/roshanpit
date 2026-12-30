import type { AppTab } from '../../types/player'

type NavbarProps = {
  activeTab: AppTab
  onTabChange: (tab: AppTab) => void
  onGoHome: () => void
}

function Navbar({ activeTab, onTabChange, onGoHome }: NavbarProps) {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <button
        type="button"
        className="navbar-link navbar-brand"
        aria-label="Roshan Pit home"
        onClick={onGoHome}
      >
        <img
          className="navbar-brand-logo"
          src="/roshan-logo.png"
          alt=""
          width={22}
          height={22}
          decoding="async"
        />
        <span>
          Roshan <span className="navbar-brand-accent">Pit</span>
        </span>
      </button>
      <button
        type="button"
        className={`navbar-link${activeTab === 'overview' ? ' active' : ''}`}
        aria-current={activeTab === 'overview' ? 'page' : undefined}
        onClick={() => onTabChange('overview')}
      >
        Overview
      </button>
      <button
        type="button"
        className={`navbar-link${activeTab === 'heroes' ? ' active' : ''}`}
        aria-current={activeTab === 'heroes' ? 'page' : undefined}
        onClick={() => onTabChange('heroes')}
      >
        Heroes
      </button>
      <button
        type="button"
        className={`navbar-link${activeTab === 'matches' ? ' active' : ''}`}
        aria-current={activeTab === 'matches' ? 'page' : undefined}
        onClick={() => onTabChange('matches')}
      >
        Matches
      </button>
      <button
        type="button"
        className={`navbar-link${activeTab === 'insights' ? ' active' : ''}`}
        aria-current={activeTab === 'insights' ? 'page' : undefined}
        onClick={() => onTabChange('insights')}
      >
        Insights
      </button>
    </nav>
  )
}

export default Navbar
