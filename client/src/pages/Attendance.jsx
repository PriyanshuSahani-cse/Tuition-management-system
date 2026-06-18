import { useState, useEffect } from "react";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  useEffect(() => {

    const savedStudents = JSON.parse(
      localStorage.getItem("students") || "[]"
    );
const savedAttendance = JSON.parse(
  localStorage.getItem("attendance") || "[]"
);

setAttendanceRecords(savedAttendance);
    setStudents(savedStudents);
  }, []);

  const markAttendance = (
    student,
    status
  ) => {
    const attendance = JSON.parse(
      localStorage.getItem("attendance") || "[]"
    );

    attendance.push({
      studentId: student.id,
      studentName: student.name,
      status,
      date: new Date().toLocaleDateString(),
    });

    localStorage.setItem(
      "attendance",
      JSON.stringify(attendance)
    );

    alert("Attendance Saved");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📅 Attendance</h1>

      {students.map((student) => (
        <div key={student.id}>
          <h3>{student.name}</h3>
<hr />


          <button
            onClick={() =>
              markAttendance(
                student,
                "Present"
              )
            }
          >
            Present
          </button>

          <button
            onClick={() =>
              markAttendance(
                student,
                "Absent"
              )
            }
          >
            Absent
          </button>
        </div>
      ))}
      <h2>Attendance History</h2>

<table
  border="1"
  cellPadding="10"
  style={{
    marginTop: "20px",
    borderCollapse: "collapse",
  }}
>
  <thead>
    <tr>
      <th>Student</th>
      <th>Status</th>
      <th>Date</th>
    </tr>
  </thead>

  <tbody>
    {attendanceRecords.map((record, index) => (
      <tr key={index}>
        <td>{record.studentName}</td>
        <td>{record.status}</td>
        <td>{record.date}</td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
  );
}

export default Attendance;