import './FeedbackPanel.css';

function FeedbackItem({ icon, type, title, detail }) {
  return (
    <div className={`feedback-item feedback-${type} fade-in-up`}>
      <div className={`feedback-icon-wrap feedback-icon-${type}`}>{icon}</div>
      <div className="feedback-content">
        <div className="feedback-title">{title}</div>
        <div className="feedback-detail">{detail}</div>
      </div>
    </div>
  );
}

export default function FeedbackPanel({ result }) {
  const { keywords, verbs, metrics, contact, sections, wordCount, total } = result;

  const good = [];
  const improve = [];

  // ── Keyword feedback
  if (keywords.matched.length >= 10)
    good.push({ icon: '🔑', title: 'Strong keyword presence', detail: `${keywords.matched.length} relevant keywords found in your resume.` });
  else
    improve.push({ icon: '🔍', title: 'Add more industry keywords', detail: `Only ${keywords.matched.length} keywords detected. Consider adding more relevant tech/skills.` });

  // ── Action verbs
  if (verbs.found.length >= 6)
    good.push({ icon: '⚡', title: 'Great use of action verbs', detail: `Power verbs like "${verbs.found.slice(0,3).join('", "')}" detected—great!` });
  else
    improve.push({ icon: '✍️', title: 'Strengthen your language', detail: `Only ${verbs.found.length} action verbs found. Use words like "Developed", "Led", "Optimized".` });

  // ── Weak verbs warning
  if (verbs.weak.length > 0)
    improve.push({ icon: '⚠️', title: 'Avoid passive phrasing', detail: `Detected: "${verbs.weak.slice(0,2).join('", "')}". Replace with stronger action verbs.` });

  // ── Metrics
  if (metrics >= 3)
    good.push({ icon: '📈', title: 'Excellent use of metrics', detail: `${metrics} measurable achievements detected. Recruiters love numbers!` });
  else
    improve.push({ icon: '📊', title: 'Add quantifiable impact', detail: 'Include numbers like "Increased sales by 30%" or "Managed a team of 5".', });

  // ── Contact info
  const missingContact = [];
  if (!contact.hasEmail)    missingContact.push('Email');
  if (!contact.hasPhone)    missingContact.push('Phone');
  if (!contact.hasLinkedIn) missingContact.push('LinkedIn');
  if (!contact.hasGitHub)   missingContact.push('GitHub');

  if (missingContact.length === 0)
    good.push({ icon: '📞', title: 'Complete contact information', detail: 'Email, phone, LinkedIn, and GitHub all detected.' });
  else
    improve.push({ icon: '📞', title: 'Missing contact details', detail: `Add: ${missingContact.join(', ')} to your resume.` });

  // ── Sections
  const missingSections = [];
  if (!sections.hasObjective)  missingSections.push('Summary/Objective');
  if (!sections.hasExperience) missingSections.push('Experience');
  if (!sections.hasEducation)  missingSections.push('Education');
  if (!sections.hasSkills)     missingSections.push('Skills');
  if (!sections.hasProjects)   missingSections.push('Projects');

  if (missingSections.length === 0)
    good.push({ icon: '📋', title: 'Well-structured resume', detail: 'All key sections (Experience, Education, Skills, Projects) are present.' });
  else
    improve.push({ icon: '📋', title: 'Add missing sections', detail: `Consider adding: ${missingSections.join(', ')}.` });

  // ── Word count
  if (wordCount >= 300 && wordCount <= 700)
    good.push({ icon: '📝', title: 'Ideal resume length', detail: `${wordCount} words — within the recommended 300-700 word range.` });
  else if (wordCount < 300)
    improve.push({ icon: '📝', title: 'Resume too short', detail: `Only ${wordCount} words. Aim for 300-700 to fully showcase your experience.` });
  else
    improve.push({ icon: '📝', title: 'Resume may be too long', detail: `${wordCount} words detected. Consider trimming to 300-700 for better ATS results.` });

  return (
    <div className="feedback-panel">
      {good.length > 0 && (
        <div className="feedback-group">
          <div className="section-tag" style={{ background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.3)', color: 'var(--accent-green)' }}>
            ✓ What You Did Well ({good.length})
          </div>
          <div className="feedback-list">
            {good.map((item, i) => <FeedbackItem key={i} type="good" {...item} />)}
          </div>
        </div>
      )}

      {improve.length > 0 && (
        <div className="feedback-group">
          <div className="section-tag" style={{ background: 'rgba(245,158,11,0.1)', borderColor: 'rgba(245,158,11,0.3)', color: 'var(--accent-amber)' }}>
            ↑ Areas to Improve ({improve.length})
          </div>
          <div className="feedback-list">
            {improve.map((item, i) => <FeedbackItem key={i} type="warn" {...item} />)}
          </div>
        </div>
      )}
    </div>
  );
}
