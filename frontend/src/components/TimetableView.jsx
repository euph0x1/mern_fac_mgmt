import React from "react";

const TimetableView = ({ timetable }) => {
  return (
    <div className="timetable-view">
      <h3>Timetable Overview</h3>
      {timetable.length === 0 ? (
        <p>No timetable entries added yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Faculty</th>
              <th>Subject</th>
              <th>Day</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((entry, i) => (
              <tr key={i}>
                <td>{entry.faculty}</td>
                <td>{entry.subject}</td>
                <td>{entry.day}</td>
                <td>{entry.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TimetableView;
