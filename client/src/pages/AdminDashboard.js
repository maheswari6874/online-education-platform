function AdminDashboard() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Admin Dashboard</h1>
      <p style={styles.subheading}>Platform Overview</p>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Total Students</h3>
          <p style={styles.count}>1500</p>
        </div>

        <div style={styles.card}>
          <h3>Total Instructors</h3>
          <p style={styles.count}>35</p>
        </div>

        <div style={styles.card}>
          <h3>Total Courses</h3>
          <p style={styles.count}>48</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px"
  },
  heading: {
    color: "#dc2626"
  },
  subheading: {
    marginBottom: "30px",
    color: "#555"
  },
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },
  card: {
    backgroundColor: "white",
    padding: "25px",
    width: "220px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center"
  },
  count: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#dc2626"
  }
};

export default AdminDashboard;
