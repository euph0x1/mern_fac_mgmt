import React from "react";

const WorkloadSummary = ({ facultyList }) => {
  return (
    <div className="summary">
      <h3>Faculty Workload Summary</h3>
      {facultyList.length === 0 ? (
        <p>No faculty added yet.</p>
      ) : (
        <ul>
          {facultyList.map((f, i) => (
            <li key={i}>
              <strong>{f.name}</strong> ({f.department}) – {f.workload} hrs/week
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WorkloadSummary;
