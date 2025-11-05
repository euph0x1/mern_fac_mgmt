import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import FacultyList from "./pages/FacultyList";
import TimetablePage from "./pages/TimetablePage";

function App() {
  const [currentPage, setCurrentPage] = useState("Home");
  const [facultyList, setFacultyList] = useState([]);
  const [timetable, setTimetable] = useState([]);

  // Add faculty
  const addFaculty = (faculty) => {
    setFacultyList([...facultyList, faculty]);
  };

  // Add timetable entry
  const addTimetableEntry = (entry) => {
    setTimetable([...timetable, entry]);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "Faculty":
        return <FacultyList facultyList={facultyList} addFaculty={addFaculty} />;
      case "Timetable":
        return (
          <TimetablePage
            timetable={timetable}
            facultyList={facultyList}
            addTimetableEntry={addTimetableEntry}
          />
        );
      default:
        return <Home />;
    }
  };

  return (
    <div className="app-container">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;
