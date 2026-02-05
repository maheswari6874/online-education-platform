import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function LearnCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  // 🔒 PROTECT PAGE (CHECK LOGIN)
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
    }
  }, [navigate]);

  const courseData = {
    mern: {
      title: "MERN Stack Development",
      video: "https://www.youtube.com/embed/7CqJlxBYj-M",
      description:
        "This course teaches full stack web development using MongoDB, Express, React, and Node.js.",
      mentor: "Mr. Arjun Kumar – Senior Full Stack Developer",
    },
    react: {
      title: "React for Beginners",
      video: "https://www.youtube.com/embed/bMknfKXIFA8",
      description:
        "Learn React from scratch and build beautiful user interfaces.",
      mentor: "Ms. Priya Sharma – Frontend Engineer",
    },
    javascript: {
      title: "JavaScript Mastery",
      video: "https://www.youtube.com/embed/W6NZfCO5SIk",
      description:
        "Become strong in JavaScript fundamentals and advanced concepts.",
      mentor: "Mr. Ravi Teja – JavaScript Expert",
    },
    python: {
      title: "Python for Beginners",
      video: "https://www.youtube.com/embed/_uQrJ0TkZlc",
      description:
        "Start your programming journey with Python in an easy way.",
      mentor: "Ms. Ananya Rao – Python Developer",
    },
  };

  const course = courseData[id];

  if (!course) {
    return <h2 style={{ padding: "40px" }}>Course not found</h2>;
  }

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "auto" }}>
      <h1 style={{ color: "#4f46e5" }}>{course.title}</h1>

      {/* Video Section */}
      <div style={{ margin: "20px 0" }}>
        <iframe
          width="100%"
          height="400"
          src={course.video}
          title="Course Video"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>

      {/* Course Description */}
      <h3>📘 Course Description</h3>
      <p>{course.description}</p>

      {/* Mentor Details */}
      <h3>👨‍🏫 Mentor</h3>
      <p>{course.mentor}</p>

      {/* Motivation Message */}
      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#ecfeff",
          borderLeft: "5px solid #06b6d4",
          borderRadius: "6px",
        }}
      >
        <h3>🎉 All the Best!</h3>
        <p>
          We wish you all the best on your learning journey. Stay consistent,
          practice daily, and never stop learning 🚀
        </p>
      </div>
    </div>
  );
}

export default LearnCourse;
