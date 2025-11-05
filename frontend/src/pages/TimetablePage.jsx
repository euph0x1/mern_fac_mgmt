import React from "react";
import TimetableForm from "../components/TimetableForm";
import TimetableView from "../components/TimetableView";

const TimetablePage = ({ timetable, facultyList, addTimetableEntry }) => {
  return (
    <div className="page">
      <TimetableForm
        facultyList={facultyList}
        addTimetableEntry={addTimetableEntry}
      />
      <TimetableView timetable={timetable} />
    </div>
  );
};

export default TimetablePage;
