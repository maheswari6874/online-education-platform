import React from "react";

function About() {
  return (
    <div style={aboutStyles.container}>
      <h1 style={aboutStyles.heading}>About Us</h1>

      <p style={aboutStyles.text}>
        EduPlatform is an online education platform where students can
        learn new skills, enroll in courses, and grow their careers.
      </p>

      <p style={aboutStyles.text}>
        Our mission is to make quality education affordable and accessible
        to everyone.
      </p>
    </div>
  );
}

/* Styles for About page */
const aboutStyles = {
  container: {
    padding: "40px",
    minHeight: "80vh",
    backgroundColor: "#f9f9ff",
  },
  heading: {
    fontSize: "36px",
    color: "#4f46e5",
    marginBottom: "20px",
  },
  text: {
    fontSize: "18px",
    color: "#333",
    lineHeight: "1.6",
    marginBottom: "10px",
  },
};

export default About;
