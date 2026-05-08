import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="landing-page">
      <div className="landing-card">
        <h1>Student Management System</h1>
        <p>
          Manage students, profiles, courses, assignments, and enrollments in one place.
        </p>

        <div className="landing-actions">
          <Link to="/register" className="landing-btn primary">
           Register
          </Link>

          <Link to="/login" className="landing-btn secondary">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Landing;