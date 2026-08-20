import React, { useState, useEffect } from 'react';

/**
 * DoctorsPage Component
 * Task 4: Consumes Express GET /api/v1/doctors endpoint asynchronously
 * Maintains three states: data, loading, and error
 */
function DoctorsPage() {
  // Maintain three required states
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // API endpoint from Task 3
  const API_URL = 'http://localhost:5001/api/v1/doctors';

  const fetchDoctors = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status} (${response.statusText})`);
      }
      const result = await response.json();

      // Handle structured response { success: true, count: N, data: [...] } or direct array
      if (result && Array.isArray(result.data)) {
        setData(result.data);
      } else if (Array.isArray(result)) {
        setData(result);
      } else {
        throw new Error('Invalid data format received from API');
      }
    } catch (err) {
      console.error('Error fetching doctors:', err);
      setError(err.message || 'Failed to fetch doctor information.');
    } finally {
      setLoading(false);
    }
  };

  // useEffect triggers API call when component is mounted
  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <h1>👨‍⚕️ Medical Specialists & Doctors</h1>
        <p className="subtitle">
          Real-time doctor roster fetched asynchronously from the Express REST API (<code>GET /api/v1/doctors</code>).
        </p>
      </div>

      {/* 1. Loading State */}
      {loading && (
        <div className="loading-state">
          <p>⏳ Loading doctors list, please wait...</p>
        </div>
      )}

      {/* 2. Error State */}
      {!loading && error && (
        <div className="error-state">
          <p>⚠️ <strong>Error fetching data:</strong> {error}</p>
          <button onClick={fetchDoctors} className="submit-button" style={{ marginTop: '0.75rem' }}>
            🔄 Retry Request
          </button>
        </div>
      )}

      {/* 3. Successful Data Rendering */}
      {!loading && !error && (
        <section className="section-block">
          <div className="doctors-grid">
            {data.length > 0 ? (
              data.map((doctor) => (
                <div key={doctor.id || doctor._id || doctor.email} className="doctor-card">
                  <div className="doctor-header">
                    <div>
                      <h3 className="doctor-title">{doctor.name}</h3>
                      <p className="doctor-specialisation">{doctor.specialisation}</p>
                    </div>
                    {/* Doctor Availability Badge */}
                    <span
                      className={`doctor-badge ${
                        doctor.available ? 'badge-available' : 'badge-unavailable'
                      }`}
                    >
                      {doctor.available ? '● Available' : '○ Unavailable'}
                    </span>
                  </div>

                  {doctor.email && (
                    <p className="doctor-email">
                      ✉️ {doctor.email}
                    </p>
                  )}
                </div>
              ))
            ) : (
              <p>No doctors found in directory.</p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default DoctorsPage;
