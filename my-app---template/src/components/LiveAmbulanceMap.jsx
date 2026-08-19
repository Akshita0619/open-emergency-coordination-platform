import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import { ref, onValue } from "firebase/database";
import L from "leaflet";
import { database } from "../firebase";
import "leaflet/dist/leaflet.css";

const HOSPITAL = {
  lat: 13.0488,
  lng: 80.1127,
};

// Ambulance icon
const ambulanceIcon = L.divIcon({
  className: "",
  html: `
    <div style="
      font-size:32px;
      width:40px;
      height:40px;
      display:flex;
      align-items:center;
      justify-content:center;
      filter: drop-shadow(0 2px 3px rgba(0,0,0,.35));
    ">
      🚑
    </div>
  `,
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

// Hospital icon
const hospitalIcon = L.divIcon({
  className: "",
  html: `
    <div style="
      background:#d62828;
      color:white;
      width:42px;
      height:42px;
      border-radius:50%;
      display:flex;
      align-items:center;
      justify-content:center;
      font-size:22px;
      border:4px solid white;
      box-shadow:0 2px 8px rgba(0,0,0,.35);
    ">
      🏥
    </div>
  `,
  iconSize: [42, 42],
  iconAnchor: [21, 21],
});

function LiveAmbulanceMap() {
  const [ambulances, setAmbulances] = useState([]);

  useEffect(() => {
    const ambulancesRef = ref(database, "ambulances");

    const unsubscribe = onValue(ambulancesRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setAmbulances([]);
        return;
      }

      const list = Object.values(data).filter(
        (ambulance) =>
          ambulance.latitude !== undefined &&
          ambulance.longitude !== undefined
      );

      setAmbulances(list);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "520px",
        borderRadius: "16px",
        overflow: "hidden",
        position: "relative",
        border: "1px solid #ddd",
      }}
    >
      <MapContainer
        center={[HOSPITAL.lat, HOSPITAL.lng]}
        zoom={12}
        scrollWheelZoom={true}
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        {/* REAL OPENSTREETMAP MAP */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* HOSPITAL */}
        <Marker
          position={[HOSPITAL.lat, HOSPITAL.lng]}
          icon={hospitalIcon}
        >
          <Popup>
            <strong>Poonamallee Hospital</strong>
            <br />
            Destination Hospital
          </Popup>
        </Marker>

        {/* REAL FIREBASE AMBULANCES */}
        {ambulances.map((ambulance) => {
          const position = [
            Number(ambulance.latitude),
            Number(ambulance.longitude),
          ];

          return (
            <React.Fragment key={ambulance.ambulanceId}>
              <Marker
                position={position}
                icon={ambulanceIcon}
              >
                <Popup>
                  <strong>🚑 {ambulance.ambulanceId}</strong>
                  <br />
                  Patient: {ambulance.patientId}
                  <br />
                  Status: {ambulance.status}
                  <br />
                  Latitude: {Number(ambulance.latitude).toFixed(6)}
                  <br />
                  Longitude: {Number(ambulance.longitude).toFixed(6)}
                </Popup>
              </Marker>

              {/* DIRECT LINE FROM CURRENT GPS TO HOSPITAL */}
              <Polyline
                positions={[
                  position,
                  [HOSPITAL.lat, HOSPITAL.lng],
                ]}
                pathOptions={{
                  color: "red",
                  weight: 4,
                  dashArray: "10 8",
                }}
              />
            </React.Fragment>
          );
        })}
      </MapContainer>

      {/* STATUS BOX */}
      <div
        style={{
          position: "absolute",
          top: "15px",
          left: "15px",
          zIndex: 1000,
          background: "white",
          padding: "12px 16px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,.2)",
        }}
      >
        <strong>🚑 Live Ambulance Tracking</strong>

        <div
          style={{
            fontSize: "13px",
            marginTop: "4px",
            color: "#16803c",
          }}
        >
          ● Firebase GPS Connected
        </div>

        <div
          style={{
            fontSize: "13px",
            marginTop: "4px",
          }}
        >
          {ambulances.length} ambulance
          {ambulances.length !== 1 ? "s" : ""} detected
        </div>
      </div>
    </div>
  );
}

export default LiveAmbulanceMap;