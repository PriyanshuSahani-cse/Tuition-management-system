import { useState, useEffect } from "react";

function Students() {

  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");

    return savedStudents
      ? JSON.parse(savedStudents)
      : [
          { id: 1, name: "Rahul", class: "10th" },
          { id: 2, name: "Priya", class: "9th" },
          { id: 3, name: "Aman", class: "12th" },
        ];
  });

  useEffect(() => {
    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );
  }, [students]);

  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");


  return (
  

    <div style={{ padding: "20px" }}>
      <h1>👨‍🎓 Students</h1>
      <input
  type="text"
  placeholder="Student Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

<input
  type="text"
  placeholder="Class"
  value={studentClass}
  onChange={(e) => setStudentClass(e.target.value)}
/>
<button
  onClick={() =>
    setStudents([
      ...students,
      {
        id: students.length + 1,
        name: name,
        class: studentClass,
      },
    ])
  }
  style={{
    padding: "10px 15px",
    marginBottom: "20px",
    cursor: "pointer",
  }}
>
  + Add Student
</button>

      {students.map((student) => (
        <div
          key={student.id}
          style={{
            border: "1px solid white",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <h3>{student.name}</h3>
          <p>Class: {student.class}</p>
          <button
  onClick={() =>
    setStudents(students.filter((s) => s.id !== student.id))
  }
>
  Delete
</button>
        </div>
      ))}
    </div>
  );
}

export default Students;