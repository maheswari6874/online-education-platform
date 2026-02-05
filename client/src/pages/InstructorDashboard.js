function InstructorDashboard() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Instructor Dashboard</h1>
      <p style={styles.subheading}>Manage your courses here</p>

      <button style={styles.addBtn}>+ Add New Course</button>

      <div style={styles.courseList}>
        <div style={styles.card}>
          <h3>MERN Stack Development</h3>
          <p>Enrolled Students: 120</p>
        </div>

        <div style={styles.card}>
          <h3>React for Beginners</h3>
          <p>Enrolled Students: 80</p>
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
    color: "#16a34a"
  },
  subheading: {
    marginBottom: "20px",
    color: "#555"
  },
  addBtn: {
    backgroundColor: "#16a34a",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "30px"
  },
  courseList: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },
  card: {
    backgroundColor: "white",
    padding: "20px",
    width: "250px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  }
};

export default InstructorDashboard;
