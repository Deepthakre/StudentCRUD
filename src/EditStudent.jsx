import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "./Edit.css";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const numericId = Number(id);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (state) {
      setName(state.name);
      setEmail(state.email);
      return;
    }
    if (!numericId) return;
    
    setLoading(true);
    fetch(`http://localhost:5000/students/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        setEmail(data.email);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id, state]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    await fetch(`http://localhost:5000/students/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, name, email }),
    });

    setLoading(false);
    navigate("/student-list");
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Edit Student</h2>

        <form onSubmit={handleUpdate}>
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Student"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditStudent;
