import { useState } from "react";

const initialAmbulances = [
  {
    id: "A-12",
    driver: "Ravi Kumar",
    patient: "P-1024 - Arun Kumar",
    location: "Poonamallee",
    eta: "3 min",
    status: "Approaching",
    priority: "Critical",
  },
  {
    id: "A-07",
    driver: "Suresh M",
    patient: "P-1025 - Meena Devi",
    location: "Avadi Road",
    eta: "8 min",
    status: "En Route",
    priority: "High",
  },
  {
    id: "A-15",
    driver: "Karthik R",
    patient: "No patient",
    location: "Hospital Base",
    eta: "-",
    status: "Available",
    priority: "Normal",
  },
  {
    id: "A-21",
    driver: "Vijay S",
    patient: "P-1030 - Priya",
    location: "Porur",
    eta: "15 min",
    status: "En Route",
    priority: "Moderate",
  },
];

function Ambulances() {
  const [ambulances, setAmbulances] = useState(initialAmbulances);
  const [search, setSearch] = useState("");

  const filteredAmbulances = ambulances.filter((ambulance) =>
    `${ambulance.id} ${ambulance.driver} ${ambulance.patient} ${ambulance.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const updateStatus = (id) => {
    setAmbulances(
      ambulances.map((ambulance) =>
        ambulance.id === id
          ? {
              ...ambulance,
              status:
                ambulance.status === "Available"
                  ? "En Route"
                  : "Available",
            }
          : ambulance
      )
    );
  };

  return (
    <div className="patients-page">

      {/* Header */}
      <div className="patients-header">

        <div>
          <h1>Ambulance Tracking</h1>
          <p>
            Monitor emergency ambulances and incoming patients
          </p>
        </div>

        <div className="ambulance-live">
          ● Live Tracking
        </div>

      </div>


      {/* Search */}
      <div className="patient-tools">

        <input
          type="text"
          placeholder="Search ambulance, driver or patient..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>


      {/* Summary */}
      <div className="stats">

        <div className="stat-card">
          <span>Total Ambulances</span>
          <strong>{ambulances.length}</strong>
          <small>Registered</small>
        </div>

        <div className="stat-card">
          <span>En Route</span>
          <strong>
            {
              ambulances.filter(
                (a) =>
                  a.status === "En Route" ||
                  a.status === "Approaching"
              ).length
            }
          </strong>
          <small>Currently moving</small>
        </div>

        <div className="stat-card">
          <span>Available</span>
          <strong>
            {
              ambulances.filter(
                (a) => a.status === "Available"
              ).length
            }
          </strong>
          <small className="good-text">
            Ready for dispatch
          </small>
        </div>

        <div className="stat-card">
          <span>Critical Patients</span>
          <strong>
            {
              ambulances.filter(
                (a) => a.priority === "Critical"
              ).length
            }
          </strong>
          <small className="critical-text">
            Immediate attention
          </small>
        </div>

      </div>


      {/* Ambulance Table */}
      <div className="patients-table">

        <table>

          <thead>

            <tr>
              <th>Ambulance</th>
              <th>Driver</th>
              <th>Patient</th>
              <th>Location</th>
              <th>ETA</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>


          <tbody>

            {filteredAmbulances.map((ambulance) => (

              <tr key={ambulance.id}>

                <td>
                  <strong>{ambulance.id}</strong>
                </td>

                <td>
                  {ambulance.driver}
                </td>

                <td>
                  {ambulance.patient}
                </td>

                <td>
                  📍 {ambulance.location}
                </td>

                <td>
                  {ambulance.eta}
                </td>

                <td>

                  <span
                    className={`priority ${ambulance.priority.toLowerCase()}`}
                  >
                    {ambulance.priority}
                  </span>

                </td>

                <td>

                  <span
                    className={`status-badge ${
                      ambulance.status === "Available"
                        ? "available"
                        : ambulance.status === "Approaching"
                        ? "incoming"
                        : "warning"
                    }`}
                  >
                    {ambulance.status}
                  </span>

                </td>

                <td>

                  <button
                    className="discharge-btn"
                    onClick={() =>
                      updateStatus(ambulance.id)
                    }
                  >
                    {ambulance.status === "Available"
                      ? "Dispatch"
                      : "Set Available"}
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Ambulances;