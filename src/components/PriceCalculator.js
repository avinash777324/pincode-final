import React, { useState, useEffect } from 'react';
import { Search, Package, MapPin, Calculator, Info, Clock } from 'lucide-react';
import './PriceCalculator.css';

const PriceCalculator = ({ pincodeData, logoColors }) => {
  const [pincode, setPincode] = useState('');
  const [weight, setWeight] = useState('');
  const [serviceType, setServiceType] = useState('normal');
  const [calculatedPrice, setCalculatedPrice] = useState(null);
  const [locationInfo, setLocationInfo] = useState(null);
  const [errors, setErrors] = useState({});

  const priceStructure = {
    normal: {
      domestic: {
        "Local (HYD)": { "0-250": 80, "250-500": 110, "500+": 60 },
        "AP / Telangana": { "0-250": 120, "250-500": 150, "500+": 70 },
        "Metro City Mum, Del, Kol": { "0-250": 180, "250-500": 200, "500+": 140 },
        "Che, Blr": { "0-250": 150, "250-500": 180, "500+": 110 },
        "Rest of India": { "0-250": 200, "250-500": 240, "500+": 160 }
      }
    },
    urgent: {
      "City Plus / Hyd": { "0-500": 160, "500+": 70, "10.1-25": 90, "25.1-50": 80, "50.1-100": 70 },
      "Zonal Plus AP & TS": { "0-500": 310, "500+": 130, "10.1-25": 190, "25.1-50": 110, "50.1-100": 100 },
      "Metro Plus": { "0-500": 380, "500+": 220, "10.1-25": 340, "25.1-50": 280, "50.1-100": 240 },
      "National Plus": { "0-500": 430, "500+": 250, "10.1-25": 390, "25.1-50": 310, "50.1-100": 300 }
    }
  };

  const determineZone = (pincode) => {
    const pincodeNum = parseInt(pincode);

    if (pincodeNum >= 500000 && pincodeNum <= 508999) {
      return "Local (HYD)";
    }

    const apTelanganaRanges = [
      [500000, 509999],
      [515000, 524999],
    ];

    for (const [start, end] of apTelanganaRanges) {
      if (pincodeNum >= start && pincodeNum <= end) {
        return "AP / Telangana";
      }
    }

    const metroRanges = [
      [110000, 110099],
      [400000, 421999],
      [700000, 743999],
    ];

    for (const [start, end] of metroRanges) {
      if (pincodeNum >= start && pincodeNum <= end) {
        return "Metro City Mum, Del, Kol";
      }
    }

    const cheBangaloreRanges = [
      [560000, 562999],
      [600000, 603999],
    ];

    for (const [start, end] of cheBangaloreRanges) {
      if (pincodeNum >= start && pincodeNum <= end) {
        return "Che, Blr";
      }
    }

    return "Rest of India";
  };

  const getUrgentZone = (normalZone) => {
    const zoneMapping = {
      "Local (HYD)": "City Plus / Hyd",
      "AP / Telangana": "Zonal Plus AP & TS",
      "Metro City Mum, Del, Kol": "Metro Plus",
      "Che, Blr": "Metro Plus",
      "Rest of India": "National Plus"
    };
    return zoneMapping[normalZone] || "National Plus";
  };

  const calculatePrice = (weight, zone, serviceType) => {
    const weightNum = parseFloat(weight);

    if (serviceType === 'normal') {
      const zonePricing = priceStructure.normal.domestic[zone];
      if (!zonePricing) return null;

      if (weightNum <= 0.25) {
        return zonePricing["0-250"];
      } else if (weightNum <= 0.5) {
        return zonePricing["250-500"];
      } else {
        const basePrice = zonePricing["250-500"];
        const additionalWeight = Math.ceil((weightNum - 0.5) / 0.5);
        return basePrice + (additionalWeight * zonePricing["500+"]);
      }
    } else {
      const urgentZone = getUrgentZone(zone);
      const zonePricing = priceStructure.urgent[urgentZone];
      if (!zonePricing) return null;

      if (weightNum <= 0.5) {
        return zonePricing["0-500"];
      } else if (weightNum <= 10) {
        const basePrice = zonePricing["0-500"];
        const additionalWeight = Math.ceil((weightNum - 0.5) / 0.5);
        return basePrice + (additionalWeight * zonePricing["500+"]);
      } else if (weightNum <= 25) {
        return Math.ceil(weightNum) * zonePricing["10.1-25"];
      } else if (weightNum <= 50) {
        return Math.ceil(weightNum) * zonePricing["25.1-50"];
      } else {
        return Math.ceil(weightNum) * zonePricing["50.1-100"];
      }
    }
  };

  const handleCalculate = () => {
    const newErrors = {};

    if (!pincode || pincode.length !== 6 || isNaN(pincode)) {
      newErrors.pincode = 'Please enter a valid 6-digit pincode';
    }

    if (!weight || isNaN(weight) || parseFloat(weight) <= 0) {
      newErrors.weight = 'Please enter a valid weight in kg';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const pincodeRecord = pincodeData.find(record => 
      record.pincode === parseInt(pincode)
    );

    if (pincodeRecord) {
      setLocationInfo({
        region: pincodeRecord.region,
        regionName: pincodeRecord.region_name || pincodeRecord['region name'] || pincodeRecord['region_name'],
        pickupStatus: pincodeRecord.pickupstatus || pincodeRecord['pickUpStatus'] || pincodeRecord['pickup_status'],
        deliveryStatus: pincodeRecord.deliverystatus || pincodeRecord['deliveryStatus'] || pincodeRecord['delivery_status']
      });
    } else {
      setLocationInfo({
        region: 'Unknown',
        regionName: 'Location not found in database',
        pickupStatus: 'Service availability unknown',
        deliveryStatus: 'Service availability unknown'
      });
    }

    const zone = determineZone(pincode);
    const price = calculatePrice(weight, zone, serviceType);

    setCalculatedPrice({
      zone: zone,
      urgentZone: serviceType === 'urgent' ? getUrgentZone(zone) : null,
      price: price,
      weight: parseFloat(weight),
      serviceType: serviceType
    });
  };

  const handleReset = () => {
    setPincode('');
    setWeight('');
    setCalculatedPrice(null);
    setLocationInfo(null);
    setErrors({});
  };

  return (
    <div className="price-calculator">
      <div className="calculator-header">
        <Calculator className="header-icon" />
        <h2>Calculate Shipping Price</h2>
        <p>Enter pincode and weight to get instant DTDC pricing</p>
      </div>

      <div className="calculator-grid">
        <div className="input-section">
          <div className="input-group">
            <label htmlFor="pincode">
              <MapPin size={16} />
              Destination Pincode
            </label>
            <input
              id="pincode"
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              placeholder="Enter 6-digit pincode"
              maxLength="6"
              className={errors.pincode ? 'error' : ''}
            />
            {errors.pincode && (
              <span className="error-message">{errors.pincode}</span>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="weight">
              <Package size={16} />
              Package Weight (kg)
            </label>
            <input
              id="weight"
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Enter weight in kg"
              step="0.01"
              min="0.01"
              className={errors.weight ? 'error' : ''}
            />
            {errors.weight && (
              <span className="error-message">{errors.weight}</span>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="service-type">
              <Clock size={16} />
              Service Type
            </label>
            <select
              id="service-type"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="normal">Normal Service</option>
              <option value="urgent">Urgent Service</option>
            </select>
          </div>

          <div className="button-group">
            <button onClick={handleCalculate} className="calculate-btn">
              <Calculator size={16} />
              Calculate Price
            </button>
            <button onClick={handleReset} className="reset-btn">
              Reset
            </button>
          </div>
        </div>

        <div className="results-section">
          {calculatedPrice && (
            <div className="price-result">
              <div className="price-header">
                <h3>DTDC Shipping Cost</h3>
                <div className="price-amount">
                  ₹{calculatedPrice.price}
                </div>
              </div>

              <div className="price-details">
                <div className="detail-row">
                  <span>Zone:</span>
                  <span>{calculatedPrice.zone}</span>
                </div>
                {calculatedPrice.urgentZone && (
                  <div className="detail-row">
                    <span>Service Zone:</span>
                    <span>{calculatedPrice.urgentZone}</span>
                  </div>
                )}
                <div className="detail-row">
                  <span>Weight:</span>
                  <span>{calculatedPrice.weight}kg</span>
                </div>
                <div className="detail-row">
                  <span>Service:</span>
                  <span>{calculatedPrice.serviceType === 'normal' ? 'Normal' : 'Urgent'}</span>
                </div>
              </div>
            </div>
          )}

          {locationInfo && (
            <div className="location-info">
              <h4>Location Details</h4>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Region:</span>
                  <span className="info-value">{locationInfo.region}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Area:</span>
                  <span className="info-value">{locationInfo.regionName}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Pickup:</span>
                  <span className="info-value">{locationInfo.pickupStatus}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Delivery:</span>
                  <span className="info-value">{locationInfo.deliveryStatus}</span>
                </div>
              </div>
            </div>
          )}

          {!calculatedPrice && !locationInfo && (
            <div className="placeholder-content">
              <Info size={48} />
              <p>Enter pincode and weight to calculate DTDC shipping price</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PriceCalculator;
