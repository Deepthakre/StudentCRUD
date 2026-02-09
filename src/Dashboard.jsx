import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "./Loader";
import "./Dashboard.css";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);

    fetch("http://localhost:5000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .finally(() => setLoading(false));
  }, []);

  const recentStudents = students.slice(-5).reverse();

  return (
    <div className="dashboard">
      {loading && <Loader fullScreen />}

      <h2 className="dashboard-title">Dashboard</h2>

      {/*  Cards */}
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

      {/*  Recent Students */}
      <div className="recent-box">
        <h3>Recent Students</h3>

        {recentStudents.length === 0 ? (
          <p className="empty">No students found</p>
        ) : (
          <ul>
            {recentStudents.map((s) => (
              <li key={s.id}>
                <span>{s.name}</span>
                <small>{s.email}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
