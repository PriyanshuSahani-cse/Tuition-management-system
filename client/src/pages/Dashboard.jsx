import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  const students = JSON.parse(
    localStorage.getItem("students") || "[]"
  );

  const attendance = JSON.parse(
    localStorage.getItem("attendance") || "[]"
  );

  const fees = JSON.parse(
    localStorage.getItem("fees") || "[]"
  );

  const totalFees = fees.reduce(
    (sum, fee) => sum + Number(fee.amount),
    0
  );

  const presentStudents = attendance.filter(
    (record) => record.status === "Present"
  ).length;

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Tuition Management Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        <DashboardCard
          title="👨‍🎓 Total Students"
          value={students.length}
        />

        <DashboardCard
          title="📅 Attendance Records"
          value={attendance.length}
        />

        <DashboardCard
          title="💰 Total Fees"
          value={`₹${totalFees}`}
        />

        <DashboardCard
          title="✅ Present Students"
          value={presentStudents}
        />
      </div>
    </div>
  );
}

export default Dashboard;