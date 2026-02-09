import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "20px", backgroundColor: "#333" }}>
    <Link to="/dashboard" style={{ color: "white", marginRight: "20px" }}>
        Dashboard
      </Link>
      <Link to="/add-student" style={{ color: "white", marginRight: "20px" }}>
        Add Student
      </Link>
      <Link to="/student-list" style={{ color: "white", marginRight: "20px" }}>
        Student List
      </Link>
      <Link to="/edit/:id" style={{ color: "white" ,marginRight: "20px"}}>
        Edit List
      </Link>
      {/* <Link to="/loader" style={{ color: "white" }}>
        Loader work
      </Link> */}
    </nav>
  );
}

export default Navbar;
