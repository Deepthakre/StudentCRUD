import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "./Loader";
import "./Dashboard.css";

const API_URL = import.meta.env.VITE_API_URL;

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_URL}/students`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch students");
        }
        return res.json();
      })
      .then((data) => setStudents(data))
      .catch((err) => {
        console.error(err);
        setStudents([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const recentStudents = students.slice(-5).reverse();

  return (
    <div className="dashboard">
      {loading && <Loader fullScreen />}

      <h2 className="dashboard-title">Dashboard</h2>

      {/* Cards */}
      <div className="card-grid">
        <div className="card total">
          <h4>Total Students</h4>
          <h1>{students.length}</h1>
        </div>

        <div className="card action">
          <h4>Add New Student</h4>
          <button onClick={() => navigate("/add-student")}>
            + Add Student
          </button>
        </div>
      </div>

      {/* Recent Students */}
      <div className="recent-box">
        <h3>Recent Students</h3>

        {students.length === 0 && !loading ? (
          <p className="empty">No students found</p>
        ) : (
          <ul>
            {recentStudents.map((s) => (
              <li key={s.id}>
                <span>{s.name}</span>
                <small>{s.email || "No email"}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
