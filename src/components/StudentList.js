import React from "react";

function StudentList({ students, toggleAttendance, deleteStudent }) {
  return (
    <ul>
      {students.map((student, index) => (
        <li key={index}>
          {student.name} -
          <span style={{ color: student.present ? "green" : "red" }}>
            {student.present ? " Present" : " Absent"}
          </span>
          <button onClick={() => toggleAttendance(index)}>Toggle</button>
          <button onClick={() => deleteStudent(index)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default StudentList;
