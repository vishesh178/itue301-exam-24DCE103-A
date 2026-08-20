import React from 'react';
import { NavLink } from 'react-router-dom';

/**
 * Navbar Component
 * Provides seamless client-side navigation between HomePage, DoctorsPage, and BookingPage
 * using React Router NavLink (without full page reloads).
 */
function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-brand-container">
        <NavLink to="/" className="nav-brand">
          🏥 <span>MedCare Plus</span>
        </NavLink>
      </div>
      <nav>
        <ul className="nav-links">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              end
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/doctors"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Doctors
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/booking"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Book Appointment
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
