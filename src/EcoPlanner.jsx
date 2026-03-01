


import RoutePlanner from "./RoutePlanner";
import "./EcoPlanner.css";

function EcoPlanner() {
  return (
    <div className="eco-container">

      <h1 className="eco-title">Plan Your Route 🌍</h1>

      {/* Static Map Section */}
      <div className="map-section">
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b" 
          alt="Map Preview"
          className="map-image"
        />
      </div>

      {/* Route Planner Inputs */}
      <RoutePlanner />

    </div>
  );
}

export default EcoPlanner;