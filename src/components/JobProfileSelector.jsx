import { useState } from 'react';
import { JOB_PROFILES } from '../jobProfiles';
import './JobProfileSelector.css';

export default function JobProfileSelector({ selectedProfile, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const profiles = Object.values(JOB_PROFILES);
  const current  = selectedProfile ? JOB_PROFILES[selectedProfile] : null;

  return (
    <div className="jps-wrap glass-card">
      <div className="jps-header">
        <div>
          <div className="section-tag">🎯 Job Profile Match</div>
          <p className="jps-desc">
            Select your target job role to see how well your resume skills match the requirements.
          </p>
        </div>
      </div>

      {/* Selector button */}
      <button
        className={`jps-trigger ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {current ? (
          <span className="jps-selected-label">
            <span className="jps-icon" style={{ background: current.color + '22', color: current.color }}>
              {current.icon}
            </span>
            {current.title}
          </span>
        ) : (
          <span className="jps-placeholder">— Select a job profile —</span>
        )}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          className={`jps-chevron ${isOpen ? 'rotated' : ''}`} width="16" height="16">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Dropdown grid */}
      {isOpen && (
        <div className="jps-dropdown fade-in">
          <div className="jps-grid">
            {profiles.map(p => (
              <button
                key={p.id}
                className={`jps-option ${selectedProfile === p.id ? 'active' : ''}`}
                style={{ '--profile-color': p.color }}
                onClick={() => { onSelect(p.id); setIsOpen(false); }}
              >
                <span className="jps-opt-icon">{p.icon}</span>
                <span className="jps-opt-title">{p.title}</span>
                {selectedProfile === p.id && <span className="jps-check">✓</span>}
              </button>
            ))}
          </div>
          <button className="jps-clear" onClick={() => { onSelect(null); setIsOpen(false); }}>
            Clear Selection
          </button>
        </div>
      )}
    </div>
  );
}
