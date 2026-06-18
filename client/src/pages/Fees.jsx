import { useState, useEffect } from "react";

function Fees() {
  const [studentName, setStudentName] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const [fees, setFees] = useState([]);

  useEffect(() => {
    const savedFees = JSON.parse(
      localStorage.getItem("fees") || "[]"
    );

    setFees(savedFees);
  }, []);

  const addFee = () => {
    if (!studentName || !amount) {
      alert("Please fill all fields");
      return;
    }

    const savedFees = JSON.parse(
      localStorage.getItem("fees") || "[]"
    );

    const newFee = {
      studentName,
      amount,
      date: new Date().toLocaleDateString(),
    };

    const updatedFees = [
      ...savedFees,
      newFee,
    ];

    localStorage.setItem(
      "fees",
      JSON.stringify(updatedFees)
    );

    setFees(updatedFees);

    alert("Fee Added Successfully");

    setStudentName("");
    setAmount("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>💰 Fees Management</h1>

      <input
        type="text"
        placeholder="Student Name"
        value={studentName}
        onChange={(e) =>
          setStudentName(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) =>
          setAmount(e.target.value)
        }
        style={{ marginLeft: "10px" }}
      />

      <button
        onClick={addFee}
        style={{ marginLeft: "10px" }}
      >
        Save Fee
      </button>

      <hr />

      <h2>Fee History</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          marginTop: "20px",
          width: "100%",
        }}
      >
        <thead>
          <tr>
            <th>Student</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {fees.map((fee, index) => (
            <tr key={index}>
              <td>{fee.studentName}</td>
              <td>₹{fee.amount}</td>
              <td>{fee.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Fees;