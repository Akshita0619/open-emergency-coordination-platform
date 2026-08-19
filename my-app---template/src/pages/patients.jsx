import React from "react";

const patients = [
  {
    id: "P-1024",
    name: "Arun Kumar",
    age: 45,
    condition: "Chest Pain",
    priority: "Critical",
    ambulance: "A-12",
    status: "Incoming",
    treatment: "ER Prepared",
  },
  {
    id: "P-1025",
    name: "Meena Devi",
    age: 32,
    condition: "Accident",
    priority: "High",
    ambulance: "A-07",
    status: "Incoming",
    treatment: "ER Prepared",
  },
  {
    id: "P-1026",
    name: "Rahul S",
    age: 28,
    condition: "Breathing Difficulty",
    priority: "Moderate",
    ambulance: "A-15",
    status: "Incoming",
    treatment: "Waiting",
  },
];

function Patients() {
  return (
    <div style={{ padding: "10px" }}>

      {/* HEADER */}

      <header
        style={{
          marginBottom: "25px",
        }}
      >
        <h1
          style={{
            marginBottom: "5px",
          }}
        >
          Patient Reports
        </h1>

        <p
          style={{
            color: "#64748b",
          }}
        >
          Emergency patient information and treatment status
        </p>
      </header>

      {/* SUMMARY CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "15px",
          marginBottom: "25px",
        }}
      >

        <div className="stat-card">
          <span>Total Patients</span>
          <strong>03</strong>
          <small>Emergency cases</small>
        </div>

        <div className="stat-card">
          <span>Critical</span>
          <strong>01</strong>
          <small className="critical-text">
            Immediate attention
          </small>
        </div>

        <div className="stat-card">
          <span>Incoming</span>
          <strong>03</strong>
          <small>Ambulances arriving</small>
        </div>

        <div className="stat-card">
          <span>ER Prepared</span>
          <strong>02</strong>
          <small className="good-text">
            Ready for patients
          </small>
        </div>

      </div>

      {/* PATIENT TABLE */}

      <section className="panel">

        <div className="panel-header">

          <div>
            <h2>🧑‍⚕️ Emergency Patient Reports</h2>

            <p>
              Current emergency patient information
            </p>
          </div>

        </div>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Patient</th>
                <th>Age</th>
                <th>Condition</th>
                <th>Priority</th>
                <th>Ambulance</th>
                <th>Status</th>
                <th>Treatment</th>
              </tr>

            </thead>

            <tbody>

              {patients.map((patient) => (

                <tr key={patient.id}>

                  <td>

                    <strong>
                      {patient.id}
                    </strong>

                    <span className="patient-name">
                      {patient.name}
                    </span>

                  </td>

                  <td>
                    {patient.age}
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
                    🚑 {patient.ambulance}
                  </td>

                  <td>
                    {patient.status}
                  </td>

                  <td>

                    <span
                      className="resource-status available-text"
                    >
                      ● {patient.treatment}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* EMERGENCY PREPARATION */}

      <section
        className="panel"
        style={{
          marginTop: "20px",
        }}
      >

        <div className="panel-header">

          <div>

            <h2>🏥 Emergency Preparation</h2>

            <p>
              Hospital preparation for incoming patients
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
              padding: "18px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <strong>🚑 Ambulances</strong>

            <p>
              3 ambulances incoming
            </p>

            <span className="good-text">
              ● Tracking Active
            </span>
          </div>

          <div
            style={{
              padding: "18px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <strong>🛏️ Emergency Room</strong>

            <p>
              Beds prepared
            </p>

            <span className="good-text">
              ● Ready
            </span>
          </div>

          <div
            style={{
              padding: "18px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <strong>👨‍⚕️ Medical Team</strong>

            <p>
              Doctors & nurses notified
            </p>

            <span className="good-text">
              ● Available
            </span>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Patients;