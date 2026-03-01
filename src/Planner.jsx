import React, { useState } from 'react';
import Hero from './Hero'; 
import './Features.css'; 

function Planner() {
  const [showResults, setShowResults] = useState(false);
  const [routes, setRoutes] = useState([]);

  const handleCalculate = (e, transportMode) => {
    e.preventDefault();
    
    // Mock data for route comparison
    const comparisonData = [
      {
        type: "Best (Green)",
        mode: "EV / Public Transport",
        co2: "2.1 kg",
        time: "45 mins",
        score: "A+",
        color: "#28a745"
      },
      {
        type: "Medium",
        mode: "Hybrid / Carpool",
        co2: "8.4 kg",
        time: "35 mins",
        score: "B",
        color: "#ffc107"
      },
      {
        type: "Worst (High Carbon)",
        mode: transportMode || "Petrol Car",
        co2: "18.9 kg",
        time: "30 mins",
        score: "D",
        color: "#dc3545"
      }
    ];

    setRoutes(comparisonData);
    setShowResults(true); 
  };

  return (
    <div className="planner-container" id="planner">
      <Hero onCalculate={handleCalculate} />

      {showResults && (
        <div className="results-container animate-up">
          <div className="comparison-layout">
            
            {/* 1. MOCK MAP SECTION */}
          {/* Inside the map-mockup div of Planner.jsx */}
<div className="map-overlay">
   <p>📍 Route Visualization</p>
   <div className="route-line green-route"></div>
   <span style={{fontSize: '10px', color: '#28a745'}}>Best Route (Eco)</span>
   
   <div className="route-line red-route"></div>
   <span style={{fontSize: '10px', color: '#dc3545'}}>Standard Route</span>
</div>

            {/* 2. CARBON CALCULATOR CARDS (Comparison) */}
            <div className="comparison-cards">
              <h2>Route Comparison</h2>
              {routes.map((route, index) => (
                <div key={index} className="route-card" style={{borderLeft: `6px solid ${route.color}`}}>
                  <div className="route-info">
                    <h4>{route.type}</h4>
                    <p>{route.mode}</p>
                  </div>
                  <div className="route-stats">
                    <span className="stat-value">{route.co2} CO₂</span>
                    <span className="stat-label">Score: {route.score}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Planner;