import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const AddUser = () => {
    const navigate = useNavigate();

    const initialUser = {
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
    };

    const [user, setUser] = useState(initialUser);
    const [errors, setErrors] = useState({});

    /* ================= INPUT HANDLER ================= */
    const inputHandler = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    /* ================= VALIDATION ================= */
    const validate = () => {
        let newErrors = {};

        const nameRegex = /^[A-Za-z\s]{3,50}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        const phoneRegex = /^[6-9]\d{9}$/;

        if (!user.name.trim()) newErrors.name = "Name is required";
        else if (!nameRegex.test(user.name))
            newErrors.name = "Only letters allowed (min 3 chars)";

        if (!user.email) newErrors.email = "Email is required";
        else if (!emailRegex.test(user.email))
            newErrors.email = "Invalid email format";

        if (!user.employeeId) newErrors.employeeId = "Employee ID is required";

        if (!user.phone) newErrors.phone = "Phone number is required";
        else if (!phoneRegex.test(user.phone))
            newErrors.phone = "Enter valid 10-digit number";

        if (!user.age) newErrors.age = "Age is required";
        else if (user.age < 18 || user.age > 60)
            newErrors.age = "Age must be between 18 and 60";

        if (!user.gender) newErrors.gender = "Gender is required";
        if (!user.department) newErrors.department = "Department is required";
        if (!user.role) newErrors.role = "Role is required";

        if (!user.salary) newErrors.salary = "Salary is required";
        else if (user.salary <= 0)
            newErrors.salary = "Salary must be greater than 0";

        if (!user.address.trim()) newErrors.address = "Address is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

   /* ================= SUBMIT ================= */
const submitForm = async (e) => {
  e.preventDefault();
  if (!validate()) return;

  try {
    const res = await axios.post(
      "http://localhost:8000/api/v1/user",
      user
    );

    toast.success(
      res.data.message || `${user.name} added successfully`,
      {
        position: "top-center",
      }
    );

    navigate("/");
  } catch (error) {
    toast.error("Something went wrong", {
      position: "top-center",
    });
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

            {/* FORM */}
            <div className="container my-5">
                <div className="card shadow border-0">
                    <div className="card-header bg-primary text-white text-center">
                        <h4>
                            <i className="fa-solid fa-user-plus me-2"></i>
                            Add New Employee
                        </h4>
                    </div>

                    <div className="card-body">
                        <form onSubmit={submitForm}>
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
                                            name="name"
                                            placeholder="Enter full name"
                                            className="form-control"
                                            onChange={inputHandler}
                                        />
                                    </div>
                                    <small className="text-danger">{errors.name}</small>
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
                                            name="email"
                                            placeholder="example@gmail.com"
                                            className="form-control"
                                            onChange={inputHandler}
                                        />
                                    </div>
                                    <small className="text-danger">{errors.email}</small>
                                </div>

                                {/* Employee ID */}
                                <div className="col-md-4">
                                    <label>Employee ID</label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fa-solid fa-id-badge"></i>
                                        </span>
                                        <input
                                            type="text"
                                            name="employeeId"
                                            placeholder="EMP005"
                                            className="form-control"
                                            onChange={inputHandler}
                                        />
                                    </div>
                                    <small className="text-danger">{errors.employeeId}</small>
                                </div>

                                {/* Phone */}
                                <div className="col-md-4">
                                    <label>Phone</label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fa-solid fa-phone"></i>
                                        </span>
                                        <input
                                            type="text"
                                            name="phone"
                                            placeholder="9876543210"
                                            className="form-control"
                                            onChange={inputHandler}
                                        />
                                    </div>
                                    <small className="text-danger">{errors.phone}</small>
                                </div>

                                {/* Age */}
                                <div className="col-md-4">
                                    <label>Age</label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fa-solid fa-calendar"></i>
                                        </span>
                                        <input
                                            type="number"
                                            name="age"
                                            placeholder="28"
                                            className="form-control"
                                            onChange={inputHandler}
                                        />
                                    </div>
                                    <small className="text-danger">{errors.age}</small>
                                </div>

                                {/* Gender */}
                                <div className="col-md-6">
                                    <label>Gender</label>
                                    <select
                                        name="gender"
                                        className="form-select"
                                        onChange={inputHandler}
                                    >
                                        <option value="">-- Select Gender --</option>
                                        <option>Male</option>
                                        <option>Female</option>
                                        <option>Other</option>
                                    </select>
                                    <small className="text-danger">{errors.gender}</small>
                                </div>

                                {/* Department */}
                                <div className="col-md-6">
                                    <label>Department</label>
                                    <input
                                        type="text"
                                        name="department"
                                        placeholder="B.Tech IT"
                                        className="form-control"
                                        onChange={inputHandler}
                                    />
                                    <small className="text-danger">{errors.department}</small>
                                </div>

                                {/* Role */}
                                <div className="col-md-6">
                                    <label>Role</label>
                                    <input
                                        type="text"
                                        name="role"
                                        placeholder="Java Developer"
                                        className="form-control"
                                        onChange={inputHandler}
                                    />
                                    <small className="text-danger">{errors.role}</small>
                                </div>

                                {/* Salary */}
                                <div className="col-md-6">
                                    <label>Salary</label>
                                    <input
                                        type="number"
                                        name="salary"
                                        placeholder="49000"
                                        className="form-control"
                                        onChange={inputHandler}
                                    />
                                    <small className="text-danger">{errors.salary}</small>
                                </div>

                                {/* Address */}
                                <div className="col-12">
                                    <label>Address</label>
                                    <textarea
                                        name="address"
                                        placeholder="Madurai, Tamil Nadu"
                                        className="form-control"
                                        rows="3"
                                        onChange={inputHandler}
                                    />
                                    <small className="text-danger">{errors.address}</small>
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="text-center mt-4">
                                <button type="submit" className="btn btn-success me-2">
                                    <i className="fa-solid fa-save me-2"></i>
                                    Save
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

export default AddUser;
