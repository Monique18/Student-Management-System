import { useEffect, useState } from "react";
import api from "../api/api";

function Enrollments() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [courseIds, setCourseIds] = useState([]);

  const loadData = async () => {
    try {
      const studentRes = await api.get("/student");
      const courseRes = await api.get("/course");

      setStudents(studentRes.data);
      setCourses(courseRes.data);
    } catch (error) {
      console.error("Failed to load enrollments data:", error);
      alert("Failed to load students or courses.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStudentChange = (e) => {
    const selectedStudentId = e.target.value;
    setStudentId(selectedStudentId);

    const selectedStudent = students.find(
      (student) => student.id === selectedStudentId
    );

    if (selectedStudent?.courses?.length) {
      setCourseIds(selectedStudent.courses.map((course) => course.id));
    } else {
      setCourseIds([]);
    }
  };

  const handleCourseSelect = (e) => {
    const selectedCourseIds = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    setCourseIds(selectedCourseIds);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!studentId) {
      alert("Please select a student.");
      return;
    }

    if (courseIds.length === 0) {
      alert("Please select at least one course.");
      return;
    }

    if (!window.confirm("Enroll this student in the selected course(s)?")) {
      return;
    }

    try {
      await api.patch(`/course/enroll/${studentId}`, {
        courseIds,
      });

      alert("Student enrolled successfully.");

      setStudentId("");
      setCourseIds([]);
      loadData();
    } catch (error) {
      console.error("Failed to enroll student:", error);

      const message =
        error.response?.data?.message || "Failed to enroll student.";

      alert(message);
    }
  };

  return (
    <div>
      <h1>Enrollments</h1>

      <form className="form" onSubmit={handleSubmit}>
        <select value={studentId} onChange={handleStudentChange}>
          <option value="">Select student</option>

          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name} - {student.email}
            </option>
          ))}
        </select>

        <select multiple value={courseIds} onChange={handleCourseSelect}>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title} ({course.code})
            </option>
          ))}
        </select>

        <button type="submit">Save Enrollment</button>
      </form>

      <p className="helper-text">
        Hold Ctrl on Windows while clicking to select multiple courses.
      </p>

      <div className="cards">
        {students.map((student) => (
          <div className="card" key={student.id}>
            <h3>{student.name}</h3>
            <p>{student.email}</p>

            <strong>Enrolled Courses:</strong>

            {student.courses?.length ? (
              <ul>
                {student.courses.map((course) => (
                  <li key={course.id}>
                    {course.title} ({course.code})
                  </li>
                ))}
              </ul>
            ) : (
              <p>No courses enrolled</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Enrollments;