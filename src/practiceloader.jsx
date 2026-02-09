import { useEffect, useState } from "react";
import "./spinner.css"
function Practice() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 🔹 GET API call
  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then(res => res.json())
      .then(data => {
        setStudents(data);
        setLoading(false); // ✅ data aa gaya
      });
  }, []);

  return (
    <div>
      <h2>Students</h2>

      {/* 🔄 Spinner And this are code come from spinner.css file */}
      {loading && (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      )}

      {/* 📋 Data */}
      {!loading && (
        <ul>
          {students.map(student => (
            <li key={student.id}>
              {student.name} - {student.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Practice;
