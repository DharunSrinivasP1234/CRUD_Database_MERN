import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const ViewUser = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // 👈 get id from URL

  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
    employeeId: "",
    phone: "",
    age: "",
    gender: "",
    department: "",
    role: "",
    salary: "",
  });

  /* ================= FETCH USER ================= */
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/v1/user/${id}`
        );
        setUser(res.data.user || res.data);
      } catch (error) {
        toast.error("Failed to load employee details", {
          position: "top-center",
        });
      }
    };

    fetchUser();
  }, [id]);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand fw-bold">
          <i className="fa-solid fa-users me-2"></i>
          Employee Management
        </span>
      </nav>

      {/* VIEW FORM */}
      <div className="container my-5">
        <div className="card shadow border-0">
          <div className="card-header bg-info text-white text-center">
            <h4>
              <i className="fa-solid fa-eye me-2"></i>
              View Employee Details
            </h4>
          </div>

          <div className="card-body">
            <div className="row g-3">

              {/* Name */}
              <div className="col-md-6">
                <label>Name</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="fa-solid fa-user"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    value={user.name}
                    readOnly
                  />
                </div>
              </div>

              {/* Email */}
              <div className="col-md-6">
                <label>Email</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="fa-solid fa-envelope"></i>
                  </span>
                  <input
                    type="email"
                    className="form-control"
                    value={user.email}
                    readOnly
                  />
                </div>
              </div>

              {/* Employee ID */}
              <div className="col-md-4">
                <label>Employee ID</label>
                <input
                  className="form-control"
                  value={user.employeeId}
                  readOnly
                />
              </div>

              {/* Phone */}
              <div className="col-md-4">
                <label>Phone</label>
                <input
                  className="form-control"
                  value={user.phone}
                  readOnly
                />
              </div>

              {/* Age */}
              <div className="col-md-4">
                <label>Age</label>
                <input
                  className="form-control"
                  value={user.age}
                  readOnly
                />
              </div>

              {/* Gender */}
              <div className="col-md-6">
                <label>Gender</label>
                <input
                  className="form-control"
                  value={user.gender}
                  readOnly
                />
              </div>

              {/* Department */}
              <div className="col-md-6">
                <label>Department</label>
                <input
                  className="form-control"
                  value={user.department}
                  readOnly
                />
              </div>

              {/* Role */}
              <div className="col-md-6">
                <label>Role</label>
                <input
                  className="form-control"
                  value={user.role}
                  readOnly
                />
              </div>

              {/* Salary */}
              <div className="col-md-6">
                <label>Salary</label>
                <input
                  className="form-control"
                  value={user.salary}
                  readOnly
                />
              </div>

              {/* Address */}
              <div className="col-12">
                <label>Address</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={user.address}
                  readOnly
                />
              </div>
            </div>

            {/* BACK BUTTON */}
            <div className="text-center mt-4">
              <button
                className="btn btn-secondary"
                onClick={() => navigate("/")}
              >
                <i className="fa-solid fa-arrow-left me-2"></i>
                Back
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-dark text-white text-center py-3">
        © 2026 Employee Management System
      </footer>
    </>
  );
};

export default ViewUser;
