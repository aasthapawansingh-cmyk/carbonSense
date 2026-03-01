import React, { useState } from "react";
import "./RoutePlanner.css";

function RoutePlanner() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSearch = () => {
    if (from && to) {
      setShowModal(true);
    } else {
      alert("Please enter both locations");
    }
  };

  return (
    <div className="planner-container">
      <h2>Plan Your Green Route 🌿</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="From"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />

        <input
          type="text"
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <button onClick={handleSearch}>Find Green Route</button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>Route from {from} → {to}</h3>

            {/* Static Map Placeholder */}
            <div className="map-box">
              <p>Static Map Preview</p>
            </div>

            {/* Comparison Section */}
            <div className="comparison">
              <div className="card">
                <h4>Your Vehicle</h4>
                <p>Distance: 15 km</p>
                <p>CO₂: 2.4 kg</p>
              </div>

              <div className="card green">
                <h4>Green Route</h4>
                <p>Distance: 16 km</p>
                <p>CO₂: 1.2 kg</p>
                <p className="save">You Save 1.2 kg CO₂ 🌱</p>
              </div>
            </div>

            <button
              className="close-btn"
              onClick={() => setShowModal(false)}
            >
              Close
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default RoutePlanner;