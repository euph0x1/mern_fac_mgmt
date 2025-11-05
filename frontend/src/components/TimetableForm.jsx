import React, { useEffect, useState } from "react";

const TimetableForm = ({ facultyList, addTimetableEntry }) => {
  const [faculty, setFaculty] = useState("");
  const [subject, setSubject] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [fetchedFaculties, setFetchedFaculties] = useState([]);

  // Ensure dropdown shows up-to-date faculties even if parent doesn't pass them
  useEffect(() => {
    const shouldFetch = !facultyList || facultyList.length === 0;
    if (!shouldFetch) return;
    const load = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/faculties");
        const data = await res.json();
        setFetchedFaculties(Array.isArray(data) ? data : []);
      } catch (e) {
        setFetchedFaculties([]);
      }
    };
    load();
  }, [facultyList]);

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
        {(facultyList && facultyList.length > 0 ? facultyList : fetchedFaculties).map((f, i) => (
          <option key={f._id || i} value={f.name}>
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
