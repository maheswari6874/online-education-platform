import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const cardsRef = useRef([]);
  const isMobile = window.innerWidth < 768;

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0) scale(1)";
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((el, i) => {
      if (el) {
        el.style.transitionDelay = `${i * 0.1}s`;
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  // Ripple + click animation
  const handleClick = (event, callback) => {
    createRipple(event);
    const btn = event.currentTarget;
    btn.style.transform = "scale(0.95)";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
      if (callback) callback();
    }, 150);
  };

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

  return (
    <div style={{ scrollBehavior: "smooth" }}>
      {/* HERO */}
      <div
        style={{
          ...styles.hero,
          backgroundAttachment: isMobile ? "scroll" : "fixed",
        }}
      >
        <div style={styles.overlay}>
          <h1 style={styles.title}>Learn Anytime, Anywhere</h1>
          <p style={styles.subtitle}>Upgrade your skills with industry-ready courses</p>

          <div>
            <button
              style={styles.primaryBtn}
              onClick={(e) => handleClick(e, () => navigate("/courses"))}
            >
              Explore Courses
            </button>
            <button
              style={styles.secondaryBtn}
              onClick={(e) => handleClick(e, () => navigate("/register"))}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div style={styles.whySection}>
        <h2 style={styles.sectionTitle}>Why Choose Us</h2>
        <p style={styles.sectionSubtitle}>Built for learners who want real-world impact</p>

        <div style={styles.whyGrid}>
          {whyData.map((item, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              style={styles.whyCard}
              onClick={(e) => handleClick(e)}
            >
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* PARALLAX */}
      <div
        style={{
          ...styles.parallaxMid,
          backgroundAttachment: isMobile ? "scroll" : "fixed",
        }}
      >
        <div style={styles.parallaxOverlay}>
          <h2 style={styles.parallaxText}>Skills that actually move your career forward</h2>
        </div>
      </div>
    </div>
  );
}

const whyData = [
  { title: "📚 Industry Courses", desc: "Skills companies hire for." },
  { title: "👨‍🏫 Expert Mentors", desc: "Learn from real professionals." },
  { title: "🎥 Self-Paced Learning", desc: "Learn anytime, stress-free." },
  { title: "💻 Hands-on Projects", desc: "Real-world simulations." },
  { title: "🔐 Personalized", desc: "Your learning path, your goals." },
  { title: "🚀 Career Growth", desc: "Confidence + portfolio." },
  { title: "🌍 Learn Anywhere", desc: "Any device, anywhere." },
  { title: "🏆 Certification", desc: "Proof that actually matters." },
];

const styles = {
  hero: {
    height: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1950&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundBlendMode: "overlay",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    background: "rgba(2,6,23,0.5)",
    width: "100%",
    padding: "140px 20px",
    textAlign: "center",
    borderRadius: "12px",
  },
  title: { fontSize: "56px", fontWeight: "800", color: "#fff", marginBottom: "20px" },
  subtitle: { fontSize: "22px", color: "#c7d2fe", marginBottom: "44px" },
  primaryBtn: {
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(to right, #0ea5e9, #2563eb)",
    color: "white",
    padding: "14px 36px",
    border: "none",
    borderRadius: "14px",
    marginRight: "16px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    boxShadow: "0 0 25px rgba(37,99,235,0.6)",
    transition: "all 0.3s ease",
  },
  secondaryBtn: {
    position: "relative",
    overflow: "hidden",
    background: "transparent",
    color: "white",
    padding: "14px 36px",
    border: "2px solid rgba(255,255,255,0.6)",
    borderRadius: "14px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  whySection: { padding: "120px 20px", background: "#020617", textAlign: "center" },
  sectionTitle: { fontSize: "40px", color: "white", marginBottom: "12px" },
  sectionSubtitle: { color: "#94a3b8", marginBottom: "70px" },
  whyGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  whyCard: {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    padding: "36px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "white",
    textAlign: "left",
    boxShadow: "0 15px 40px rgba(0,0,0,0.5)",
    opacity: 0,
    transform: "translateY(40px) scale(0.95)",
    transition: "all 0.6s cubic-bezier(0.19,1,0.22,1)",
    cursor: "pointer",
  },
  parallaxMid: {
    height: "70vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1950&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  parallaxOverlay: {
    backgroundColor: "rgba(2,6,23,0.45)",
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  parallaxText: {
    color: "white",
    fontSize: "38px",
    fontWeight: "700",
    maxWidth: "900px",
    textAlign: "center",
  },
};

export default Home;
