import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Services() {
  return (
    <div className="service-page">

      {/* HEADER */}
      <div className="service-header">
        <div>
          <h2>Public Services Management</h2>
          <p>Manage city public services</p>
        </div>

        <Link to="/admin">
          <button className="back-btn">Back to Dashboard</button>
        </Link>
      </div>

      {/* TOP BAR */}
      <div className="service-topbar">
        <h3>All Public Services (4)</h3>
        <button className="admin-btn">Add Service</button>
      </div>

      {/* SERVICE CARDS */}

      <div className="service-card">
        <h3>Emergency Services</h3>
        <p>Multiple Locations</p>
        <span className="status active">Operational</span>

        <p><strong>Category:</strong> Emergency</p>
        <p>24/7 emergency response including fire, police, and medical</p>
        <p><strong>Hours:</strong> 24/7</p>
        <p><strong>Contact:</strong> 911</p>
      </div>

      <div className="service-card">
        <h3>Public Transportation</h3>
        <p>Citywide</p>
        <span className="status active">Operational</span>

        <p><strong>Category:</strong> Transportation</p>
        <p>Bus and metro services throughout the city</p>
        <p><strong>Hours:</strong> 5:00 AM - 12:00 AM</p>
        <p><strong>Contact:</strong> (555) 456-7890</p>
      </div>

      <div className="service-card">
        <h3>Waste Management</h3>
        <p>Citywide</p>
        <span className="status active">Operational</span>

        <p><strong>Category:</strong> Sanitation</p>
        <p>Garbage collection and recycling services</p>
        <p><strong>Hours:</strong> Monday-Saturday, 6:00 AM - 2:00 PM</p>
        <p><strong>Contact:</strong> (555) 567-8901</p>
      </div>

      <div className="service-card">
        <h3>Water Department</h3>
        <p>321 Water Works Drive</p>
        <span className="status active">Operational</span>

        <p><strong>Category:</strong> Utilities</p>
        <p>Water supply and sewage services</p>
        <p><strong>Hours:</strong> Monday-Friday, 8:00 AM - 5:00 PM</p>
        <p><strong>Contact:</strong> (555) 678-9012</p>
      </div>

    </div>
  );
}

export default Services;