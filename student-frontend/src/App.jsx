import { BrowserRouter, Link, Route, Routes, useNavigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Students from "./pages/Students";
import Profiles from "./pages/Profiles";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import Enrollments from "./pages/Enrollments";
import "./index.css";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2>Student Management System</h2>

      {token && (
        <>
          <Link to="/students">Students</Link>
          <Link to="/profiles">Profiles</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/assignments">Assignments</Link>
          <Link to="/enrollments">Enrollments</Link>

          <span className="user-role">
            Logged in as: {user?.role}
          </span>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </>
      )}

      {!token && (
        <>
          <Link to="/">Home</Link>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </>
      )}
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route path="/students" element={<Students />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/enrollments" element={<Enrollments />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;