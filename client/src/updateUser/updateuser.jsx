import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const Updateuser = () => {
  const navigate = useNavigate();
  const { id } = useParams();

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

  /* ================= INPUT HANDLER ================= */
  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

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

  /* ================= UPDATE USER ================= */
  const submitForm = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        `http://localhost:8000/api/v1/update/user/${id}`,
        user
      );

      toast.success(res.data.message || "Employee updated successfully", {
        position: "top-center",
      });

      navigate("/");
    } catch (error) {
      toast.error("Update failed", { position: "top-center" });
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand fw-bold">
          <i className="fa-solid fa-users me-2"></i>
          Employee Management
        </span>
      </nav>

      {/* UPDATE FORM */}
      <div className="container my-5">
        <div className="card shadow border-0">
          <div className="card-header bg-warning text-dark text-center">
            <h4>
              <i className="fa-solid fa-pen-to-square me-2"></i>
              Update Employee Details
            </h4>
          </div>

          <div className="card-body">
            <form onSubmit={submitForm}>
              <div className="row g-3">

                {/* Name */}
                <div className="col-md-6">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={user.name}
                    onChange={inputHandler}
                  />
                </div>

                {/* Email */}
                <div className="col-md-6">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={user.email}
                    onChange={inputHandler}
                  />
                </div>

                {/* Employee ID */}
                <div className="col-md-4">
                  <label>Employee ID</label>
                  <input
                    type="text"
                    name="employeeId"
                    className="form-control"
                    value={user.employeeId}
                    onChange={inputHandler}
                  />
                </div>

                {/* Phone */}
                <div className="col-md-4">
                  <label>Phone</label>
                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    value={user.phone}
                    onChange={inputHandler}
                  />
                </div>

                {/* Age */}
                <div className="col-md-4">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    className="form-control"
                    value={user.age}
                    onChange={inputHandler}
                  />
                </div>

                {/* Gender */}
                <div className="col-md-6">
                  <label>Gender</label>
                  <select
                    name="gender"
                    className="form-select"
                    value={user.gender}
                    onChange={inputHandler}
                  >
                    <option value="">-- Select --</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Department */}
                <div className="col-md-6">
                  <label>Department</label>
                  <input
                    type="text"
                    name="department"
                    className="form-control"
                    value={user.department}
                    onChange={inputHandler}
                  />
                </div>

                {/* Role */}
                <div className="col-md-6">
                  <label>Role</label>
                  <input
                    type="text"
                    name="role"
                    className="form-control"
                    value={user.role}
                    onChange={inputHandler}
                  />
                </div>

                {/* Salary */}
                <div className="col-md-6">
                  <label>Salary</label>
                  <input
                    type="number"
                    name="salary"
                    className="form-control"
                    value={user.salary}
                    onChange={inputHandler}
                  />
                </div>

                {/* Address */}
                <div className="col-12">
                  <label>Address</label>
                  <textarea
                    name="address"
                    rows="3"
                    className="form-control"
                    value={user.address}
                    onChange={inputHandler}
                  />
                </div>
              </div>

              {/* BUTTONS */}
              <div className="text-center mt-4">
                <button type="submit" className="btn btn-success me-2">
                  <i className="fa-solid fa-check me-2"></i>
                  Update
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate("/")}
                >
                  Cancel
                </button>
              </div>
            </form>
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

export default Updateuser;
