import React, { useState, useRef, useCallback } from 'react';

const GlassUploader = ({ className = '' }) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadDone, setUploadDone] = useState(false);
  const fileInputRef = useRef(null);
  const intervalRef = useRef(null);

  const formatFileSize = (bytes) => {
    const kb = (bytes / 1024).toFixed(1);
    return kb > 1024 ? (kb / 1024).toFixed(1) + ' MB' : kb + ' KB';
  };

  const simulateUpload = useCallback(() => {
    setUploadProgress(0);
    setUploadDone(false);

    if (intervalRef.current) clearInterval(intervalRef.current);

    let pct = 0;
    intervalRef.current = setInterval(() => {
      pct += Math.floor(Math.random() * 12) + 5;
      if (pct >= 100) {
        pct = 100;
        clearInterval(intervalRef.current);
        setUploadDone(true);
      }
      setUploadProgress(pct);
    }, 350);
  }, []);

  const handleFile = useCallback((f) => {
    if (!f) return;
    setFile(f);
    simulateUpload();
  }, [simulateUpload]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = () => setIsDragActive(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragActive(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleBrowse = () => fileInputRef.current?.click();

  const handleChange = (e) => handleFile(e.target.files[0]);

  const progressGradient = uploadDone
    ? '#10b981'
    : 'linear-gradient(90deg, #3b82f6, #8b5cf6)';

  return (
    <div className={`glass-uploader-wrapper ${className}`}>
      <header className="glass-uploader-header">
        <h1 className="glass-uploader-title">Glassy Uploader</h1>
        <div className="glass-uploader-subtitle">Secure. Fast. Minimal.</div>
      </header>

      <div className="glass-uploader-card">
        <h3 className="glass-uploader-card-title">Upload Documents</h3>

        <div
          className={`glass-uploader-dropzone${isDragActive ? ' active' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <svg className="glass-uploader-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
            <path d="M12 12v9" />
            <path d="m16 16-4-4-4 4" />
          </svg>
          <p>Drag & Drop your files here</p>
          <span className="glass-uploader-or">OR</span>
          <button className="glass-uploader-browse" onClick={handleBrowse}>
            Browse Files
          </button>
          <input
            type="file"
            ref={fileInputRef}
            hidden
            multiple
            onChange={handleChange}
          />
        </div>

        {file && (
          <div className="glass-uploader-details">
            <div className="glass-uploader-file-info">
              <svg className="glass-uploader-file-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" x2="8" y1="13" y2="13" />
                <line x1="16" x2="8" y1="17" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              <div className="glass-uploader-file-text">
                <span className="glass-uploader-file-name">{file.name}</span>
                <span className="glass-uploader-file-size">{formatFileSize(file.size)}</span>
              </div>
            </div>

            <div className="glass-uploader-progress-area">
              <div className="glass-uploader-progress-bar">
                <div
                  className="glass-uploader-progress"
                  style={{
                    width: `${uploadProgress}%`,
                    background: progressGradient,
                  }}
                />
              </div>
              <span
                className="glass-uploader-progress-text"
                style={uploadDone ? { color: '#10b981' } : {}}
              >
                {uploadDone ? (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Done
                  </>
                ) : (
                  `${uploadProgress}%`
                )}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GlassUploader;
