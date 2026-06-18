import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        background: "#1f2937",
        color: "white",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
      }}
    >
      <h2>📚 Tuition App</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "30px",
        }}
      >
        <Link to="/" style={{ color: "white" }}>
          📊 Dashboard
        </Link>

        <Link to="/students" style={{ color: "white" }}>
          👨‍🎓 Students
        </Link>

        <Link to="/attendance" style={{ color: "white" }}>
          📅 Attendance
        </Link>

        <Link to="/fees" style={{ color: "white" }}>
          💰 Fees
        </Link>

        <Link to="/settings" style={{ color: "white" }}>
          ⚙️ Settings
        </Link>
      </div>
    </div>
  );
}

export default Navbar;