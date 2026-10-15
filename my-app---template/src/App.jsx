import { useEffect, useRef, useState } from "react";

import Patients from "./pages/patients.jsx";
import Ambulances from "./pages/Ambulances.jsx";
import Staff from "./pages/Staff.jsx";
import Reports from "./pages/Reports.jsx";

import EmergencyAlert from "./components/EmergencyAlert";
import LiveAmbulanceMap from "./components/LiveAmbulanceMap";

import { ref, onValue } from "firebase/database";
import { database } from "./firebase";

import "./App.css";

const HOSPITAL = {
  lat: 13.0488,
  lng: 80.1127,
};

const emergencies = [
  {
    id: "P-1024",
    name: "Arun Kumar",
    condition: "Chest Pain",
    priority: "Critical",
    ambulance: "A-12",
    eta: "3 min",
    status: "Incoming",
  },
  {
    id: "P-1025",
    name: "Meena Devi",
    condition: "Accident",
    priority: "High",
    ambulance: "A-07",
    eta: "3 min",
    status: "Incoming",
  },
  {
    id: "P-1026",
    name: "Rahul S",
    condition: "Breathing Difficulty",
    priority: "Moderate",
    ambulance: "A-15",
    eta: "3 min",
    status: "Incoming",
  },
];

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;

  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  return R * c;
}

