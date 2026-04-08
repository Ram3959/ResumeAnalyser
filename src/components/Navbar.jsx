import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#" className="navbar-brand">
          <div className="brand-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12h6M9 8h6M9 16h4M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z"/>
            </svg>
          </div>
          <span>Resume<span className="brand-accent">AI</span></span>
        </a>
        <div className="navbar-links">
          <a href="#features">Features</a>
          <a href="#analyser">Analyser</a>
        </div>
        <div className="navbar-badge">
          <span className="dot"></span>
          AI Powered
        </div>
      </div>
    </nav>
  );
}
