import React, { useState } from "react";
import AmbulanceTracker from "./AmbulanceTracker";

function GPSTracker() {
  const [ambulanceId, setAmbulanceId] = useState("");

  if (!ambulanceId) {
    return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h1>🚑 Ambulance GPS</h1>

        <p>Select your ambulance</p>

        <button
          onClick={() => setAmbulanceId("A-12")}
          style={{ margin: "10px", padding: "15px" }}
        >
          🚑 A-12
        </button>

        <button
          onClick={() => setAmbulanceId("A-07")}
          style={{ margin: "10px", padding: "15px" }}
        >
          🚑 A-07
        </button>

        <button
          onClick={() => setAmbulanceId("A-15")}
          style={{ margin: "10px", padding: "15px" }}
        >
          🚑 A-15
        </button>
      </div>
    );
  }

  return <AmbulanceTracker ambulanceId={ambulanceId} />;
}

export default GPSTracker;