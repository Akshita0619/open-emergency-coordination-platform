import React from "react";

const staff = [
  {
    name: "Dr. Priya Sharma",
    role: "Emergency Physician",
    department: "Emergency Department",
    status: "Available",
    icon: "👩‍⚕️",
  },
  {
    name: "Dr. Arjun Kumar",
    role: "Emergency Physician",
    department: "Emergency Department",
    status: "Available",
    icon: "👨‍⚕️",
  },
  {
    name: "Nurse Divya",
    role: "Emergency Nurse",
    department: "Emergency Department",
    status: "Available",
    icon: "👩‍⚕️",
  },
  {
    name: "Nurse Karthik",
    role: "Emergency Nurse",
    department: "Emergency Department",
    status: "Busy",
    icon: "👨‍⚕️",
  },
  {
    name: "Emergency Team",
    role: "Emergency Response Staff",
    department: "Emergency Department",
    status: "Active",
    icon: "🚑",
  },
];

function Staff() {
  return (
    <div style={{ padding: "10px" }}>

      {/* HEADER */}

      <header style={{ marginBottom: "25px" }}>
        <h1>Hospital Staff</h1>

        <p style={{ color: "#64748b" }}>
          Emergency department staff availability
        </p>
      </header>

      {/* STAFF SUMMARY */}

      <section className="stats">

        <div className="stat-card">
          <span>Doctors</span>
          <strong>12</strong>
          <small className="good-text">
            Available
          </small>
        </div>

        <div className="stat-card">
          <span>Nurses</span>
          <strong>24</strong>
          <small className="good-text">
            Available
          </small>
        </div>

        <div className="stat-card">
          <span>Emergency Staff</span>
          <strong>8</strong>
          <small className="good-text">
            Active
          </small>
        </div>

        <div className="stat-card">
          <span>On Duty</span>
          <strong>44</strong>
          <small className="good-text">
            Currently active
          </small>
        </div>

      </section>

      {/* STAFF LIST */}

      <section
        className="panel"
        style={{ marginTop: "20px" }}
      >

        <div className="panel-header">

          <div>
            <h2>👨‍⚕️ Emergency Department Staff</h2>

            <p>
              Current staff status and availability
            </p>
          </div>

        </div>

        {staff.map((member, index) => (

          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              padding: "18px",
              marginBottom: "12px",
              borderRadius: "12px",
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
            }}
          >

            {/* ICON */}

            <div
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                background: "#e0f2fe",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
              }}
            >
              {member.icon}
            </div>

            {/* DETAILS */}

            <div style={{ flex: 1 }}>

              <strong>
                {member.name}
              </strong>

              <p
                style={{
                  margin: "5px 0",
                  color: "#475569",
                }}
              >
                {member.role}
              </p>

              <small
                style={{
                  color: "#64748b",
                }}
              >
                {member.department}
              </small>

            </div>

            {/* STATUS */}

            <span
              style={{
                padding: "7px 14px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "600",
                background:
                  member.status === "Busy"
                    ? "#fef3c7"
                    : "#dcfce7",
                color:
                  member.status === "Busy"
                    ? "#b45309"
                    : "#15803d",
              }}
            >
              ● {member.status}
            </span>

          </div>

        ))}

      </section>

      {/* EMERGENCY READINESS */}

      <section
        className="panel"
        style={{ marginTop: "20px" }}
      >

        <div className="panel-header">

          <div>
            <h2>🏥 Emergency Readiness</h2>

            <p>
              Hospital response preparation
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
            <h3>🚑 Ambulance Team</h3>

            <p>
              8 emergency staff active
            </p>

            <strong className="good-text">
              ● Ready
            </strong>
          </div>

          <div
            style={{
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <h3>🛏️ Emergency Beds</h3>

            <p>
              18 of 40 beds available
            </p>

            <strong className="good-text">
              ● Available
            </strong>
          </div>

          <div
            style={{
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <h3>🫁 ICU Support</h3>

            <p>
              6 of 12 ICU beds available
            </p>

            <strong className="good-text">
              ● Ready
            </strong>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Staff;