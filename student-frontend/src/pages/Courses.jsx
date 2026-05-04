import { useEffect, useState } from "react";
import api from "../api/api";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [editingId, setEditingId] = useState(null);

  const loadCourses = async () => {
    const res = await api.get("/course");
    setCourses(res.data);
  };

  useEffect(() => {
    loadCourses();
  }, []);
 
   const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.patch(`/course/${editingId}`, form);
      setEditingId(null);
    } else {
      await api.post("/course", form);
    }

     setForm({ title: "", description: "" });
    loadCourses();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    await api.delete(`/course/${id}`);
    loadCourses();
  };

   return (
    <div>
      <h1>Courses</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Course title"
          value={form.title}

             onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Course description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

         <button>{editingId ? "Update Course" : "Add Course"}</button>
      </form>

      <div className="cards">
        {courses.map((course) => (
          <div className="card" key={course.id}>
            <h3>{course.title}</h3>
            <p>{course.description}</p>

             {course.assignments?.length > 0 && (
              <div>
                <strong>Assignments:</strong>
                <ul>
                  {course.assignments.map((a) => (
                    <li key={a.id}>{a.title}</li>
                  ))}
                </ul>
              </div>
            )}

             <button onClick={() => {
              setEditingId(course.id);
              setForm({
                title: course.title,
                description: course.description,
              });
            }}>
              Edit
            </button>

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
