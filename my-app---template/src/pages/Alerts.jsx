import React from "react";

const alerts = [
  {
    type: "Critical",
    icon: "🚨",
    title: "Critical patient incoming",
    patient: "P-1024 • Arun Kumar",
    ambulance: "A-12",
    message: "Chest pain patient approaching hospital.",
    time: "Active",
  },
  {
    type: "High",
    icon: "⚠️",
    title: "Ambulance approaching",
    patient: "P-1025 • Meena Devi",
    ambulance: "A-07",
    message: "Demo ambulance is approaching the hospital.",
    time: "Active",
  },
  {
    type: "Moderate",
    icon: "🔔",
    title: "Patient incoming",
    patient: "P-1026 • Rahul S",
    ambulance: "A-15",
    message: "Breathing difficulty patient is incoming.",
    time: "Active",
  },
  {
    type: "Info",
    icon: "🏥",
    title: "Emergency room prepared",
    patient: "Emergency Department",
    ambulance: "Hospital",
    message: "Emergency staff and beds are ready.",
    time: "Today",
  },
];

function Alerts() {
  return (
    <div style={{ padding: "10px" }}>

      {/* HEADER */}

      <header style={{ marginBottom: "25px" }}>
        <h1>Emergency Alerts</h1>

        <p style={{ color: "#64748b" }}>
          Real-time emergency notifications and alert history
        </p>
      </header>

      {/* SUMMARY */}

      <section className="stats">

        <div className="stat-card">
          <span>Active Alerts</span>
          <strong>03</strong>
          <small className="critical-text">
            Requires attention
          </small>
        </div>

        <div className="stat-card">
          <span>Critical</span>
          <strong>01</strong>
          <small className="critical-text">
            Immediate attention
          </small>
        </div>

        <div className="stat-card">
          <span>Ambulances</span>
          <strong>03</strong>
          <small className="good-text">
            Tracking active
          </small>
        </div>

        <div className="stat-card">
          <span>ER Status</span>
          <strong>Ready</strong>
          <small className="good-text">
            Staff notified
          </small>
        </div>

      </section>

      {/* ALERT LIST */}

      <section
        className="panel"
        style={{ marginTop: "20px" }}
      >

        <div className="panel-header">

          <div>
            <h2>🚨 Alert Notifications</h2>

            <p>
              Current emergency notifications
            </p>
          </div>

        </div>

        {alerts.map((alert, index) => (

          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              padding: "18px",
              marginBottom: "12px",
              borderRadius: "12px",
              background:
                alert.type === "Critical"
                  ? "#fff1f2"
                  : "#f8fafc",
              border:
                alert.type === "Critical"
                  ? "1px solid #fecdd3"
                  : "1px solid #e2e8f0",
            }}
          >

            {/* ICON */}

            <div
              style={{
                fontSize: "30px",
                width: "50px",
                textAlign: "center",
              }}
            >
              {alert.icon}
            </div>

            {/* DETAILS */}

            <div style={{ flex: 1 }}>

              <strong
                style={{
                  fontSize: "16px",
                }}
              >
                {alert.title}
              </strong>

              <p
                style={{
                  margin: "5px 0",
                  color: "#475569",
                }}
              >
                {alert.message}
              </p>

              <small
                style={{
                  color: "#64748b",
                }}
              >
                {alert.patient} • 🚑 {alert.ambulance}
              </small>

            </div>

            {/* STATUS */}

            <span
              style={{
                padding: "7px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "600",
                background:
                  alert.time === "Active"
                    ? "#dcfce7"
                    : "#e2e8f0",
                color:
                  alert.time === "Active"
                    ? "#15803d"
                    : "#475569",
              }}
            >
              ● {alert.time}
            </span>

          </div>

        ))}

      </section>

      {/* EMERGENCY PREPARATION */}

      <section
        className="panel"
        style={{ marginTop: "20px" }}
      >

        <div className="panel-header">

          <div>
            <h2>🏥 Emergency Preparation</h2>

            <p>
              Hospital staff response status
            </p>
          </div>

        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "15px",
          }}
        >

          <div
            style={{
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <strong>👨‍⚕️ Doctors</strong>

            <p>12 doctors available</p>

            <span className="good-text">
              ● Ready
            </span>
          </div>

          <div
            style={{
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <strong>👩‍⚕️ Nurses</strong>

            <p>24 nurses available</p>

            <span className="good-text">
              ● Ready
            </span>
          </div>

          <div
            style={{
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <strong>🛏️ Emergency Beds</strong>

            <p>18 / 40 available</p>

            <span className="good-text">
              ● Prepared
            </span>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Alerts;