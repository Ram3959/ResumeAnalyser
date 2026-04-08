import './BreakdownBar.css';

export default function BreakdownBar({ breakdown }) {
  return (
    <div className="breakdown-section">
      <div className="section-tag">📊 Score Breakdown</div>
      <div className="breakdown-list">
        {Object.entries(breakdown).map(([key, item], i) => {
          const pct = Math.round((item.score / item.max) * 100);
          const barColor = pct >= 75 ? '#10b981' : pct >= 50 ? '#6366f1' : pct >= 25 ? '#f59e0b' : '#f43f5e';
          const extra = item.wordCount ? ` (${item.wordCount} words)` : '';

          return (
            <div
              className="breakdown-item fade-in-up"
              key={key}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className="breakdown-header">
                <span className="breakdown-label">{item.label}{extra}</span>
                <span className="breakdown-score" style={{ color: barColor }}>
                  {item.score}/{item.max}
                </span>
              </div>
              <div className="breakdown-track">
                <div
                  className="breakdown-fill"
                  style={{ width: '0%', backgroundColor: barColor, '--target': `${pct}%` }}
                  ref={el => {
                    if (el) setTimeout(() => { el.style.width = `${pct}%`; }, i * 70 + 100);
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
