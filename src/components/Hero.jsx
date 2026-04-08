import './Hero.css';

export default function Hero({ onScrollToAnalyser }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="section-tag fade-in-up">✦ AI Resume Analyser</div>
        <h1 className="hero-title fade-in-up" style={{ animationDelay: '0.1s' }}>
          Get Your Resume<br />
          <span className="gradient-text">ATS-Ready in Seconds</span>
        </h1>
        <p className="hero-subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
          Upload your resume and instantly receive a detailed score, keyword gap analysis,
          power language check, and actionable feedback to land more interviews.
        </p>
        <div className="hero-actions fade-in-up" style={{ animationDelay: '0.3s' }}>
          <button className="btn btn-primary hero-cta" onClick={onScrollToAnalyser}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
            </svg>
            Analyse My Resume
          </button>
          <button className="btn btn-ghost" onClick={onScrollToAnalyser}>See How It Works</button>
        </div>
        <div className="hero-stats fade-in-up" style={{ animationDelay: '0.4s' }}>
          {[
            { val: '10+', label: 'Metrics Checked' },
            { val: '100+', label: 'Keywords Tracked' },
            { val: 'Free', label: 'No Sign-up' },
          ].map(s => (
            <div className="stat-item" key={s.val}>
              <span className="stat-value">{s.val}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating cards */}
      <div className="hero-visual">
        <div className="floating-card card-1 glass-card">
          <div className="fc-icon green">✓</div>
          <div>
            <div className="fc-title">ATS Score</div>
            <div className="fc-val">82 / 100</div>
          </div>
        </div>
        <div className="floating-card card-2 glass-card">
          <div className="fc-icon purple">⚡</div>
          <div>
            <div className="fc-title">Keywords Found</div>
            <div className="fc-val">14 matched</div>
          </div>
        </div>
        <div className="floating-card card-3 glass-card">
          <div className="fc-icon cyan">↑</div>
          <div>
            <div className="fc-title">Action Verbs</div>
            <div className="fc-val">7 detected</div>
          </div>
        </div>
      </div>

      {/* Features strip */}
      <div className="features-strip" id="features">
        {[
          { icon: '📊', title: 'ATS Scoring',       desc: 'Instant 0–100 score simulating real ATS systems' },
          { icon: '🔍', title: 'Keyword Analysis',   desc: 'Match your resume to any job description' },
          { icon: '⚡', title: 'Power Language',     desc: 'Check for strong action verbs and weak phrases' },
          { icon: '📈', title: 'Impact Metrics',     desc: 'Detect quantifiable achievements in your resume' },
          { icon: '✅', title: 'Contact Checker',    desc: 'Ensure all key contact details are present' },
          { icon: '📋', title: 'Section Detector',   desc: 'Verify all important resume sections exist' },
        ].map(f => (
          <div className="feature-card glass-card" key={f.title}>
            <div className="feature-icon">{f.icon}</div>
            <h3 className="feature-title">{f.title}</h3>
            <p className="feature-desc">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
