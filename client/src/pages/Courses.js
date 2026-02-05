import { Link } from "react-router-dom";
function Courses() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Our Popular Courses</h1>
      <p style={styles.subheading}>
        Choose a course and start learning today 🚀
      </p>

      <div style={styles.grid}>
        {/* Course Card 1 */}
        <div style={styles.card}>
          <h3>MERN Stack Development</h3>
          <p>Full stack web development using MongoDB, Express, React & Node</p>
          <p style={styles.price}>₹2999</p>
          <Link to="/courses/mern">
  <button style={styles.button}>View Details</button>
</Link>

        </div>

        {/* Course Card 2 */}
        <div style={styles.card}>
          <h3>React for Beginners</h3>
          <p>Learn React from basics with hands-on projects</p>
          <p style={styles.price}>₹1999</p>
          <Link to="/courses/react">
  <button style={styles.button}>View Details</button>
</Link>
        </div>

        {/* Course Card 3 */}
        <div style={styles.card}>
          <h3>JavaScript Mastery</h3>
          <p>Become strong in JavaScript fundamentals & advanced concepts</p>
          <p style={styles.price}>₹1499</p>
          <Link to="/courses/javascript">
  <button style={styles.button}>View Details</button>
</Link>

        </div>

        {/* Course Card 4 */}
        <div style={styles.card}>
          <h3>Python for Beginners</h3>
          <p>Learn Python programming from scratch</p>
          <p style={styles.price}>₹1299</p>
          <Link to="/courses/python">
  <button style={styles.button}>View Details</button>
</Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 20px",
    textAlign: "center"
  },
  heading: {
    fontSize: "36px",
    color: "#4f46e5"
  },
  subheading: {
    marginBottom: "30px",
    color: "#555"
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  },
  card: {
    backgroundColor: "white",
    width: "260px",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    transition: "transform 0.3s"
  },
  price: {
    fontWeight: "bold",
    color: "#16a34a",
    margin: "10px 0"
  },
  button: {
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Courses;
