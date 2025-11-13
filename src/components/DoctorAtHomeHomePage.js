import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./HomePage.css"; // optional for minor custom styles

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    name: "",
    specialization: "",
    experience: "",
    ratings: "",
    availability: "",
    fee: "",
  });
  const [doctors, setDoctors] = useState([]);

  // ✅ Fetch doctors from backend
  const handleApplyFilters = async () => {
    try {
      const queryParams = new URLSearchParams({
        search: searchTerm,
        ...filters,
      });

      const response = await fetch(
        `http://your-backend-api-url.com/api/doctors?${queryParams.toString()}`
      );

      if (!response.ok) throw new Error("Failed to fetch doctors");

      const data = await response.json();
      setDoctors(data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  // ✅ Placeholder for appointment booking
  const handleBookAppointment = (doctorId) => {
    console.log("Book appointment for doctor ID:", doctorId);
  };

  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
        <a className="navbar-brand fw-bold" href="#">
          Doctor At Home
        </a>
        <div className="ms-auto">
          <button className="btn btn-outline-light me-2">Login</button>
          <button className="btn btn-light text-primary">Signup</button>
        </div>
      </nav>

      {/* Search and Filters */}
      <div className="container mt-4">
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search doctors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="card p-3 shadow-sm">
          <h5 className="mb-3">Filters</h5>
          <div className="row g-2">
            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                placeholder="Doctor Name"
                value={filters.name}
                onChange={(e) =>
                  setFilters({ ...filters, name: e.target.value })
                }
              />
            </div>
            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                placeholder="Specialization"
                value={filters.specialization}
                onChange={(e) =>
                  setFilters({ ...filters, specialization: e.target.value })
                }
              />
            </div>
            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                placeholder="Experience"
                value={filters.experience}
                onChange={(e) =>
                  setFilters({ ...filters, experience: e.target.value })
                }
              />
            </div>
            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                placeholder="Ratings"
                value={filters.ratings}
                onChange={(e) =>
                  setFilters({ ...filters, ratings: e.target.value })
                }
              />
            </div>
            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                placeholder="Availability"
                value={filters.availability}
                onChange={(e) =>
                  setFilters({ ...filters, availability: e.target.value })
                }
              />
            </div>
            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                placeholder="Fee"
                value={filters.fee}
                onChange={(e) =>
                  setFilters({ ...filters, fee: e.target.value })
                }
              />
            </div>
          </div>
          <div className="mt-3 text-end">
            <button
              className="btn btn-success px-4"
              onClick={handleApplyFilters}
            >
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* Doctor List */}
      <div className="container mt-4">
        {doctors.length > 0 ? (
          <div className="row">
            {doctors.map((doc) => (
              <div key={doc.id} className="col-md-4 mb-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h5 className="card-title text-primary">{doc.name}</h5>
                    <p className="card-text mb-1">
                      <strong>Specialization:</strong> {doc.specialization}
                    </p>
                    <p className="card-text mb-1">
                      <strong>Experience:</strong> {doc.experience}
                    </p>
                    <p className="card-text mb-1">
                      <strong>Ratings:</strong> {doc.ratings}
                    </p>
                    <p className="card-text mb-1">
                      <strong>Availability:</strong> {doc.availability}
                    </p>
                    <p className="card-text mb-3">
                      <strong>Fee:</strong> {doc.fee}
                    </p>
                    <button
                      className="btn btn-warning w-100"
                      onClick={() => handleBookAppointment(doc.id)}
                    >
                      Book Appointment
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted mt-5">
            <p>No doctors found. Try searching or applying filters.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white text-center py-3 mt-5">
        © 2025 Doctor At Home. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;
