import React, { useState } from 'react';
import './HomePage.css'; // You can customize this later for styling
import { getWeatherData, getElevationData } from '../utils/api';


function HomePage() {
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState('');
  const [placeInfo, setPlaceInfo] = useState(null);

  const handleCheckHealth = async () => {
    try {
      const response = await fetch('http://localhost:5000/submit-data', {
        method: 'POST',
      });
      const data = await response.json();
      alert(`Health Advice: ${data.advice}`);
    } catch (err) {
      alert('Error fetching health status');
    }
  };

  const handleAnalyzePlace = async () => {
    try {
      const response = await fetch('http://localhost:5000/analyze-place', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ location }),
      });
      const data = await response.json();
      setPlaceInfo(data);
    } catch (err) {
      alert('Error analyzing location');
    }
  };

  return (
    <div className="homepage">
      <h1>Welcome to SickleMate 🩸</h1>

      <div className="card-grid">
        <div className="card" onClick={handleCheckHealth}>
          ✅ <h3>Check Real-Time Health Status</h3>
          <p>Get advice based on current sensor data.</p>
        </div>

        <div className="card">
          🌍 <h3>Analyze a Place</h3>
          <input
            type="text"
            placeholder="Enter location (e.g., Rajasthan)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button onClick={handleAnalyzePlace}>Analyze</button>

          {placeInfo && (
            <div className="result">
              <p><strong>Advice:</strong> {placeInfo.advice}</p>
              <p><strong>Weather:</strong> {placeInfo.weather}</p>
              <p><strong>Altitude:</strong> {placeInfo.altitude}</p>
              <p><strong>Risk Score:</strong> {placeInfo.risk_score}</p>
            </div>
          )}
        </div>

        <div className="card disabled">
          💬 <h3>Forum / Community</h3>
          <p>Coming Soon!</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
