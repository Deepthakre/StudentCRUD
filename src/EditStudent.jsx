import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "./Edit.css";

const API_URL = import.meta.env.VITE_API_URL;

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();

  const numericId = Number(id);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 👉 Case 1: data came from navigation state (fastest)
    if (state?.name && state?.email) {
      setName(state.name);
      setEmail(state.email);
      setLoading(false);
      return;
    }

    // 👉 Case 2: direct URL open / page refresh
    if (!numericId) {
      setLoading(false);
      return;
    }

    fetch(`${API_URL}/students/${numericId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch student");
        }
        return res.json();
      })
      .then((data) => {
        setName(data.name);
        setEmail(data.email);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, [numericId, state]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/students/${numericId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: numericId,
          name,
          email,
        }),
      });

      if (!res.ok) {
        throw new Error("Update failed");
      }

      navigate("/student-list");
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Edit Student</h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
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
        )}
      </div>
    </div>
  );
}

export default EditStudent;
