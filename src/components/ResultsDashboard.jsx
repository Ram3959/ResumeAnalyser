import './ResultsDashboard.css';
import ScoreRing from './ScoreRing';
import BreakdownBar from './BreakdownBar';
import KeywordPanel from './KeywordPanel';
import FeedbackPanel from './FeedbackPanel';
import SkillsMatchPanel from './SkillsMatchPanel';
import JobProfileSelector from './JobProfileSelector';

export default function ResultsDashboard({ result, jobDescription, profileMatch, selectedProfile, onProfileChange, onReset }) {
  const { total, breakdown, keywords, verbs, contact, sections } = result;

  return (
    <div className="results-dashboard fade-in">
      {/* Top header */}
      <div className="results-header">
        <div>
          <div className="section-tag">🎯 Analysis Complete</div>
          <h2 className="results-title">Your Resume Report</h2>
        </div>
        <button className="btn btn-ghost reset-btn" onClick={onReset}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Analyse Another
        </button>
      </div>

      {/* Main grid */}
      <div className="results-grid">

        {/* Left column */}
        <div className="results-left">
          {/* Score + quick stats */}
          <div className="glass-card score-card">
            <ScoreRing score={total} />
            <div className="divider" />
            <div className="quick-stats">
              {[
                { label: 'Action Verbs',    val: verbs.found.length,       color: '#6366f1' },
                { label: 'Weak Phrases',    val: verbs.weak.length,        color: '#f43f5e' },
                { label: 'Contact Fields',  val: Object.values(contact).filter(Boolean).length + '/4', color: '#22d3ee' },
                { label: 'Resume Sections', val: Object.values(sections).filter(Boolean).length + '/6', color: '#10b981' },
              ].map(s => (
                <div className="qs-item" key={s.label}>
                  <div className="qs-val" style={{ color: s.color }}>{s.val}</div>
                  <div className="qs-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Score breakdown bars */}
          <div className="glass-card breakdown-card">
            <BreakdownBar breakdown={breakdown} />
          </div>
        </div>

        {/* Right column */}
        <div className="results-right">

          {/* ── Job Profile Selector (live in results) ── */}
          <JobProfileSelector
            selectedProfile={selectedProfile}
            onSelect={onProfileChange}
          />

          {/* ── Skills Match Panel (shown when profile selected) ── */}
          {profileMatch && (
            <div className="glass-card smp-card">
              <SkillsMatchPanel profileMatch={profileMatch} />
            </div>
          )}

          {/* Keyword panel */}
          <div className="glass-card kw-card">
            <KeywordPanel keywords={keywords} jobDescription={jobDescription} />
          </div>

          {/* Feedback */}
          <div className="glass-card fb-card">
            <FeedbackPanel result={result} />
          </div>
        </div>
      </div>
    </div>
  );
}
