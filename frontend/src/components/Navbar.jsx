import React from "react";

const Navbar = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="navbar">
      <h2 className="logo">Faculty Workload System</h2>
      <div className="nav-links">
        <button
          className={currentPage === "Home" ? "active" : ""}
          onClick={() => setCurrentPage("Home")}
        >
          Home
        </button>
        <button
          className={currentPage === "Faculty" ? "active" : ""}
          onClick={() => setCurrentPage("Faculty")}
        >
          Faculty
        </button>
        <button
          className={currentPage === "Timetable" ? "active" : ""}
          onClick={() => setCurrentPage("Timetable")}
        >
          Timetable
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
