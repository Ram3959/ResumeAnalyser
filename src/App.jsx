import { useState, useRef } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UploadZone from './components/UploadZone';
import ResultsDashboard from './components/ResultsDashboard';
import JobProfileSelector from './components/JobProfileSelector';
import { extractTextFromFile, calculateScore } from './analyser';
import { analyseProfileSkills } from './jobProfiles';

export default function App() {
  const [isLoading, setIsLoading]           = useState(false);
  const [result, setResult]                 = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [profileMatch, setProfileMatch]     = useState(null);
  const [resumeText, setResumeText]         = useState('');
  const [error, setError]                   = useState(null);
  const analyserRef = useRef(null);

  const scrollToAnalyser = () => {
    analyserRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFileSelected = async (file) => {
    setError(null);
    setResult(null);
    setProfileMatch(null);
    setIsLoading(true);
    try {
      const text = await extractTextFromFile(file);
      if (!text || text.trim().length < 30) {
        throw new Error('Could not read any text from this file. Please try a clearer image or a different PDF.');
      }
      setResumeText(text);
      const analysisResult = calculateScore(text, jobDescription);
      setResult(analysisResult);

      // Run profile match if one is selected
      if (selectedProfile) {
        setProfileMatch(analyseProfileSkills(text, selectedProfile));
      }

      setTimeout(() => {
        analyserRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Re-run profile match when profile changes after results are shown
  const handleProfileChange = (profileId) => {
    setSelectedProfile(profileId);
    if (resumeText && profileId) {
      setProfileMatch(analyseProfileSkills(resumeText, profileId));
    } else {
      setProfileMatch(null);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setProfileMatch(null);
    setResumeText('');
    scrollToAnalyser();
  };

  return (
    <div className="app">
      <Navbar />
      <Hero onScrollToAnalyser={scrollToAnalyser} />

      {/* ─── Analyser Section ─────────────────────── */}
      <section className="analyser-section" id="analyser" ref={analyserRef}>
        <div className="analyser-inner">

          {!result ? (
            <div className="analyser-upload-view fade-in-up">
              <div className="analyser-header">
                <div className="section-tag">📄 Upload Resume</div>
                <h2 className="analyser-title">
                  Let's Analyse Your<br />
                  <span className="gradient-text">Resume Right Now</span>
                </h2>
                <p className="analyser-subtitle">
                  Upload your resume, select a target job profile, and get instant ATS scoring with skill gap analysis.
                </p>
              </div>

              {/* ── Job Profile Selector ── */}
              <JobProfileSelector
                selectedProfile={selectedProfile}
                onSelect={setSelectedProfile}
              />

              {/* ── Job description ── */}
              <div className="jd-input-wrap glass-card">
                <label className="jd-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>
                  </svg>
                  Job Description <span className="jd-optional">(optional — for deeper keyword matching)</span>
                </label>
                <textarea
                  className="jd-textarea"
                  placeholder="Paste the job description here for targeted keyword gap analysis..."
                  value={jobDescription}
                  onChange={e => setJobDescription(e.target.value)}
                  rows={4}
                />
              </div>

              <UploadZone onFileSelected={handleFileSelected} isLoading={isLoading} />

              {error && (
                <div className="error-banner fade-in">
                  <span>⚠</span> {error}
                </div>
              )}

              <div className="analyser-tips">
                {[
                  '📄 Supports PDF, PNG, JPG & WEBP',
                  '🔍 OCR reads image & scanned files',
                  '🎯 12 job profiles for skill matching',
                  '🔒 Files never leave your browser',
                ].map(tip => (
                  <div className="tip-chip" key={tip}>{tip}</div>
                ))}
              </div>
            </div>
          ) : (
            <ResultsDashboard
              result={result}
              jobDescription={jobDescription}
              profileMatch={profileMatch}
              selectedProfile={selectedProfile}
              onProfileChange={handleProfileChange}
              onReset={handleReset}
            />
          )}
        </div>
      </section>

      {/* ─── Footer ─────────────────────────────────── */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            Resume<span style={{ color: 'var(--accent-cyan)' }}>AI</span>
          </div>
          <p className="footer-text">
            Built with ❤️ for college project · Analyses happen entirely in your browser · No data is stored
          </p>
        </div>
      </footer>
    </div>
  );
}
