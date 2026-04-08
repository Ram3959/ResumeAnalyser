import { useState, useRef } from 'react';
import './UploadZone.css';

export default function UploadZone({ onFileSelected, isLoading }) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState(null);
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const isPdf   = file.type === 'application/pdf' || file.name.endsWith('.pdf');
    const isImage = file.type.startsWith('image/');
    if (!isPdf && !isImage) {
      alert('Please upload a PDF or an image file (PNG, JPG, WEBP).');
      return;
    }
    setFileName(file.name);
    onFileSelected(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div
      className={`upload-zone glass-card ${isDragging ? 'dragging' : ''} ${fileName ? 'has-file' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      onClick={() => !isLoading && inputRef.current.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg,.webp,image/*"
        style={{ display: 'none' }}
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {isLoading ? (
        <div className="upload-loading">
          <div className="scan-container">
            <div className="scan-doc">
              <svg viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="56" height="72" rx="4" fill="rgba(99,102,241,0.1)" stroke="rgba(99,102,241,0.4)" strokeWidth="2"/>
                <rect x="14" y="18" width="36" height="3" rx="2" fill="rgba(99,102,241,0.4)"/>
                <rect x="14" y="28" width="28" height="3" rx="2" fill="rgba(99,102,241,0.3)"/>
                <rect x="14" y="38" width="32" height="3" rx="2" fill="rgba(99,102,241,0.3)"/>
                <rect x="14" y="48" width="20" height="3" rx="2" fill="rgba(99,102,241,0.2)"/>
                <rect x="14" y="58" width="24" height="3" rx="2" fill="rgba(99,102,241,0.2)"/>
              </svg>
              <div className="scan-beam"></div>
            </div>
          </div>
          <p className="loading-text">Processing your file<span className="dots">...</span></p>
          <p className="loading-sub">Running OCR on images — this may take a moment</p>
        </div>
      ) : fileName ? (
        <div className="upload-success">
          <div className="success-icon">✓</div>
          <p className="success-name">{fileName}</p>
          <p className="success-hint">Click to upload a different file</p>
        </div>
      ) : (
        <div className="upload-idle">
          <div className="upload-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="40" height="40">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="upload-title">Drop your resume here</p>
          <p className="upload-sub">or <span className="upload-link">browse files</span></p>
          <p className="upload-hint">PDF, PNG, JPG, WEBP · Max 10MB</p>
        </div>
      )}
    </div>
  );
}
