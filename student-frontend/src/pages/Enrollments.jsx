import { useEffect, useState } from "react";
import api from "../api/api";

function Enrollments() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [courseIds, setCourseIds] = useState([]);

  const loadData = async () => {
    const studentRes = await api.get("/student");
    const courseRes = await api.get("/course");

    setStudents(studentRes.data);
    setCourses(courseRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCourseSelect = (e) => {
    const selectedIds = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    setCourseIds(selectedIds);
  };

   const handleStudentChange = (e) => {
    const selectedStudentId = e.target.value;
    setStudentId(selectedStudentId);

    const selectedStudent = students.find((s) => s.id === selectedStudentId);

    if (selectedStudent?.courses) {
      setCourseIds(selectedStudent.courses.map((course) => course.id));
    } else {
      setCourseIds([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!studentId) {
      alert("Please select a student");
      return;
    }

    if (!window.confirm("Update this student's course enrollments?")) return;

    await api.patch(`/student/${studentId}`, {
      courseIds,
    });

     alert("Enrollment updated successfully");

    setStudentId("");
    setCourseIds([]);
    loadData();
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

