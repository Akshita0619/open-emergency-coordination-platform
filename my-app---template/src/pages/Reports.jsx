import React from "react";

const reports = [
  {
    patient: "P-1024",
    name: "Arun Kumar",
    condition: "Chest Pain",
    ambulance: "A-12",
    priority: "Critical",
    status: "Incoming",
  },
  {
    patient: "P-1025",
    name: "Meena Devi",
    condition: "Accident",
    ambulance: "A-07",
    priority: "High",
    status: "Hospital Reached",
  },
  {
    patient: "P-1026",
    name: "Rahul S",
    condition: "Breathing Difficulty",
    ambulance: "A-15",
    priority: "Moderate",
    status: "Incoming",
  },
];

function Reports() {
  return (
    <div style={{ padding: "10px" }}>

      {/* HEADER */}

      <header style={{ marginBottom: "25px" }}>
        <h1>Emergency Reports</h1>

        <p style={{ color: "#64748b" }}>
          Hospital emergency activity and resource summary
        </p>
      </header>

      {/* SUMMARY */}

      <section className="stats">

        <div className="stat-card">
          <span>Total Emergencies</span>
          <strong>03</strong>
          <small className="critical-text">
            Active cases
          </small>
        </div>

        <div className="stat-card">
          <span>Patients Arrived</span>
          <strong>01</strong>
          <small className="good-text">
            Hospital reached
          </small>
        </div>

        <div className="stat-card">
          <span>Ambulances</span>
          <strong>03</strong>
          <small>
            Coordinated
          </small>
        </div>

        <div className="stat-card">
          <span>Critical Cases</span>
          <strong>01</strong>
          <small className="critical-text">
            Immediate attention
          </small>
        </div>

      </section>

      {/* EMERGENCY SUMMARY */}

      <section
        className="panel"
        style={{ marginTop: "20px" }}
      >

        <div className="panel-header">

          <div>
            <h2>📊 Emergency Case Summary</h2>

            <p>
              Current emergency patient records
            </p>
          </div>

        </div>

        <div className="table-wrapper">

          <table>

            <thead>
              <tr>
                <th>Patient</th>
                <th>Condition</th>
                <th>Priority</th>
                <th>Ambulance</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {reports.map((item) => (

                <tr key={item.patient}>

                  <td>
                    <strong>
                      {item.patient}
                    </strong>

                    <span className="patient-name">
                      {item.name}
                    </span>
                  </td>

                  <td>
                    {item.condition}
                  </td>

                  <td>

                    <span
                      className={`priority ${item.priority.toLowerCase()}`}
                    >
                      {item.priority}
                    </span>

                  </td>

                  <td>
                    🚑 {item.ambulance}
                  </td>

                  <td>
                    {item.status}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* RESOURCE REPORT */}

      <section
        className="panel"
        style={{ marginTop: "20px" }}
      >

        <div className="panel-header">

          <div>
            <h2>🏥 Hospital Resource Report</h2>

            <p>
              Current emergency preparedness
            </p>
          </div>

        </div>

        {/* EMERGENCY BEDS */}

        <div className="resource">

          <div>
            <span>🛏️ Emergency Beds</span>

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

        {/* ICU */}

        <div className="resource">

          <div>
            <span>🏥 ICU Beds</span>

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

        {/* DOCTORS */}

        <div className="resource">

          <div>
            <span>👨‍⚕️ Doctors</span>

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
            <span>👩‍⚕️ Nurses</span>

            <strong>
              24
            </strong>
          </div>

          <div className="resource-status available-text">
            ● Available
          </div>

        </div>

        {/* BLOOD */}

        <div className="resource">

          <div>
            <span>🩸 Blood Units</span>

            <strong>
              24
            </strong>
          </div>

          <div className="resource-status available-text">
            ● Available
          </div>

        </div>

        {/* VENTILATORS */}

        <div className="resource">

          <div>
            <span>🫁 Ventilators</span>

            <strong>
              5
            </strong>
          </div>

          <div className="resource-status available-text">
            ● Available
          </div>

        </div>

      </section>

      {/* SYSTEM STATUS */}

      <section
        className="panel"
        style={{
          marginTop: "20px",
          marginBottom: "20px",
        }}
      >

        <div className="panel-header">

          <div>
            <h2>📡 System Status</h2>

            <p>
              Emergency coordination platform
            </p>
          </div>

        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(3, 1fr)",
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

            <h3>🔥 Firebase GPS</h3>

            <p>
              Real-time ambulance tracking
            </p>

            <strong className="good-text">
              ● Connected
            </strong>

          </div>

          <div
            style={{
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >

            <h3>🚑 Ambulance System</h3>

            <p>
              A-12 • A-07 • A-15
            </p>

            <strong className="good-text">
              ● Active
            </strong>

          </div>

          <div
            style={{
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >

            <h3>🏥 Hospital</h3>

            <p>
              Poonamallee Emergency Unit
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

export default Reports;