import React from 'react';

/**
 * AppointmentCard Component
 * Accepts props: patientName, doctorName, date, timeSlot, status
 * Displays all 5 values and changes appearance based on status.
 */
function AppointmentCard({ patientName, doctorName, date, timeSlot, status = 'pending' }) {
  const normalizedStatus = (status || 'pending').toLowerCase();

  return (
    <div className={`appointment-card status-${normalizedStatus}`}>
      <div className="card-header">
        <h3 className="patient-name">👤 {patientName || 'N/A'}</h3>
        <span className={`status-badge badge-${normalizedStatus}`}>
          {status ? status.toUpperCase() : 'PENDING'}
        </span>
      </div>
      <div className="card-body">
        <p className="card-detail">
          <strong>Doctor:</strong> Dr. {doctorName || 'Not Assigned'}
        </p>
        <p className="card-detail">
          <strong>Date:</strong> {date || 'N/A'}
        </p>
        <p className="card-detail">
          <strong>Time Slot:</strong> {timeSlot || 'N/A'}
        </p>
      </div>
    </div>
  );
}

export default AppointmentCard;
