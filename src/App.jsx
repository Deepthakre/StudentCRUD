import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Addstudent from "./Addstudent.jsx";
import Studentlist from "./Studentlist.jsx";
import EditStudent from "./EditStudent.jsx";
import { StudentProvider } from "./StudentContext";
import Dashboard from "./Dashboard.jsx";
import Practice from "./practiceloader.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-student" element={<Addstudent />} />
          <Route path="/student-list" element={<Studentlist />} />
          <Route path="/edit/:id" element={<EditStudent />} />
          {/* <Route path="/loader" element={<Practice/>}/> */}
        </Routes>
       {/* <ToastContainer position="top-right" autoClose={3000} /> */}
       <ToastContainer position="top-center" autoClose={3000} />
    </>
  );
}

export default App;
