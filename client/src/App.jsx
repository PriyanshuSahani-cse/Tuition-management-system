import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Attendance from "./pages/Attendance";
import Fees from "./pages/Fees";
import Settings from "./pages/Settings";
function App() {
  const [page, setPage] = useState("dashboard");

  return (
  <div style={{ display: "flex" }}>

    {/* Sidebar */}
    <div
      style={{
        width: "220px",
        minHeight: "100vh",
        background: "#111827",
        padding: "20px",
        borderRight: "1px solid #333",
      }}
    >
      <h2>📚 TMS</h2>

      <p
        onClick={() => setPage("dashboard")}
        style={{ cursor: "pointer" }}
      >
        🏠 Dashboard
      </p>

      <p
        onClick={() => setPage("students")}
        style={{ cursor: "pointer" }}
      >
        🎓 Students
      </p>

      <p
        onClick={() => setPage("attendance")}
        style={{ cursor: "pointer" }}
      >
        📄 Attendance
      </p>

      <p
  onClick={() => setPage("fees")}
  style={{ cursor: "pointer" }}
>
  💰 Fees
</p>
     <p
  onClick={() => setPage("settings")}
  style={{ cursor: "pointer" }}
>
  ⚙️ Settings
</p>
    </div>

    {/* Main Content */}
    <div style={{ flex: 1 }}>
      {page === "dashboard" ? (
        <Dashboard />
      ) : page === "students" ? (
        <Students />
      ) :page === "attendance" ?(
        <Attendance />
      ) : page === "fees" ? (
        <Fees />
      ) : page ==="settings" ? (
        <Settings />
      ) : null }
      
    </div>

  </div>
);
}

export default App;