import './SkillsMatchPanel.css';

function SkillTag({ skill, matched }) {
  return (
    <span className={`skill-tag ${matched ? 'skill-matched' : 'skill-missing'}`}>
      <span className="skill-dot">{matched ? '✓' : '✗'}</span>
      {skill}
    </span>
  );
}

function SkillGroup({ title, color, matched, missing, icon }) {
  return (
    <div className="skill-group">
      <div className="skill-group-header">
        <span className="skill-group-icon">{icon}</span>
        <span className="skill-group-title">{title}</span>
        <span className="skill-group-stats">
          <span style={{ color: 'var(--accent-green)' }}>{matched.length} ✓</span>
          {' / '}
          <span style={{ color: 'var(--accent-red)' }}>{missing.length} ✗</span>
        </span>
      </div>
      <div className="skill-tags-wrap">
        {matched.map(s => <SkillTag key={s} skill={s} matched={true} />)}
        {missing.map(s => <SkillTag key={s} skill={s} matched={false} />)}
      </div>
    </div>
  );
}

export default function SkillsMatchPanel({ profileMatch }) {
  if (!profileMatch) return null;

  const { profile, matchScore, required, preferred, soft } = profileMatch;

  const getLevel = (score) => {
    if (score >= 80) return { label: 'Excellent Fit', color: '#10b981' };
    if (score >= 60) return { label: 'Good Fit',      color: '#22d3ee' };
    if (score >= 40) return { label: 'Partial Fit',   color: '#f59e0b' };
    return               { label: 'Needs Work',       color: '#f43f5e' };
  };

  const { label, color } = getLevel(matchScore);
  const circumference = 2 * Math.PI * 40;
  const dash = (matchScore / 100) * circumference;

  return (
    <div className="skills-match-panel fade-in">
      <div className="smp-header">
        <div className="section-tag" style={{
          background: profile.color + '18',
          borderColor: profile.color + '40',
          color: profile.color,
        }}>
          {profile.icon} {profile.title} — Skill Match
        </div>
      </div>

      {/* Score ring + summary */}
      <div className="smp-score-row">
        <div className="smp-ring-wrap">
          <svg viewBox="0 0 100 100" className="smp-ring-svg">
            <circle cx="50" cy="50" r="40" className="smp-ring-track" />
            <circle
              cx="50" cy="50" r="40"
              className="smp-ring-fill"
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: circumference - dash,
                stroke: color,
              }}
            />
          </svg>
          <div className="smp-ring-center">
            <div className="smp-ring-score" style={{ color }}>{matchScore}%</div>
            <div className="smp-ring-label">{label}</div>
          </div>
        </div>

        <div className="smp-summary">
          <div className="smp-summary-title" style={{ color: profile.color }}>
            {profile.icon} {profile.title}
          </div>
          <p className="smp-summary-desc">
            Your resume fulfills <strong style={{ color }}>{matchScore}%</strong> of the skill requirements
            for this role. Here's a detailed breakdown by category:
          </p>
          <div className="smp-quick-stats">
            {[
              { label: 'Core Skills',    val: `${required.matched.length}/${required.matched.length + required.missing.length}`,  color: '#f43f5e' },
              { label: 'Preferred',      val: `${preferred.matched.length}/${preferred.matched.length + preferred.missing.length}`, color: '#6366f1' },
              { label: 'Soft Skills',    val: `${soft.matched.length}/${soft.matched.length + soft.missing.length}`,              color: '#10b981' },
            ].map(s => (
              <div className="smp-stat" key={s.label}>
                <div className="smp-stat-val" style={{ color: s.color }}>{s.val}</div>
                <div className="smp-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider" />

      {/* Skill Groups */}
      <div className="skill-groups">
        <SkillGroup
          title="Required Skills (Core)"
          icon="⚡"
          color="#f43f5e"
          matched={required.matched}
          missing={required.missing}
        />
        <SkillGroup
          title="Preferred Skills"
          icon="⭐"
          color="#6366f1"
          matched={preferred.matched}
          missing={preferred.missing}
        />
        <SkillGroup
          title="Soft Skills"
          icon="🤝"
          color="#10b981"
          matched={soft.matched}
          missing={soft.missing}
        />
      </div>

      {/* Missing required warning */}
      {required.missing.length > 0 && (
        <div className="smp-warning">
          <span>⚠</span>
          <div>
            <strong>Missing core skills:</strong> {required.missing.join(', ')}.
            {' '}These are must-have for a {profile.title} role. Add them to your resume or skill list.
          </div>
        </div>
      )}
    </div>
  );
}
