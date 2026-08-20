import React from 'react';
import AppointmentCard from '../components/AppointmentCard';

function HomePage() {
  const sampleAppointments = [
    {
      id: 1,
      patientName: 'John Doe',
      doctorName: 'Sarah Jenkins',
      date: '2026-08-25',
      timeSlot: '10:00 AM - 10:30 AM',
      status: 'confirmed'
    },
    {
      id: 2,
      patientName: 'Jane Smith',
      doctorName: 'Michael Chang',
      date: '2026-08-26',
      timeSlot: '02:00 PM - 02:30 PM',
      status: 'pending'
    },
    {
      id: 3,
      patientName: 'Robert Wilson',
      doctorName: 'Emily Carter',
      date: '2026-08-27',
      timeSlot: '11:15 AM - 11:45 AM',
      status: 'cancelled'
    }
  ];

  return (
    <div className="page-container">
      <div className="hero-section">
        <h1>🏥 MedCare Plus Hospital System</h1>
        <p className="subtitle">
          Manage doctor consultations, patient bookings, and schedules efficiently.
        </p>
      </div>

      <section className="section-block">
        <h2>📋 Recent Appointments</h2>
        <p className="section-description">
          Demonstrating <code>&lt;AppointmentCard /&gt;</code> component with dynamic status styles via props.
        </p>
        <div className="appointments-grid">
          {sampleAppointments.map((appt) => (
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

export default HomePage;
