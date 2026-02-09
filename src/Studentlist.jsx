import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./spinner.css";
import "./StudentList.css";

const API_URL = import.meta.env.VITE_API_URL;

function StudentList() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // GET students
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
        toast.error("Failed to load students");
        setStudents([]);
      })
      .finally(() => setLoading(false));
  }, []);

  // DELETE student
  const deleteStudent = async (student) => {
    const confirmDelete = window.confirm(
      `Delete ${student.name}? This action cannot be undone.`
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`${API_URL}/students/${student.id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Delete failed");
      }

      setStudents((prev) => prev.filter((s) => s.id !== student.id));
      toast.success("Student deleted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete student");
    }
  };

  return (
    <div className="page-wrapper">
      <h2>Student List</h2>

      {/* Loader */}
      {loading && (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      )}

      {/* Table */}
      {!loading && students.length > 0 && (
        <table className="student-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>
                  <button
                    className="btn edit"
                    onClick={() =>
                      navigate(`/edit/${student.id}`, {
                        state: student,
                      })
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="btn delete"
                    onClick={() => deleteStudent(student)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* No data */}
      {!loading && students.length === 0 && (
        <p className="no-data">🚫 Data not found</p>
      )}
    </div>
  );
}

export default StudentList;
