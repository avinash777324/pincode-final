# DTDC Pincode Calculator - Deployment Guide

## 🚀 Quick Setup Steps

### 1. Create Project Structure
```bash
mkdir dtdc-pincode-calculator
cd dtdc-pincode-calculator
mkdir src src/components public
```

### 2. Copy Files
Copy all .txt file contents to their respective locations:

**Root Files:**
- package.json.txt → package.json
- vercel.json.txt → vercel.json
- README.txt → README.md

**Public Files:**
- public_index.html.txt → public/index.html
- public_manifest.json.txt → public/manifest.json

**Source Files:**
- src_index.js.txt → src/index.js
- src_index.css.txt → src/index.css
- src_App.js.txt → src/App.js
- src_App.css.txt → src/App.css

**Component Files:**
- components_Header.js.txt → src/components/Header.js
- components_Header.css.txt → src/components/Header.css
- components_FileUpload.js.txt → src/components/FileUpload.js
- components_FileUpload.css.txt → src/components/FileUpload.css
- components_PriceCalculator.js.txt → src/components/PriceCalculator.js
- components_PriceCalculator.css.txt → src/components/PriceCalculator.css
- components_VideoBackground.js.txt → src/components/VideoBackground.js
- components_VideoBackground.css.txt → src/components/VideoBackground.css

### 3. Add Your Assets
Copy your uploaded files to public/:
- 4_16_2025-2_34_43-PM.jpg (DTDC Logo)
- audoi.mp4 (Intro Video)

### 4. Install & Run
```bash
npm install
npm start
```

### 5. Deploy
```bash
vercel --prod
```

## 📊 Data Upload
Use the application interface to upload:
- Pincode_TAT_Details_15-7-2025-11-55-04.xlsx
- domestic_services_rates.xlsx  
- urgent.xlsx

## ✅ Verification Checklist
- [ ] All files copied correctly
- [ ] Dependencies installed
- [ ] Logo and video in public/
- [ ] Application starts without errors
- [ ] File upload works
- [ ] Price calculation functions
- [ ] Mobile responsive
- [ ] DTDC branding displays correctly

## 🎯 Key Features Working
- [ ] Pincode lookup and zone detection
- [ ] Weight-based price calculation
- [ ] Normal/Urgent service selection
- [ ] File upload with validation
- [ ] Logo color extraction
- [ ] Video background effects
- [ ] Mobile optimization

Your DTDC Pincode Calculator is ready! 🚀