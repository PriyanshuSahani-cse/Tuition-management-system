import { useState } from "react";

function Fees() {
  const [fees, setFees] = useState([
    { id: 1, name: "Rahul", amount: 5000 },
    { id: 2, name: "Priya", amount: 4500 },
    { id: 3, name: "Aman", amount: 3000 },
  ]);

  const [studentName, setStudentName] = useState("");
  const [amount, setAmount] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h1>💰 Fees Management</h1>

      <input
        type="text"
        placeholder="Student Name"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
        style={{
          padding: "8px",
          marginRight: "10px",
        }}
      />

      <input
        type="number"
        placeholder="Fee Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{
          padding: "8px",
          marginRight: "10px",
        }}
      />

      <button
        onClick={() => {
          setFees([
            ...fees,
            {
              id: fees.length + 1,
              name: studentName,
              amount: amount,
            },
          ]);

          setStudentName("");
          setAmount("");
        }}
        style={{
          padding: "8px 15px",
          cursor: "pointer",
        }}
      >
        Add Fee
      </button>

      {fees.map((fee) => (
        <div
          key={fee.id}
          style={{
            border: "1px solid white",
            padding: "15px",
            marginTop: "15px",
            borderRadius: "8px",
          }}
        >
          <h3>{fee.name}</h3>
          <p>Fees: ₹{fee.amount}</p>

          <button
            onClick={() =>
              setFees(fees.filter((item) => item.id !== fee.id))
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Fees;