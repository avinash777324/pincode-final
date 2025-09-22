# DTDC Pincode Price Calculator

A professional React application for DTDC's shipping price calculation system with comprehensive pincode database integration.

## 🚀 Features

- **DTDC Branded Interface**: Navy blue (#1e3a5f) and red (#dc2626) theme
- **Real-time Price Calculation**: Instant pricing based on weight and destination
- **Comprehensive Database**: Support for 1M+ pincodes across India
- **Dual Service Types**: Normal and Urgent delivery options
- **File Upload System**: CSV/Excel processing with validation
- **Mobile Responsive**: Optimized for all devices
- **Video Integration**: Intro video modal and background marquee effects

## 📋 Pricing Structure

### Normal Service Rates
| Zone | 0-250g | 250-500g | Additional 500g |
|------|--------|----------|-----------------|
| Local (HYD) | ₹80 | ₹110 | ₹60 |
| AP/Telangana | ₹120 | ₹150 | ₹70 |
| Metro Cities | ₹180 | ₹200 | ₹140 |
| Chennai/Bangalore | ₹150 | ₹180 | ₹110 |
| Rest of India | ₹200 | ₹240 | ₹160 |

### Urgent Service Rates
| Service Zone | First 500g | Additional 500g |
|--------------|------------|-----------------|
| City Plus/Hyd | ₹160 | ₹70 |
| Zonal Plus AP & TS | ₹310 | ₹130 |
| Metro Plus | ₹380 | ₹220 |
| National Plus | ₹430 | ₹250 |

## 🛠️ Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Deploy to Vercel**
   ```bash
   vercel --prod
   ```

## 📁 Project Structure

```
dtdc-pincode-calculator/
├── public/
│   ├── index.html
│   ├── manifest.json
│   ├── 4_16_2025-2_34_43-PM.jpg (DTDC Logo)
│   └── audoi.mp4 (Intro Video)
├── src/
│   ├── components/
│   │   ├── Header.js & Header.css
│   │   ├── FileUpload.js & FileUpload.css
│   │   ├── PriceCalculator.js & PriceCalculator.css
│   │   └── VideoBackground.js & VideoBackground.css
│   ├── App.js & App.css
│   ├── index.js & index.css
├── package.json
├── vercel.json
└── README.md
```

## 📊 Data Format

Expected CSV format for pincode data:
```csv
pincode,region,region_name,pickUpStatus,deliveryStatus
110001,DELHI,DELHI,Normal Pick Up Service Available,All Goods
400001,MAHARASHTRA,MUMBAI,Normal Pick Up Service Available,All Goods
500001,TELANGANA,HYDERABAD,Normal Pick Up Service Available,All Goods
```

## 🎨 DTDC Branding

- **Primary Color**: Navy Blue (#1e3a5f)
- **Accent Color**: DTDC Red (#dc2626)  
- **Typography**: Arial Black for branding
- **Logo Elements**: DTDC with HF912 and HF1596 codes

## 🔧 Technical Stack

- React 18 with Hooks
- Papa Parse (CSV processing)
- React Fast Marquee (animations)
- Lucide React (icons)
- CSS Custom Properties (theming)

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers

## 🔐 Security

- Client-side validation
- XSS protection
- Secure file handling
- Input sanitization

## 📞 DTDC Support

Franchise Codes: HF912, HF1596
Website: dtdc.in

© 2025 DTDC. All rights reserved.