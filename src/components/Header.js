import React, { useState } from 'react';
import { Upload, Video, Image, Play } from 'lucide-react';
import './Header.css';

const Header = ({ onLogoUpload, onVideoUpload, logoColors, logoFile }) => {
  const [dragActive, setDragActive] = useState(false);
  const [showIntroVideo, setShowIntroVideo] = useState(false);

  const extractColorsFromImage = (file) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({
          primary: '#1e3a5f',
          secondary: '#ffffff', 
          accent: '#dc2626'
        });
      };
      img.src = URL.createObjectURL(file);
    });
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const colors = await extractColorsFromImage(file);
      onLogoUpload(colors, file);
    }
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('video/')) {
      onVideoUpload(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        handleLogoUpload({ target: { files: [file] } });
      } else if (file.type.startsWith('video/')) {
        onVideoUpload(file);
      }
    }
  };

  return (
    <header 
      className={`header dtdc-header ${dragActive ? 'drag-active' : ''}`}
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={(e) => { e.preventDefault(); setDragActive(false); }}
    >
      <div className="header-content">
        <div className="logo-section">
          <div className="brand-logo">
            {logoFile ? (
              <img 
                src={URL.createObjectURL(logoFile)} 
                alt="DTDC Logo" 
                className="uploaded-logo"
              />
            ) : (
              <div className="default-dtdc-logo">
                <span className="dtdc-brand">DTDC</span>
                <div className="brand-codes">
                  <span className="code">HF912</span>
                  <span className="code">HF1596</span>
                </div>
              </div>
            )}
          </div>
          <div className="brand-info">
            <h1>Express Pincode Calculator</h1>
            <p>Fast, reliable shipping solutions across India</p>
          </div>
        </div>

        <div className="header-actions">
          <div className="upload-controls">
            <div className="upload-group">
              <label htmlFor="logo-upload" className="upload-btn primary">
                <Image size={16} />
                Update Logo
              </label>
              <input
                id="logo-upload"
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                style={{ display: 'none' }}
              />
            </div>

            <div className="upload-group">
              <label htmlFor="video-upload" className="upload-btn secondary">
                <Video size={16} />
                Add Video
              </label>
              <input
                id="video-upload"
                type="file"
                accept="video/*"
                onChange={handleVideoUpload}
                style={{ display: 'none' }}
              />
            </div>

            <button 
              className="intro-btn"
              onClick={() => setShowIntroVideo(true)}
            >
              <Play size={16} />
              Intro
            </button>
          </div>
        </div>
      </div>

      {dragActive && (
        <div className="drag-overlay">
          <div className="drag-content">
            <Upload size={48} />
            <p>Drop your logo or video here</p>
          </div>
        </div>
      )}

      {showIntroVideo && (
        <div className="intro-modal" onClick={() => setShowIntroVideo(false)}>
          <div className="intro-content" onClick={e => e.stopPropagation()}>
            <button 
              className="close-intro"
              onClick={() => setShowIntroVideo(false)}
            >
              ×
            </button>
            <video 
              autoPlay 
              controls 
              className="intro-video"
              src="/audoi.mp4"
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;