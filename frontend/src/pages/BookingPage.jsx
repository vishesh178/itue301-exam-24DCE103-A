import React, { useState } from 'react';
import AppointmentCard from '../components/AppointmentCard';

function BookingPage() {
  // State 1: Form data state for the appointment input fields
  const [formData, setFormData] = useState({
    patientName: '',
    date: '',
    timeSlot: '09:00 AM - 09:30 AM',
    reason: ''
  });

  // State 2: Selected doctor state managed separately
  const [selectedDoctor, setSelectedDoctor] = useState('Dr. Sarah Jenkins (Cardiology)');

  // State 3: List of booked appointments
  const [bookedAppointments, setBookedAppointments] = useState([
    {
      id: 1,
      patientName: 'Alice Johnson',
      doctorName: 'Sarah Jenkins',
      date: '2026-08-28',
      timeSlot: '10:00 AM - 10:30 AM',
      status: 'confirmed'
    }
  ]);

  const [notification, setNotification] = useState('');

  const doctorOptions = [
    { name: 'Dr. Sarah Jenkins (Cardiology)', doctorName: 'Sarah Jenkins' },
    { name: 'Dr. Michael Chang (Neurology)', doctorName: 'Michael Chang' },
    { name: 'Dr. Emily Carter (Pediatrics)', doctorName: 'Emily Carter' },
    { name: 'Dr. David Miller (Orthopedics)', doctorName: 'David Miller' }
  ];

  const timeSlots = [
    '09:00 AM - 09:30 AM',
    '10:00 AM - 10:30 AM',
    '11:30 AM - 12:00 PM',
    '02:00 PM - 02:30 PM',
    '03:30 PM - 04:00 PM',
    '04:30 PM - 05:00 PM'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDoctorChange = (e) => {
    setSelectedDoctor(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.patientName.trim() || !formData.date || !formData.timeSlot) {
      alert('Please fill in all required fields.');
      return;
    }

    const matchedDoctor = doctorOptions.find((d) => d.name === selectedDoctor);
    const doctorDisplayName = matchedDoctor ? matchedDoctor.doctorName : selectedDoctor;

    const newAppointment = {
      id: Date.now(),
      patientName: formData.patientName.trim(),
      doctorName: doctorDisplayName,
      date: formData.date,
      timeSlot: formData.timeSlot,
      status: 'pending'
    };

    setBookedAppointments((prev) => [newAppointment, ...prev]);
    setNotification(`Appointment successfully booked for ${formData.patientName}!`);

    // Reset form
    setFormData({
      patientName: '',
      date: '',
      timeSlot: '09:00 AM - 09:30 AM',
      reason: ''
    });

    setTimeout(() => setNotification(''), 4000);
  };

  return (
    <div className="page-container">
      {/* Header Section */}
      <div className="page-header">
        <h1>📅 Book an Appointment</h1>
        <p className="subtitle">Schedule a consultation with our qualified specialists.</p>
      </div>

      {notification && (
        <div className="success-banner">
          ✅ {notification}
        </div>
      )}

      {/* Appointment Form Container */}
      <div className="form-card">
        <div className="form-header-row">
          <h2>Appointment Details</h2>
          {/* Dynamic state values requirement */}
          <div className="live-status-pill">
            <span className="pill-dot"></span>
            <span>
              Patient: <strong>{formData.patientName ? formData.patientName : 'None'}</strong> | Doctor: <strong>{selectedDoctor.split(' ')[1] || selectedDoctor}</strong>
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="appointment-form">
          <div className="form-group">
            <label htmlFor="patientName">
              Patient Name <span className="req">*</span>
            </label>
            <input
              id="patientName"
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              placeholder="Enter patient full name"
              required
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="selectedDoctor">
              Doctor <span className="req">*</span>
            </label>
            <select
              id="selectedDoctor"
              value={selectedDoctor}
              onChange={handleDoctorChange}
              className="form-control"
            >
              {doctorOptions.map((doc, idx) => (
                <option key={idx} value={doc.name}>
                  {doc.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">
                Appointment Date <span className="req">*</span>
              </label>
              <input
                id="date"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label htmlFor="timeSlot">
                Time Slot <span className="req">*</span>
              </label>
              <select
                id="timeSlot"
                name="timeSlot"
                value={formData.timeSlot}
                onChange={handleChange}
                className="form-control"
              >
                {timeSlots.map((slot, idx) => (
                  <option key={idx} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="reason">Reason / Symptoms (Optional)</label>
            <textarea
              id="reason"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Brief reason for consultation..."
              rows="3"
              maxLength="300"
              className="form-control"
            />
          </div>

          <button type="submit" className="submit-button">
            Book Appointment
          </button>
        </form>
      </div>

      {/* Booked Appointments Section */}
      <section className="section-block">
        <h2>📋 Booked Appointments</h2>
        <div className="appointments-grid">
          {bookedAppointments.map((appt) => (
            <AppointmentCard
              key={appt.id}
              patientName={appt.patientName}
              doctorName={appt.doctorName}
              date={appt.date}
              timeSlot={appt.timeSlot}
              status={appt.status}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default BookingPage;
