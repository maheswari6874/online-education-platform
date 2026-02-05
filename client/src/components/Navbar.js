import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
  }, []);

  // Ripple + click press
  const createRipple = (event) => {
    const button = event.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.className = "ripple";
    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) ripple.remove();
    button.appendChild(circle);
  };

  const handleClick = (event, callback) => {
    createRipple(event);
    const btn = event.currentTarget;
    btn.style.transform = "scale(0.95)";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
      if (callback) callback();
    }, 150);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
    window.location.reload();
  };

  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>EduPlatform</h2>

      <div style={styles.links}>
        <Link
          style={styles.link}
          onClick={(e) => handleClick(e, () => navigate("/"))}
        >
          Home
        </Link>
        <Link
          style={styles.link}
          onClick={(e) => handleClick(e, () => navigate("/courses"))}
        >
          Courses
        </Link>
        <Link
          style={styles.link}
          onClick={(e) => handleClick(e, () => navigate("/about"))}
        >
          About Us
        </Link>
        <Link
          style={styles.link}
          onClick={(e) => handleClick(e, () => navigate("/contact"))}
        >
          Contact
        </Link>

        {!isLoggedIn ? (
          <>
            <button
              style={styles.primaryBtn}
              onClick={(e) => handleClick(e, () => navigate("/register"))}
            >
              Register
            </button>
            <button
              style={styles.secondaryBtn}
              onClick={(e) => handleClick(e, () => navigate("/login"))}
            >
              Login
            </button>
          </>
        ) : (
          <button
            style={styles.primaryBtn}
            onClick={(e) => handleClick(e, handleLogout)}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    position: "fixed",
    width: "100%",
    top: 0,
    zIndex: 999,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "rgba(2,6,23,0.7)",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  },
  logo: { color: "#fff", fontSize: "24px", fontWeight: "800" },
  links: { display: "flex", gap: "16px", alignItems: "center" },
  link: {
    position: "relative",
    color: "#fff",
    textDecoration: "none",
    fontWeight: "600",
    padding: "8px 14px",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    overflow: "hidden",
  },
  primaryBtn: {
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(to right, #0ea5e9, #2563eb)",
    color: "#fff",
    padding: "10px 28px",
    border: "none",
    borderRadius: "14px",
    cursor: "pointer",
    fontWeight: "600",
    boxShadow: "0 0 20px rgba(37,99,235,0.5)",
    transition: "all 0.3s ease",
  },
  secondaryBtn: {
    position: "relative",
    overflow: "hidden",
    background: "transparent",
    color: "#fff",
    padding: "10px 28px",
    border: "2px solid rgba(255,255,255,0.6)",
    borderRadius: "14px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
};

export default Navbar;
