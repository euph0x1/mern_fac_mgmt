import React, { useState } from "react";

const TimetableForm = ({ facultyList, addTimetableEntry }) => {
  const [faculty, setFaculty] = useState("");
  const [subject, setSubject] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!faculty || !subject || !day || !time) return;
    addTimetableEntry({ faculty, subject, day, time });
    setFaculty("");
    setSubject("");
    setDay("");
    setTime("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add Timetable Entry</h3>
      <select value={faculty} onChange={(e) => setFaculty(e.target.value)}>
        <option value="">Select Faculty</option>
        {facultyList.map((f, i) => (
          <option key={i} value={f.name}>
            {f.name}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />
      <input
        type="text"
        placeholder="Day (e.g., Monday)"
        value={day}
        onChange={(e) => setDay(e.target.value)}
      />
      <input
        type="text"
        placeholder="Time (e.g., 10:00-11:00)"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default TimetableForm;
