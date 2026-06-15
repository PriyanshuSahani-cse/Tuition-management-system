 import { useState } from "react";

function Attendance() {
   
const [students, setStudents] = useState([
  { id: 1, name: "Rahul", status: "Present" },
  { id: 2, name: "Priya", status: "Present" },
  { id: 3, name: "Aman", status: "Absent" },
]);
  return (
    <div style={{ padding: "20px" }}>
      <h1>📋 Attendance</h1>

      {students.map((student) => (
  <div
    key={student.id}
    style={{
      border: "1px solid white",
      padding: "15px",
      marginTop: "10px",
      borderRadius: "8px",
    }}
  >
    <h3>{student.name}</h3>
    <p>Status: {student.status}</p>

    <button
      onClick={() =>
        setStudents(
          students.map((s) =>
            s.id === student.id
              ? {
                  ...s,
                  status:
                    s.status === "Present"
                      ? "Absent"
                      : "Present",
                }
              : s
          )
        )
      }
    >
      Toggle Status
    </button>
  </div>
))}
    </div>
  );
}

export default Attendance;