function App() {
  const [page, setPage] = useState("dashboard");

  const [selectedPatient, setSelectedPatient] =
    useState(null);

  const [ambulances, setAmbulances] =
    useState([]);

  const [demoStatus, setDemoStatus] =
    useState("3 MIN AWAY");

  const alertHistory = useRef({});

  /* ================= SOUND ================= */

  const playAlertSound = () => {
    try {
      const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;

      if (!AudioContext) return;

      const audioContext =
        new AudioContext();

      const oscillator =
        audioContext.createOscillator();

      const gainNode =
        audioContext.createGain();

      oscillator.type = "sine";

      oscillator.frequency.setValueAtTime(
        800,
        audioContext.currentTime
      );

      oscillator.frequency.exponentialRampToValueAtTime(
        450,
        audioContext.currentTime + 0.2
      );

      gainNode.gain.setValueAtTime(
        0.3,
        audioContext.currentTime
      );

      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + 0.2
      );

      oscillator.connect(gainNode);

      gainNode.connect(
        audioContext.destination
      );

      oscillator.start();

      oscillator.stop(
        audioContext.currentTime + 0.2
      );

      setTimeout(() => {
        audioContext.close();
      }, 300);
    } catch (error) {
      console.log(
        "Alert sound error:",
        error
      );
    }
  };

  /* ================= FIREBASE GPS ================= */

  useEffect(() => {
    const ambulancesRef =
      ref(database, "ambulances");

    const unsubscribe = onValue(
      ambulancesRef,
      (snapshot) => {
        const data = snapshot.val();

        if (!data) {
          setAmbulances([]);
          return;
        }

        const list =
          Object.values(data).filter(
            (ambulance) =>
              ambulance.latitude !==
                undefined &&
              ambulance.longitude !==
                undefined
          );

        setAmbulances(list);

        list.forEach((ambulance) => {
          const ambulanceId =
            ambulance.ambulanceId;

          /* A-07 is DEMO only */

          if (ambulanceId === "A-07") {
            return;
          }

          if (!ambulanceId) return;

          const latitude =
            Number(ambulance.latitude);

          const longitude =
            Number(ambulance.longitude);

          if (
            Number.isNaN(latitude) ||
            Number.isNaN(longitude)
          ) {
            return;
          }

          const distance =
            calculateDistance(
              latitude,
              longitude,
              HOSPITAL.lat,
              HOSPITAL.lng
            );

          if (
            !alertHistory.current[
              ambulanceId
            ]
          ) {
            alertHistory.current[
              ambulanceId
            ] = {
              threeMin: false,
              oneMin: false,
              reached: false,
            };
          }

          const history =
            alertHistory.current[
              ambulanceId
            ];

          const patient =
            emergencies.find(
              (item) =>
                item.ambulance ===
                ambulanceId
            );

          if (!patient) return;

          /* HOSPITAL REACHED */

          if (
            distance <= 0.1 &&
            !history.reached
          ) {
            history.reached = true;

            playAlertSound();

            setSelectedPatient({
              ...patient,
              eta: "Reached",
              status:
                "Hospital Reached",
              alertType: "reached",
            });

            return;
          }

          /* 1 MINUTE */

          if (
            distance <= 0.5 &&
            !history.oneMin
          ) {
            history.oneMin = true;

            playAlertSound();

            setSelectedPatient({
              ...patient,
              eta: "1 min",
              status:
                "Arriving Soon",
              alertType: "oneMin",
            });

            return;
          }

          /* 3 MINUTES */

          if (
            distance <= 1.5 &&
            !history.threeMin
          ) {
            history.threeMin = true;

            playAlertSound();

            setSelectedPatient({
              ...patient,
              eta: "3 min",
              status: "Incoming",
              alertType: "threeMin",
            });
          }
        });
      }
    );

    return () => unsubscribe();
  }, []);

  /* ================= A-07 DEMO ================= */

  useEffect(() => {
    const demoPatient =
      emergencies.find(
        (patient) =>
          patient.ambulance ===
          "A-07"
      );

    if (!demoPatient) return;

    const timer1 = setTimeout(() => {
      setDemoStatus(
        "3 MIN AWAY"
      );

      playAlertSound();

      setSelectedPatient({
        ...demoPatient,
        eta: "3 min",
        status: "Incoming",
        alertType:
          "threeMin",
      });
    }, 5000);

    const timer2 = setTimeout(() => {
      setDemoStatus(
        "1 MIN AWAY"
      );

      playAlertSound();

      setSelectedPatient({
        ...demoPatient,
        eta: "1 min",
        status:
          "Arriving Soon",
        alertType:
          "oneMin",
      });
    }, 15000);

    const timer3 = setTimeout(() => {
      setDemoStatus(
        "HOSPITAL REACHED"
      );

      playAlertSound();

      setSelectedPatient({
        ...demoPatient,
        eta: "Reached",
        status:
          "Hospital Reached",
        alertType:
          "reached",
      });
    }, 25000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  /* ================= MANUAL ALERT ================= */

  const handleEmergencyAlert = () => {
    const criticalPatient =
      emergencies.find(
        (patient) =>
          patient.priority ===
          "Critical"
      );

    playAlertSound();

    setSelectedPatient({
      ...criticalPatient,
      alertType:
        "threeMin",
    });
  };

  const closeAlert = () => {
    setSelectedPatient(null);
  };

  return (
    <div className="app">

      {/* ================= ALERT POPUP ================= */}

      <EmergencyAlert
        patient={selectedPatient}
        onClose={closeAlert}
      />

      {/* ================= SIDEBAR ================= */}

      <aside className="sidebar">

        <div className="logo">

          <div className="logo-icon">
            ✚
          </div>

          <div>
            <h2>Emergency</h2>

            <span>
              Coordination
            </span>
          </div>

        </div>

        <nav>

          {/* DASHBOARD */}

          <button
            className={`nav-item ${
              page === "dashboard"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setPage("dashboard")
            }
          >
            ⌂ Dashboard
          </button>

          {/* PATIENTS */}

          <button
            className={`nav-item ${
              page === "patients"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setPage("patients")
            }
          >
            ♙ Patients
          </button>

          {/* AMBULANCES */}

          <button
            className={`nav-item ${
              page === "ambulances"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setPage("ambulances")
            }
          >
            🚑 Ambulances
          </button>

          {/* ALERTS */}

          <button
            className="nav-item"
            onClick={
              handleEmergencyAlert
            }
          >
            ⚠ Alerts
          </button>

          {/* STAFF */}

          <button
            className={`nav-item ${
              page === "staff"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setPage("staff")
            }
          >
            ♙ Staff
          </button>

          {/* REPORTS */}

          <button
            className={`nav-item ${
              page === "reports"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setPage("reports")
            }
          >
            ▤ Reports
          </button>

        </nav>

        <button className="settings">
          ⚙ Settings
        </button>

      </aside>

      {/* ================= MAIN ================= */}

      <main className="main">

        {page === "patients" ? (

          <Patients />

        ) : page === "ambulances" ? (

          <Ambulances />

        ) : page === "staff" ? (

          <Staff />

        ) : page === "reports" ? (

          <Reports />

        ) : (

          /* ================= DASHBOARD ================= */

          <>

            {/* ================= TOP BAR ================= */}

            <header className="topbar">

              <div>

                <h1>
                  Hospital Emergency Dashboard
                </h1>

                <p>
                  Real-time emergency coordination
                </p>

              </div>

              <div className="top-actions">

                <div className="search">
                  ⌕ Search patient...
                </div>

                <button
                  className="notification"
                  onClick={
                    handleEmergencyAlert
                  }
                >
                  🔔
                </button>

                <div className="profile">

                  <div className="avatar">
                    A
                  </div>

                  <div>

                    <strong>
                      Admin
                    </strong>

                    <small>
                      Hospital Staff
                    </small>

                  </div>

                </div>

              </div>

            </header>

            {/* ================= STATS ================= */}

            <section className="stats">

              <div className="stat-card">

                <span>
                  Active Emergencies
                </span>

                <strong>
                  03
                </strong>

                <small className="critical-text">
                  1 Critical
                </small>

              </div>

              <div className="stat-card">

                <span>
                  Ambulances En Route
                </span>

                <strong>
                  {ambulances.length || 3}
                </strong>

                <small>
                  Live GPS
                </small>

              </div>

              <div className="stat-card">

                <span>
                  Available Beds
                </span>

                <strong>
                  18 / 40
                </strong>

                <small className="good-text">
                  45% available
                </small>

              </div>

              <div className="stat-card">

                <span>
                  Doctors On Duty
                </span>

                <strong>
                  12
                </strong>

                <small className="good-text">
                  Available now
                </small>

              </div>

            </section>

            {/* ================= EMERGENCIES ================= */}

            <div className="content-grid">

              <section className="panel emergency-panel">

                <div className="panel-header">

                  <div>

                    <h2>
                      Active Emergencies
                    </h2>

                    <p>
                      Patients currently requiring
                      emergency attention
                    </p>

                  </div>

                  <button className="view-btn">
                    View all
                  </button>

                </div>

                <div className="table-wrapper">

                  <table>

                    <thead>

                      <tr>

                        <th>
                          Patient
                        </th>

                        <th>
                          Condition
                        </th>

                        <th>
                          Priority
                        </th>

                        <th>
                          Ambulance
                        </th>

                        <th>
                          ETA
                        </th>

                        <th>
                          Status
                        </th>

                      </tr>

                    </thead>

                    <tbody>

                      {emergencies.map(
                        (patient) => (

                          <tr
                            key={
                              patient.id
                            }
                          >

                            <td>

                              <strong>
                                {patient.id}
                              </strong>

                              <span className="patient-name">
                                {patient.name}
                              </span>

                            </td>

                            <td>
                              {patient.condition}
                            </td>

                            <td>

                              <span
                                className={`priority ${patient.priority.toLowerCase()}`}
                              >
                                {patient.priority}
                              </span>

                            </td>

                            <td>
                              {patient.ambulance}
                            </td>

                            <td>

                              {patient.ambulance ===
                              "A-07"
                                ? demoStatus
                                : patient.eta}

                            </td>

                            <td>

                              {patient.ambulance ===
                              "A-07"
                                ? demoStatus ===
                                  "HOSPITAL REACHED"
                                  ? "Hospital Reached"
                                  : "Incoming"
                                : patient.status}

                            </td>

                          </tr>

                        )
                      )}

                    </tbody>

                  </table>

                </div>

              </section>

              {/* ================= ALERT PANEL ================= */}

              <section className="panel alert-panel">

                <div className="panel-header">

                  <div>

                    <h2>
                      Emergency Alert
                    </h2>

                    <p>
                      Requires immediate attention
                    </p>

                  </div>

                </div>

                <div className="alert-box">

                  <div className="alert-icon">
                    !
                  </div>

                  <div>

                    <strong>
                      Ambulances incoming
                    </strong>

                    <p>
                      A-12 • A-07 • A-15
                    </p>

                    <span>
                      A-07 demo alert active
                    </span>

                  </div>

                </div>

                <button
                  className="prepare-btn"
                  onClick={
                    handleEmergencyAlert
                  }
                >
                  View Emergency Alert
                </button>

              </section>

            </div>

            {/* ================= AMBULANCE + RESOURCES ================= */}

            <div className="bottom-grid">

              {/* ================= AMBULANCE STATUS ================= */}

              <section className="panel">

                <div className="panel-header">

                  <div>

                    <h2>
                      Ambulance Status
                    </h2>

                    <p>
                      Live ambulance coordination
                    </p>

                  </div>

                </div>

                {emergencies.map(
                  (patient) => {

                    const liveAmbulance =
                      ambulances.find(
                        (item) =>
                          item.ambulanceId ===
                          patient.ambulance
                      );

                    let distanceText =
                      "Waiting for GPS";

                    if (
                      liveAmbulance
                    ) {

                      const distance =
                        calculateDistance(
                          Number(
                            liveAmbulance.latitude
                          ),
                          Number(
                            liveAmbulance.longitude
                          ),
                          HOSPITAL.lat,
                          HOSPITAL.lng
                        );

                      distanceText =
                        `${distance.toFixed(
                          2
                        )} km`;
                    }

                    return (

                      <div
                        className="ambulance-row"
                        key={
                          patient.ambulance
                        }
                      >

                        <div className="ambulance-icon">
                          🚑
                        </div>

                        <div>

                          <strong>
                            {patient.ambulance}
                          </strong>

                          <span>
                            Patient {patient.id}
                          </span>

                        </div>

                        <span className="status-badge incoming">

                          {patient.ambulance ===
                          "A-07"
                            ? demoStatus
                            : distanceText}

                        </span>

                      </div>

                    );
                  }
                )}

              </section>

              {/* ================= HOSPITAL STAFF & RESOURCES ================= */}

              <section className="panel">

                <div className="panel-header">

                  <div>

                    <h2>
                      🏥 Hospital Staff & Resources
                    </h2>

                    <p>
                      Current emergency preparedness
                    </p>

                  </div>

                </div>

                {/* DOCTORS */}

                <div className="resource">

                  <div>

                    <span>
                      👨‍⚕️ Doctors Available
                    </span>

                    <strong>
                      12
                    </strong>

                  </div>

                  <div className="resource-status available-text">
                    ● Available
                  </div>

                </div>

                {/* NURSES */}

                <div className="resource">

                  <div>

                    <span>
                      👩‍⚕️ Nurses Available
                    </span>

                    <strong>
                      24
                    </strong>

                  </div>

                  <div className="resource-status available-text">
                    ● Available
                  </div>

                </div>

                {/* EMERGENCY STAFF */}

                <div className="resource">

                  <div>

                    <span>
                      🚑 Emergency Staff
                    </span>

                    <strong>
                      8
                    </strong>

                  </div>

                  <div className="resource-status available-text">
                    ● Active
                  </div>

                </div>

                {/* EMERGENCY BEDS */}

                <div className="resource">

                  <div>

                    <span>
                      🛏️ Emergency Beds
                    </span>

                    <strong>
                      18 / 40
                    </strong>

                  </div>

                  <div className="progress">

                    <div
                      style={{
                        width: "45%",
                      }}
                    />

                  </div>

                </div>

                {/* ICU BEDS */}

                <div className="resource">

                  <div>

                    <span>
                      🏥 ICU Beds
                    </span>

                    <strong>
                      6 / 12
                    </strong>

                  </div>

                  <div className="progress">

                    <div
                      style={{
                        width: "50%",
                      }}
                    />

                  </div>

                </div>

                {/* ================= BLOOD UNITS ================= */}

                <div className="resource">

                  <div>

                    <span>
                      🩸 Blood Units
                    </span>

                    <strong>
                      24 Units
                    </strong>

                  </div>

                  <div className="resource-status available-text">
                    ● Available
                  </div>

                </div>

                {/* ================= BLOOD GROUPS ================= */}

                <div
                  className="blood-groups"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(4, 1fr)",
                    gap: "8px",
                    marginTop: "8px",
                    marginBottom: "15px",
                  }}
                >

                  <div className="blood-card">
                    <span>A+</span>
                    <strong>6</strong>
                  </div>

                  <div className="blood-card">
                    <span>A−</span>
                    <strong>3</strong>
                  </div>

                  <div className="blood-card">
                    <span>B+</span>
                    <strong>5</strong>
                  </div>

                  <div className="blood-card">
                    <span>B−</span>
                    <strong>2</strong>
                  </div>

                  <div className="blood-card">
                    <span>O+</span>
                    <strong>5</strong>
                  </div>

                  <div className="blood-card">
                    <span>O−</span>
                    <strong>1</strong>
                  </div>

                  <div className="blood-card">
                    <span>AB+</span>
                    <strong>2</strong>
                  </div>

                  <div className="blood-card">
                    <span>AB−</span>
                    <strong>0</strong>
                  </div>

                </div>

                {/* ================= VENTILATORS ================= */}

                <div className="resource">

                  <div>

                    <span>
                      🫁 Ventilators
                    </span>

                    <strong>
                      5
                    </strong>

                  </div>

                  <div className="resource-status available-text">
                    ● Available
                  </div>

                </div>

              </section>

            </div>

            {/* ================= LIVE MAP ================= */}

            <section
              className="panel"
              style={{
                marginTop: "20px",
              }}
            >

              <div className="panel-header">

                <div>

                  <h2>
                    🗺️ Ambulance Live Map
                  </h2>

                  <p>
                    Live ambulance locations from Firebase
                  </p>

                </div>

              </div>

              <LiveAmbulanceMap />

            </section>

            {/* ================= FOOTER ================= */}

            <footer>

              Open Emergency Coordination Platform
              {" • "}
              Poonamallee Hospital Emergency System

            </footer>

          </>

        )}

      </main>

    </div>
  );
}

export default App;