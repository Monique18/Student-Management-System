import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Students from "./pages/Students";
import Profiles from "./pages/Profiles";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import Enrollments from "./pages/Enrollments";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <h2>Student Management System</h2>
        <div>
          <Link to="/">Students</Link>
          <Link to="/profiles">Profiles</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/assignments">Assignments</Link>
          <Link to="/enrollments">Enrollments</Link>
        </div>
      </nav>

       <main className="container">
        <Routes>
          <Route path="/" element={<Students />} />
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