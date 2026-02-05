function VideoLesson() {
  return (
    <div style={styles.container}>
      {/* Video Section */}
      <div style={styles.videoSection}>
        <div style={styles.videoBox}>
          <h2>Lesson Video</h2>
          <p>Video Player Placeholder</p>
        </div>
      </div>

      {/* Lesson List */}
      <div style={styles.lessonSection}>
        <h3>Course Lessons</h3>

        <ul style={styles.list}>
          <li style={styles.item}>Introduction</li>
          <li style={styles.item}>Setup Environment</li>
          <li style={styles.item}>Basic Concepts</li>
          <li style={styles.item}>Project Demo</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px"
  },
  videoSection: {
    backgroundColor: "#000",
    height: "300px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    borderRadius: "10px"
  },
  videoBox: {
    textAlign: "center"
  },
  lessonSection: {
    marginTop: "30px"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  item: {
    backgroundColor: "white",
    padding: "12px",
    marginBottom: "10px",
    borderRadius: "6px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  }
};

export default VideoLesson;
