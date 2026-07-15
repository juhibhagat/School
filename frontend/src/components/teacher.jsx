import React from "react";

function Dashboard() {
  return (
    <div className="container-fluid">
      <div className="row">

        {/* Sidebar */}
        <div className="col-md-2 bg-dark text-white min-vh-100 p-3">
          <h3 className="text-center mb-4">School ERP</h3>

          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">🏠 Dashboard</a>
            </li>

            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">👨‍🏫 Teachers</a>
            </li>

            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">👨‍🎓 Students</a>
            </li>

            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">🏫 Classes</a>
            </li>

            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">📚 Subjects</a>
            </li>

            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">📅 Attendance</a>
            </li>

            <li className="nav-item mb-2">
              <a href="#" className="nav-link text-white">⚙️ Settings</a>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="col-md-10 bg-light">

          {/* Navbar */}
          <nav className="navbar navbar-light bg-white shadow-sm px-4">
            <h4>Dashboard</h4>

            <div className="d-flex align-items-center">
              <input
                type="text"
                className="form-control me-3"
                placeholder="Search..."
              />

              <button className="btn btn-primary">
                Admin
              </button>
            </div>
          </nav>

          <div className="container mt-4">

            {/* Cards */}
            <div className="row">

              <div className="col-md-3 mb-4">
                <div className="card shadow border-0">
                  <div className="card-body text-center">
                    <h5>Total Teachers</h5>
                    <h2 className="text-primary">50</h2>
                  </div>
                </div>
              </div>

              <div className="col-md-3 mb-4">
                <div className="card shadow border-0">
                  <div className="card-body text-center">
                    <h5>Total Students</h5>
                    <h2 className="text-success">1200</h2>
                  </div>
                </div>
              </div>

              <div className="col-md-3 mb-4">
                <div className="card shadow border-0">
                  <div className="card-body text-center">
                    <h5>Total Classes</h5>
                    <h2 className="text-warning">25</h2>
                  </div>
                </div>
              </div>

              <div className="col-md-3 mb-4">
                <div className="card shadow border-0">
                  <div className="card-body text-center">
                    <h5>Active Teachers</h5>
                    <h2 className="text-danger">45</h2>
                  </div>
                </div>
              </div>

            </div>

            {/* Table */}
            <div className="card shadow border-0">
              <div className="card-header bg-primary text-white">
                Recent Teachers
              </div>

              <div className="card-body">

                <table className="table table-bordered table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>Teacher ID</th>
                      <th>Name</th>
                      <th>Department</th>
                      <th>Phone</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>T001</td>
                      <td>Rahul Sharma</td>
                      <td>Computer</td>
                      <td>9876543210</td>
                      <td>
                        <span className="badge bg-success">
                          Active
                        </span>
                      </td>
                    </tr>

                    <tr>
                      <td>T002</td>
                      <td>Priya Singh</td>
                      <td>Science</td>
                      <td>9876543200</td>
                      <td>
                        <span className="badge bg-danger">
                          Inactive
                        </span>
                      </td>
                    </tr>

                  </tbody>

                </table>

              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;