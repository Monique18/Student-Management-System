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
    const assignmentRes = await api.get("/assignment");
    const courseRes = await api.get("/course");
    const studentRes = await api.get("/student");

    setAssignments(assignmentRes.data);
    setCourses(courseRes.data);
    setStudents(studentRes.data);
  };

   useEffect(() => {
    loadData();
  }, []);

  const handleStudentSelect = (e) => {
    const selectedIds = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );

    setForm({ ...form, studentIds: selectedIds });
  };

   const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.patch(`/assignment/${editingId}`, form);
    } else {
      await api.post("/assignment", form);
    }

    setForm({
      title: "",
      dueDate: "",
      courseId: "",
      studentIds: [],
    });

     setEditingId(null);
    loadData();
  };

  const handleEdit = (assignment) => {
    setEditingId(assignment.id);

    setForm({
      title: assignment.title,
      dueDate: assignment.dueDate,
      courseId: assignment.course?.id || "",
      studentIds: assignment.students?.map((student) => student.id) || [],
    });
  };

   const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this assignment?")) return;

    await api.delete(`/assignment/${id}`);
    loadData();
  };

  return (
    <div>
      <h1>Assignments</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          placeholder="Assignment title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
 />

        <input
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
        />

        <select
          value={form.courseId}
          onChange={(e) => setForm({ ...form, courseId: e.target.value })}
        >
          <option value="">Select course</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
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
              {student.name}
            </option>
          ))}
        </select>

         <button type="submit">
          {editingId ? "Update Assignment" : "Add Assignment"}
        </button>
      </form>

      <div className="cards">
        {assignments.map((assignment) => (
          <div className="card" key={assignment.id}>
            <h3>{assignment.title}</h3>
            <p><strong>Due date:</strong> {assignment.dueDate}</p>
            <p><strong>Course:</strong> {assignment.course?.title || "No course"}</p>

 <p>
              <strong>Students:</strong>{" "}
              {assignment.students?.length
                ? assignment.students.map((s) => s.name).join(", ")
                : "No students assigned"}
            </p>

            <button onClick={() => handleEdit(assignment)}>Edit</button>
            <button className="danger" onClick={() => handleDelete(assignment.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  }

export default Assignments;