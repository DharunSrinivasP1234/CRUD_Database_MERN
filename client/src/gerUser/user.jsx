import { useState, useEffect } from "react";
import "./user.css";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

const User = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
   const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [sortConfig, setSortConfig] = useState({
    key: "",
    direction: "asc",
  });

  /* ================= FETCH USERS ================= */
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/v1/users");
        setUsers(res.data.users || res.data);
      } catch (error) {
        console.error("Error while fetching data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

   const deleteUser = async () => {
    try {
      await axios.delete(
        `http://localhost:8000/api/v1/delete/user/${selectedUser._id}`
      );

      setUsers((prev) =>
        prev.filter((user) => user._id !== selectedUser._id)
      );

      toast.success(
        `Employee ${selectedUser.employeeId} deleted`,
        { position: "top-center" }
      );

      closeModal();
    } catch (error) {
      toast.error("Failed to delete employee");
    }
  };
/* ================= OPEN DELETE MODAL ================= */
  const openDeleteModal = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };
  /* ================= SORT HANDLER ================= */
  const sortData = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <i className="fa-solid fa-sort text-muted"></i>;
    }
    return sortConfig.direction === "asc" ? (
      <i className="fa-solid fa-sort-up"></i>
    ) : (
      <i className="fa-solid fa-sort-down"></i>
    );
  };

  /* ================= FILTER + SORT ================= */
  const sortedUsers = [...users].sort((a, b) => {
    if (!sortConfig.key) return 0;

    if (a[sortConfig.key] < b[sortConfig.key])
      return sortConfig.direction === "asc" ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key])
      return sortConfig.direction === "asc" ? 1 : -1;

    return 0;
  });

  const filteredUsers = sortedUsers.filter((user) =>
    Object.values(user)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  /* ================= PAGINATION ================= */
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredUsers.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="navbar navbar-dark bg-dark shadow-sm">
        <div className="container d-flex justify-content-between">
          <span className="navbar-brand fw-bold">
            <i className="fa-solid fa-users me-2"></i>
            Employee Management
          </span>

          <Link to="/add"  type="button" className="btn btn-success btn-sm">
            <i className="fa-solid fa-user-plus me-2"></i>
            Add New Employee
          </Link>
        </div>
      </nav>

      {/* ================= TABLE SECTION ================= */}
      <div className="container mt-4">
        <div className="card shadow">
          <div className="card-body">
            {/* TOP CONTROLS */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="d-flex align-items-center gap-2">
                <span>Show</span>
                <select
                  className="form-select form-select-sm w-auto"
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
                <span>entries</span>
              </div>

              <input
                type="text"
                className="form-control form-control-sm w-25"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* LOADER / TABLE */}
            {loading ? (
              <div className="d-flex justify-content-center py-5">
                <div className="spinner-border text-primary"></div>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered table-hover align-middle text-center">
                  <thead className="table-dark">
                    <tr>
                      <th className="text-center align-middle">S.No</th>
                      <th className="text-center align-middle">Emp ID</th>

                      <th
                        className="text-center align-middle sortable"
                        onClick={() => sortData("name")}
                      >
                        <span className="d-inline-flex align-items-center gap-1">
                          Name {renderSortIcon("name")}
                        </span>
                      </th>

                      <th className="text-center align-middle">Email</th>
                      <th className="text-center align-middle">Phone</th>
                      <th className="text-center align-middle">Address</th>
                      <th className="text-center align-middle">Role</th>
                      

                      <th
                        className="text-center align-middle sortable"
                        onClick={() => sortData("salary")}
                      >
                        <span className="d-inline-flex align-items-center gap-1">
                          Salary {renderSortIcon("salary")}
                        </span>
                      </th>

                      <th
                        className="text-center align-middle sortable"
                        onClick={() => sortData("joiningDate")}
                      >
                        <span className="d-inline-flex align-items-center gap-1">
                          Joining {renderSortIcon("joiningDate")}
                        </span>
                      </th>

                      <th className="text-center align-middle">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentRows.length > 0 ? (
                      currentRows.map((user, index) => (
                        <tr key={user._id || index}>
                          <td>{indexOfFirstRow + index + 1}</td>
                          <td>{user.employeeId}</td>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.phone}</td>
                          <td>{user.address}</td>
                          <td>{user.role}</td>
                          <td>₹{user.salary}</td>
                          <td>
                            {new Date(user.joiningDate).toLocaleDateString()}
                          </td>
                          <td>
                            <div className="d-flex justify-content-center gap-2">
                              <Link to={`/view/`+user._id} type="button" className="btn btn-sm btn-outline-info">
                                <i className="fa-solid fa-eye"></i>
                              </Link>
                              <Link to={`/update/`+user._id} type="button" className="btn btn-sm btn-outline-primary">
                                <i className="fa-solid fa-pen-to-square"></i>
                              </Link>
                              <button type="button" className="btn btn-sm btn-outline-danger"  onClick={() => openDeleteModal(user)}>
                                <i className="fa-solid fa-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="10">No records found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
{showModal && (
        <div className="modal fade show d-block" style={{ background: "#00000080" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-danger text-white">
                <h5 className="modal-title">
                  <i className="fa-solid fa-triangle-exclamation me-2"></i>
                  Confirm Delete
                </h5>
                <button className="btn-close" onClick={closeModal}></button>
              </div>

              <div className="modal-body text-center">
                <p>
                  Are you sure you want to delete
                  <strong> {selectedUser?.name}</strong>?
                </p>
                <p className="text-muted">
                  Employee ID: <strong>{selectedUser?.employeeId}</strong>
                </p>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={deleteUser}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
            {/* PAGINATION */}
            <div className="d-flex justify-content-between align-items-center">
              <small className="text-muted">
                Showing {indexOfFirstRow + 1} to{" "}
                {Math.min(indexOfLastRow, filteredUsers.length)} of{" "}
                {filteredUsers.length} entries
              </small>

              <div className="btn-group">
                <button
                  className="btn btn-sm btn-outline-secondary"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    className={`btn btn-sm ${
                      currentPage === i + 1
                        ? "btn-dark"
                        : "btn-outline-secondary"
                    }`}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  className="btn btn-sm btn-outline-secondary"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-dark text-light mt-4 py-3">
        <div className="container d-flex justify-content-between">
          <small>© 2026 Employee System</small>
          <div className="d-flex gap-3">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-linkedin"></i>
            <i className="fa-brands fa-github"></i>
          </div>
        </div>
      </footer>
    </>
  );
};

export default User;
