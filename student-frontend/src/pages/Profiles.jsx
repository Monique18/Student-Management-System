import { useEffect, useState } from "react";
import api from "../api/api";

function Profiles() {
  const [profiles, setProfiles] = useState([]);
  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    bio: "",
    avatarUrl: "",
    studentId: "",
  });

  const [editingId, setEditingId] = useState(null);

   const loadData = async () => {
    const profileRes = await api.get("/profile");
    const studentRes = await api.get("/student");

    setProfiles(profileRes.data);
    setStudents(studentRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

     if (editingId) {
      await api.patch(`/profile/${editingId}`, form);
    } else {
      await api.post("/profile", form);
    }

    setForm({
      bio: "",
      avatarUrl: "",
      studentId: "",
    });

    setEditingId(null);
    loadData();
  };

  const handleEdit = (profile) => {
    setEditingId(profile.id);

    setForm({
      bio: profile.bio || "",
      avatarUrl: profile.avatarUrl || "",
      studentId: profile.student?.id || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this profile?")) return;

     await api.delete(`/profile/${id}`);
    loadData();
  };

  return (
    <div>
      <h1>Profiles</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          placeholder="Bio"
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />

         <input
          placeholder="Avatar URL"
          value={form.avatarUrl}
          onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
        />

        <select
          value={form.studentId}
          onChange={(e) => setForm({ ...form, studentId: e.target.value })}
        >
          <option value="">Select student</option>
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>

            ))}
        </select>

        <button type="submit">
          {editingId ? "Update Profile" : "Add Profile"}
        </button>
      </form>

      <div className="cards">
        {profiles.map((profile) => (
          <div className="card" key={profile.id}>
            <h3>{profile.student?.name || "No student linked"}</h3>
            <p><strong>Bio:</strong> {profile.bio}</p>
            <p><strong>Avatar:</strong> {profile.avatarUrl}</p>

             <button onClick={() => handleEdit(profile)}>Edit</button>
            <button className="danger" onClick={() => handleDelete(profile.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profiles;