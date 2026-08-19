import React, { useEffect, useState } from "react";
import { ref, set } from "firebase/database";
import { database } from "../firebase";

const ambulanceDetails = {
  "A-12": {
    patientId: "P-1024",
    condition: "Chest Pain",
  },
  "A-07": {
    patientId: "P-1025",
    condition: "Accident",
  },
  "A-15": {
    patientId: "P-1026",
    condition: "Breathing Difficulty",
  },
};

function AmbulanceTracker({ ambulanceId = "A-12" }) {
  const [status, setStatus] = useState("Waiting for GPS...");
  const [location, setLocation] = useState(null);

  const patient = ambulanceDetails[ambulanceId];

  useEffect(() => {
    if (!navigator.geolocation) {
      setStatus("GPS is not supported");
      return;
    }

    setStatus("Requesting GPS permission...");

    const watchId = navigator.geolocation.watchPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        const accuracy = position.coords.accuracy;

        setLocation({
          latitude,
          longitude,
          accuracy,
        });

        const ambulanceData = {
          ambulanceId: ambulanceId,
          patientId: patient.patientId,
          condition: patient.condition,

          latitude: latitude,
          longitude: longitude,
          accuracy: accuracy,

          status: "Incoming",
          destination: "Poonamallee Hospital",

          lastUpdated: new Date().toISOString(),
        };

        try {
          await set(
            ref(database, `ambulances/${ambulanceId}`),
            ambulanceData
          );

          setStatus("LIVE GPS • Firebase Connected ✓");
        } catch (error) {
          console.error(error);
          setStatus("Firebase update failed");
        }
      },

      (error) => {
        console.error("GPS error:", error);

        if (error.code === 1) {
          setStatus("Location permission denied");
        } else if (error.code === 2) {
          setStatus("Location unavailable");
        } else if (error.code === 3) {
          setStatus("GPS timeout");
        } else {
          setStatus("GPS error");
        }
      },

      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 15000,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, [ambulanceId, patient.patientId, patient.condition]);

  return (
    <div
      style={{
        padding: "20px",
        background: "#ffffff",
        borderRadius: "14px",
        border: "1px solid #e5e7eb",
      }}
    >
      <h2>🚑 Ambulance {ambulanceId}</h2>

      <p>
        <strong>Patient:</strong> {patient.patientId}
      </p>

      <p>
        <strong>Condition:</strong> {patient.condition}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        <span style={{ color: "#16a34a" }}>
          {status}
        </span>
      </p>

      {location && (
        <>
          <p>
            <strong>Latitude:</strong>{" "}
            {location.latitude.toFixed(6)}
          </p>

          <p>
            <strong>Longitude:</strong>{" "}
            {location.longitude.toFixed(6)}
          </p>

          <p>
            <strong>GPS Accuracy:</strong>{" "}
            {location.accuracy.toFixed(1)} m
          </p>
        </>
      )}
    </div>
  );
}

export default AmbulanceTracker;