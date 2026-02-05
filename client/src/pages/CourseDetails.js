import { useParams, useNavigate } from "react-router-dom";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const courseData = {
    mern: {
      title: "MERN Stack Development",
      description: "Learn MongoDB, Express, React and Node.js with real projects.",
      price: "₹2999",
      duration: "3 Months",
    },
    react: {
      title: "React for Beginners",
      description: "Learn React from scratch with hands-on practice.",
      price: "₹1999",
      duration: "2 Months",
    },
    javascript: {
      title: "JavaScript Mastery",
      description: "Master JavaScript fundamentals and advanced concepts.",
      price: "₹1499",
      duration: "2 Months",
    },
    python: {
      title: "Python for Beginners",
      description: "Start coding in Python from zero.",
      price: "₹1299",
      duration: "1.5 Months",
    },
  };

  const course = courseData[id];

  if (!course) return <h2>Course not found</h2>;

  const handleEnroll = () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    navigate("/login", { state: { courseId: id } });
    return;
  }

  // Logged in → go to payment page
  navigate(`/payment/${id}`);
};
;

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ color: "#4f46e5" }}>{course.title}</h1>
      <p>{course.description}</p>
      <p><strong>Duration:</strong> {course.duration}</p>
      <p><strong>Price:</strong> {course.price}</p>

      <button
        onClick={handleEnroll}
        style={{
          marginTop: "20px",
          padding: "12px 24px",
          background: "linear-gradient(90deg,#16a34a,#22c55e)",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Pay to Get Started
      </button>
    </div>
  );
}

export default CourseDetails;
