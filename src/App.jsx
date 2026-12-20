
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [success, setSuccess] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");

  // Fetch employees from API
  useEffect(() => {
    const controller = new AbortController();

    async function fetchEmployees() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch employees.");
        }

        const data = await response.json();
        setEmployees(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchEmployees();

    return () => controller.abort();
  }, []);

  // Add new employee
  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !username.trim()) {
      setSuccess("");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      username: username.trim(),
    };

    setEmployees((previousEmployees) => [
      ...previousEmployees,
      newEmployee,
    ]);

    setName("");
    setEmail("");
    setUsername("");
    setSuccess("Employee added successfully!");
  }

  // Search employees
  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    return (
      employee.name.toLowerCase().includes(searchText) ||
      employee.email.toLowerCase().includes(searchText) ||
      employee.username.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Employee Management</h1>
          <p>Manage and search your employees easily.</p>
        </div>
        <span className="header-badge">React Dashboard</span>
      </header>

      <main className="container">
        <section className="stats">
          <div className="stat-card">
            <span>Total Employees</span>
            <h2>{employees.length}</h2>
          </div>

          <div className="stat-card">
            <span>Search Results</span>
            <h2>{filteredEmployees.length}</h2>
          </div>
        </section>

        <section className="form-card">
          <h2>Add New Employee</h2>
          <p className="section-description">
            Enter employee information below.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="add-button">
              + Add Employee
            </button>
          </form>

          {success && <p className="success-message">{success}</p>}
        </section>

        <section className="employee-section">
          <div className="section-heading">
            <div>
              <h2>Employee Directory</h2>
              <p className="section-description">
                View and search all employees.
              </p>
            </div>
          </div>

          <input
            type="search"
            className="search-input"
            placeholder="Search by name, email or username..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading && (
            <div className="message">
              <div className="loader"></div>
              <p>Loading employees...</p>
            </div>
          )}

          {error && !loading && (
            <div className="error-message">
              <h3>Something went wrong!</h3>
              <p>{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="retry-button"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && employees.length === 0 && (
            <div className="message">
              <h3>No employees available</h3>
              <p>Add an employee using the form above.</p>
            </div>
          )}

          {!loading && !error && employees.length > 0 &&
            filteredEmployees.length === 0 && (
              <div className="message">
                <h3>No employees found</h3>
                <p>Try searching with another name or email.</p>
              </div>
            )}

          {!loading && !error && filteredEmployees.length > 0 && (
            <div className="employee-grid">
              {filteredEmployees.map((employee) => (
                <div className="employee-card" key={employee.id}>
                  <div className="employee-avatar">
                    {employee.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="employee-info">
                    <h3>{employee.name}</h3>
                    <p>@{employee.username}</p>
                    <a href={`mailto:${employee.email}`}>
                      {employee.email}
                    </a>
                  </div>

                  <span className="employee-status">Active</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        Employee Management Dashboard | Built with React
      </footer>
    </div>
  );
}

export default App;
