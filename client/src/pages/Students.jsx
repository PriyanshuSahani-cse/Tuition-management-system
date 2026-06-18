import { useState, useEffect } from "react";

function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editClass, setEditClass] = useState("");

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const savedStudents = JSON.parse(
      localStorage.getItem("students") || "[]"
    );

    setStudents(savedStudents);
  }, []);

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );
  };

  const startEdit = (student) => {
    setEditId(student.id);
    setEditName(student.name);
    setEditClass(student.class);
  };

  const updateStudent = () => {
    const updatedStudents = students.map((student) =>
      student.id === editId
        ? {
            ...student,
            name: editName,
            class: editClass,
          }
        : student
    );

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    setEditId(null);
    setEditName("");
    setEditClass("");
  };

  const addStudent = () => {
    if (!name || !studentClass) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      class: studentClass,
    };

    const updatedStudents = [
      ...students,
      newStudent,
    ];

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    setName("");
    setStudentClass("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>👨‍🎓 Students</h1>

      <input
        type="text"
        placeholder="🔍 Search Student"
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
        style={{
          marginBottom: "20px",
          padding: "8px",
          width: "250px",
        }}
      />

      <br />
      <br />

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
        onChange={(e) =>
          setStudentClass(e.target.value)
        }
        style={{ marginLeft: "10px" }}
      />

      <button
        onClick={addStudent}
        style={{ marginLeft: "10px" }}
      >
        Add Student
      </button>

      <hr />

      {editId && (
        <div
          style={{
            marginBottom: "20px",
            padding: "10px",
            border: "1px solid gray",
          }}
        >
          <h3>Edit Student</h3>

          <input
            value={editName}
            onChange={(e) =>
              setEditName(e.target.value)
            }
            placeholder="Name"
          />

          <input
            value={editClass}
            onChange={(e) =>
              setEditClass(e.target.value)
            }
            placeholder="Class"
            style={{ marginLeft: "10px" }}
          />

          <button
            onClick={updateStudent}
            style={{ marginLeft: "10px" }}
          >
            Update
          </button>
        </div>
      )}

      {students
        .filter((student) =>
          student.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        )
        .map((student) => (
          <div
            key={student.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{student.name}</h3>

            <p>Class: {student.class}</p>

            <button
              onClick={() =>
                startEdit(student)
              }
            >
              Edit
            </button>

            <button
              onClick={() =>
                deleteStudent(student.id)
              }
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </div>
        ))}
    </div>
  );
}

export default Students;