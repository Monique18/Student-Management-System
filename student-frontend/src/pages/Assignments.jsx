import { useEffect, useState } from "react";
import api from "../api/api";

function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    title: "",
    dueDate: "",
    courseId: "",
    studentIds: [],
  });

  const [editingId, setEditingId] = useState(null);

  const loadData = async () => {
    try {
      const assignmentRes = await api.get("/assignment");
      const courseRes = await api.get("/course");
      const studentRes = await api.get("/student");

      setAssignments(assignmentRes.data);
      setCourses(courseRes.data);
      setStudents(studentRes.data);
    } catch (error) {
      console.error("Failed to load assignment data:", error);
      alert("Failed to load assignments, courses, or students.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStudentSelect = (e) => {
    const selectedStudentIds = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    setForm({
      ...form,
      studentIds: selectedStudentIds,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.dueDate || !form.courseId) {
      alert("Please enter title, due date, and select a course.");
      return;
    }

    if (form.studentIds.length === 0) {
      alert("Please select at least one student.");
      return;
    }

    const payload = {
      title: form.title,
      dueDate: form.dueDate,
      courseId: form.courseId,
      studentIds: form.studentIds,
    };

    try {
      if (editingId) {
        await api.patch(`/assignment/${editingId}`, payload);
        alert("Assignment updated successfully.");
      } else {
        await api.post("/assignment", payload);
        alert("Assignment created successfully.");
      }

      setForm({
        title: "",
        dueDate: "",
        courseId: "",
        studentIds: [],
      });

      setEditingId(null);
      loadData();
    } catch (error) {
      console.error("Failed to save assignment:", error);

      const message =
        error.response?.data?.message || "Failed to save assignment.";

      alert(message);
    }
  };

  const handleEdit = (assignment) => {
    setEditingId(assignment.id);

    setForm({
      title: assignment.title || "",
      dueDate: assignment.dueDate || "",
      courseId: assignment.course?.id || "",
      studentIds: assignment.students?.map((student) => student.id) || [],
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);

    setForm({
      title: "",
      dueDate: "",
      courseId: "",
      studentIds: [],
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this assignment?")) {
      return;
    }

    try {
      await api.delete(`/assignment/${id}`);
      alert("Assignment deleted successfully.");
      loadData();
    } catch (error) {
      console.error("Failed to delete assignment:", error);
      alert("Failed to delete assignment.");
    }
  };

  return (
    <div>
      <h1>Assignments</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          placeholder="Assignment title"
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
        />

        <input
          type="date"
          value={form.dueDate}
          onChange={(e) =>
            setForm({
              ...form,
              dueDate: e.target.value,
            })
          }
        />

        <select
          value={form.courseId}
          onChange={(e) =>
            setForm({
              ...form,
              courseId: e.target.value,
            })
          }
        >
          <option value="">Select course</option>

          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title} ({course.code})
            </option>
          ))}
        </select>

        <select
          multiple
          value={form.studentIds}
          onChange={handleStudentSelect}
        >
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name} - {student.email}
            </option>
          ))}
        </select>

        <button type="submit">
          {editingId ? "Update Assignment" : "Add Assignment"}
        </button>

        {editingId && (
          <button type="button" className="secondary" onClick={handleCancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <p className="helper-text">
        Hold Ctrl on Windows while clicking to select multiple students.
      </p>

      <div className="cards">
        {assignments.map((assignment) => (
          <div className="card" key={assignment.id}>
            <h3>{assignment.title}</h3>

            <p>
              <strong>Due date:</strong> {assignment.dueDate}
            </p>

            <p>
              <strong>Course:</strong>{" "}
              {assignment.course
                ? `${assignment.course.title} (${assignment.course.code})`
                : "No course"}
            </p>

            <strong>Assigned Students:</strong>

            {assignment.students?.length ? (
              <ul>
                {assignment.students.map((student) => (
                  <li key={student.id}>
                    {student.name} - {student.email}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No students assigned</p>
            )}

            <button onClick={() => handleEdit(assignment)}>Edit</button>

            <button
              className="danger"
              onClick={() => handleDelete(assignment.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Assignments;