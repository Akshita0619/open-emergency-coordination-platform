import React, { useEffect } from "react";

function EmergencyAlert({ patient, onClose }) {
  useEffect(() => {
    if (!patient) return;

    // Automatically close notification after 8 seconds
    const timer = setTimeout(() => {
      onClose();
    }, 8000);

    return () => clearTimeout(timer);
  }, [patient, onClose]);

  if (!patient) return null;

  return (
    <div className="phone-notification">

      <div className="notification-header">

        <div className="notification-app">
          🏥 Emergency Coordination
        </div>

        <span className="notification-time">
          Now
        </span>

      </div>

      <div className="notification-content">

        <div className="notification-icon">
          🚨
        </div>

        <div className="notification-text">

          <h3>
            Emergency Alert
          </h3>

          <p className="notification-message">
            Critical patient incoming
          </p>

          <p>
            <strong>
              {patient.ambulance}
            </strong>
            {" • "}
            {patient.name}
          </p>

          <p>
            {patient.condition}
            {" • "}
            {patient.eta}
          </p>

        </div>

      </div>

      <div className="notification-actions">

        <button
          className="notification-view"
          onClick={onClose}
        >
          View Alert
        </button>

        <button
          className="notification-dismiss"
          onClick={onClose}
        >
          Dismiss
        </button>

      </div>

    </div>
  );
}

export default EmergencyAlert;