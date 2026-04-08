import './KeywordPanel.css';

export default function KeywordPanel({ keywords, jobDescription }) {
  const { matched, missing, jobMatched, jobMissing } = keywords;

  return (
    <div className="keyword-panel">
      <div className="section-tag">🔍 Keyword Analysis</div>

      <div className="kw-stats">
        <div className="kw-stat-item">
          <div className="kw-stat-num green">{matched.length}</div>
          <div className="kw-stat-label">Keywords Found</div>
        </div>
        <div className="kw-stat-divider"/>
        <div className="kw-stat-item">
          <div className="kw-stat-num red">{missing.length}</div>
          <div className="kw-stat-label">Important Missing</div>
        </div>
        {jobDescription && (
          <>
            <div className="kw-stat-divider"/>
            <div className="kw-stat-item">
              <div className="kw-stat-num cyan">{jobMatched.length}</div>
              <div className="kw-stat-label">Job-Specific Matched</div>
            </div>
          </>
        )}
      </div>

      <div className="kw-match-bar-wrap">
        <div className="kw-match-label">
          <span>Match Rate</span>
          <span style={{ color: 'var(--accent-primary)' }}>
            {Math.round((matched.length / (matched.length + missing.length || 1)) * 100)}%
          </span>
        </div>
        <div className="kw-match-track">
          <div
            className="kw-match-fill"
            ref={el => {
              if (el) setTimeout(() => {
                el.style.width = `${Math.round((matched.length / (matched.length + missing.length || 1)) * 100)}%`;
              }, 300);
            }}
          />
        </div>
      </div>

      {missing.length > 0 && (
        <div className="kw-group">
          <div className="kw-group-label red">⚠ Missing Keywords (Consider Adding)</div>
          <div className="kw-tags">
            {missing.map(kw => (
              <span key={kw} className="kw-tag kw-tag-missing">{kw}</span>
            ))}
          </div>
        </div>
      )}

      {matched.length > 0 && (
        <div className="kw-group">
          <div className="kw-group-label green">✓ Keywords Present</div>
          <div className="kw-tags">
            {matched.slice(0, 20).map(kw => (
              <span key={kw} className="kw-tag kw-tag-found">{kw}</span>
            ))}
          </div>
        </div>
      )}

      {jobDescription && jobMissing.length > 0 && (
        <div className="kw-group">
          <div className="kw-group-label amber">📋 Job Description Keywords Missing</div>
          <div className="kw-tags">
            {jobMissing.map(kw => (
              <span key={kw} className="kw-tag kw-tag-job">{kw}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
