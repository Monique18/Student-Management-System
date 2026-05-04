import { useEffect, useState } from "react";
import api from "../api/api";

function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editingId, setEditingId] = useState(null);

  const loadStudents = async () => {
    const res = await api.get("/student");
    setStudents(res.data);
  };

   useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.patch(`/student/${editingId}`, form);
      setEditingId(null);
    } else {
      await api.post("/student", form);
    }

      setForm({ name: "", email: "" });
    loadStudents();
  };

   const handleEdit = (student) => {
    setEditingId(student.id);
    setForm({
      name: student.name,
      email: student.email,
    });
  };

    const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this student?");
    if (!confirmDelete) return;

    await api.delete(`/student/${id}`);
    loadStudents();
  };

   return (
    <div>
      <h1>Students</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Student name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

         <input
          placeholder="Student email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <button type="submit">
          {editingId ? "Update Student" : "Add Student"}
        </button>
      </form>

       <div className="cards">
        {students.map((student) => (
          <div className="card" key={student.id}>
            <h3>{student.name}</h3>
            <p>{student.email}</p>

            {student.profile && (
              <p>
                <strong>Profile:</strong> {student.profile.bio}
              </p>
            )}

            <button onClick={() => handleEdit(student)}>Edit</button>
            <button className="danger" onClick={() => handleDelete(student.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Students;
