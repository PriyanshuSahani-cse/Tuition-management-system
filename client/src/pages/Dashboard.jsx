import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  return (
    <div>
      
  <div style={{ display: "flex" }}>

    {/* Sidebar */}


    {/* Main Content */}
  <div style={{ padding: "20px", flex: 1 }}>

  <h1
    style={{
      marginBottom: "30px",
      fontSize: "42px",
    }}
  >
    📚 Tuition Management Dashboard
  </h1>


      <div style={{ display: "flex", gap: "20px" }}>
        <DashboardCard title="Total Students" value="50" />
        <DashboardCard title="Fees Collected" value="₹25,000" />
        <DashboardCard title="Attendance" value="90%" />
      </div>

      <h2 style={{ marginTop: "40px" }}>Recent Activities</h2>

      
        <ul style={{ listStyle: "none", padding: 0 }}>
        <li>Rahul - Fee Submitted</li>
        <li>Priya - Present Today</li>
        <li>Aman - New Admission</li>
      </ul>
    </div>

  </div>
);
    </div>
  );
}

export default Dashboard;