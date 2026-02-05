function function StudentDashboard() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome, Student 👋</h1>
      <p style={styles.subheading}>
        Here are your enrolled courses
      </p>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>MERN Stack Development</h3>
          <p>Progress: 40%</p>
          <button style={styles.button}>Continue Learning</button>
        </div>

        <div style={styles.card}>
          <h3>React for Beginners</h3>
          <p>Progress: 70%</p>
          <button style={styles.button}>Continue Learning</button>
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
    color: "#4f46e5"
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
    padding: "20px",
    width: "260px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },
  button: {
    marginTop: "10px",
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default StudentDashboard;
