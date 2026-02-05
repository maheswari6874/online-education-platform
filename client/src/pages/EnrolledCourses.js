function EnrolledCourses() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>My Enrolled Courses</h1>

      <div style={styles.list}>
        <div style={styles.card}>
          <h3>MERN Stack Development</h3>
          <p>Status: In Progress</p>
          <button style={styles.button}>Go to Course</button>
        </div>

        <div style={styles.card}>
          <h3>React for Beginners</h3>
          <p>Status: Completed</p>
          <button style={styles.button}>View Course</button>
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
    color: "#4f46e5",
    marginBottom: "20px"
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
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

export default EnrolledCourses;
