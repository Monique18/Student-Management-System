import { useEffect, useState } from "react";
import api from "../api/api";

function Courses() {
  const [courses, setCourses] = useState([]);

  const [form, setForm] = useState({
    title: "",
    code: "",
  });

  const [editingId, setEditingId] = useState(null);

  const loadCourses = async () => {
    try {
      const res = await api.get("/course");
      setCourses(res.data);
    } catch (error) {
      console.error("Failed to load courses:", error);
      alert("Failed to load courses.");
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.code) {
      alert("Please enter course title and code.");
      return;
    }

    try {
      if (editingId) {
        await api.patch(`/course/${editingId}`, form);
        alert("Course updated successfully.");
      } else {
        await api.post("/course", form);
        alert("Course created successfully.");
      }

      setForm({
        title: "",
        code: "",
      });

      setEditingId(null);
      loadCourses();
    } catch (error) {
      console.error("Failed to save course:", error);

      const message =
        error.response?.data?.message || "Failed to save course.";

      alert(message);
    }
  };

  const handleEdit = (course) => {
    setEditingId(course.id);

    setForm({
      title: course.title || "",
      code: course.code || "",
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);

    setForm({
      title: "",
      code: "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }

    try {
      await api.delete(`/course/${id}`);
      alert("Course deleted successfully.");
      loadCourses();
    } catch (error) {
      console.error("Failed to delete course:", error);
      alert("Failed to delete course.");
    }
  };

  return (
    <div>
      <h1>Courses</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          placeholder="Course title"
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
        />

        <input
          placeholder="Course code"
          value={form.code}
          onChange={(e) =>
            setForm({
              ...form,
              code: e.target.value,
            })
          }
        />

        <button type="submit">
          {editingId ? "Update Course" : "Add Course"}
        </button>

        {editingId && (
          <button type="button" className="secondary" onClick={handleCancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <div className="cards">
        {courses.map((course) => (
          <div className="card" key={course.id}>
            <h3>{course.title}</h3>

            <p>
              <strong>Code:</strong> {course.code}
            </p>

            <strong>Enrolled Students:</strong>

            {course.students?.length ? (
              <ul>
                {course.students.map((student) => (
                  <li key={student.id}>
                    {student.name} - {student.email}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No students enrolled</p>
            )}

            <p>
              <strong>Assignments:</strong> {course.assignments?.length || 0}
            </p>

            <button onClick={() => handleEdit(course)}>Edit</button>

            <button className="danger" onClick={() => handleDelete(course.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;