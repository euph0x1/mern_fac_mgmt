import React, { useEffect, useState } from "react";

function FacultyList() {
  const [faculties, setFaculties] = useState([]);
  const [form, setForm] = useState({ name: "", department: "", workload: "" });

  // Fetch all faculties
  const fetchFaculties = async () => {
    const res = await fetch("http://localhost:5000/api/faculties");
    const data = await res.json();
    setFaculties(data);
  };

  useEffect(() => {
    fetchFaculties();
  }, []);

  // Add or update faculty
  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/faculties", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", department: "", workload: "" });
    fetchFaculties();
  };

  // Delete faculty
  const deleteFaculty = async (id) => {
    await fetch(`http://localhost:5000/api/faculties/${id}`, { method: "DELETE" });
    fetchFaculties();
  };

  return (
    <div className="faculty-list">
      <h2>Faculty Management</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Department"
          value={form.department}
          onChange={(e) => setForm({ ...form, department: e.target.value })}
        />
        <input
          placeholder="Workload"
          value={form.workload}
          onChange={(e) => setForm({ ...form, workload: e.target.value })}
        />
        <button type="submit">Add Faculty</button>
      </form>

      <ul>
        {faculties.map((f) => (
          <li key={f._id}>
            {f.name} - {f.department} - {f.workload} hrs
            <button onClick={() => deleteFaculty(f._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FacultyList;
