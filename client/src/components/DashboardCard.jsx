function DashboardCard({ title, value }) {
  return (
    <div
      style={{
        border: "1px solid white",
        padding: "20px",
        borderRadius: "10px",
        width: "220px",
      }}
    >
      <h2>{title}</h2>
      <h3>{value}</h3>
    </div>
  );
}

export default DashboardCard;