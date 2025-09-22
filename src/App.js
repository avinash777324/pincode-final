import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import PriceCalculator from './components/PriceCalculator';
import VideoBackground from './components/VideoBackground';
import './App.css';

function App() {
  const [pincodeData, setPincodeData] = useState([]);
  const [logoColors, setLogoColors] = useState({ 
    primary: '#1e3a5f', // DTDC Navy Blue
    secondary: '#ffffff', // White
    accent: '#dc2626' // DTDC Red
  });
  const [videoFile, setVideoFile] = useState(null);
  const [logoFile, setLogoFile] = useState(null);

  const handleFileUpload = (data) => {
    setPincodeData(data);
  };

  const handleLogoUpload = (colors, file) => {
    setLogoColors(colors);
    setLogoFile(file);
    document.documentElement.style.setProperty('--primary-color', colors.primary);
    document.documentElement.style.setProperty('--secondary-color', colors.secondary);
    document.documentElement.style.setProperty('--accent-color', colors.accent || colors.primary);
  };

  const handleVideoUpload = (file) => {
    setVideoFile(file);
  };

  useEffect(() => {
    document.documentElement.style.setProperty('--primary-color', logoColors.primary);
    document.documentElement.style.setProperty('--secondary-color', logoColors.secondary);
    document.documentElement.style.setProperty('--accent-color', logoColors.accent);
  }, [logoColors]);

  return (
    <div className="App dtdc-branded">
      <VideoBackground videoFile={videoFile} />
      <div className="app-content">
        <Header 
          onLogoUpload={handleLogoUpload} 
          onVideoUpload={handleVideoUpload}
          logoColors={logoColors}
          logoFile={logoFile}
        />

        <main className="main-content">
          {pincodeData.length === 0 ? (
            <div className="upload-section">
              <div className="dtdc-branding">
                <div className="logo-placeholder">
                  <div className="dtdc-logo">
                    <span className="dtdc-text">DTDC</span>
                    <div className="dtdc-codes">
                      <div className="code">HF912</div>
                      <div className="code">HF1596</div>
                    </div>
                  </div>
                </div>
              </div>
              <h2>Upload Pincode Data</h2>
              <p className="subtitle">Calculate shipping prices with DTDC's comprehensive delivery network</p>
              <FileUpload onFileUpload={handleFileUpload} />
              <div className="sample-format">
                <h3>Expected Data Format:</h3>
                <code>
                  pincode,region,region_name,pickUpStatus,deliveryStatus<br/>
                  110001,DELHI,DELHI,Normal Pick Up Service Available,All Goods<br/>
                  400001,MAHARASHTRA,MUMBAI,Normal Pick Up Service Available,All Goods<br/>
                  500001,TELANGANA,HYDERABAD,Normal Pick Up Service Available,All Goods
                </code>
              </div>
            </div>
          ) : (
            <PriceCalculator 
              pincodeData={pincodeData} 
              logoColors={logoColors}
              logoFile={logoFile}
            />
          )}
        </main>

        <footer className="app-footer">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="dtdc-text-small">DTDC</span>
              <span className="footer-tagline">Express Delivery Solutions</span>
            </div>
            <div className="footer-codes">
              <span>HF912 • HF1596</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;