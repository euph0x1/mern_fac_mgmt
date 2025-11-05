import React, { useState } from "react";

const FacultyForm = ({ addFaculty }) => {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [workload, setWorkload] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !department || !workload) return;
    addFaculty({ name, department, workload });
    setName("");
    setDepartment("");
    setWorkload("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add Faculty</h3>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />
      <input
        type="number"
        placeholder="Workload (hours)"
        value={workload}
        onChange={(e) => setWorkload(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default FacultyForm;
