import { useParams, useNavigate } from "react-router-dom";

function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Course data (same IDs)
  const courseData = {
    mern: {
      title: "MERN Stack Development",
      price: "₹2999",
    },
    react: {
      title: "React for Beginners",
      price: "₹1999",
    },
    javascript: {
      title: "JavaScript Mastery",
      price: "₹1499",
    },
    python: {
      title: "Python for Beginners",
      price: "₹1299",
    },
  };

  const course = courseData[id];

  if (!course) {
    return <h2 style={{ padding: "40px" }}>Course not found</h2>;
  }

  const handlePaid = () => {
    // After payment → go to learning page
    navigate(`/learn/${id}`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "14px",
          width: "380px",
          textAlign: "center",
          boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
        }}
      >
        <h2 style={{ color: "#4f46e5" }}>Payment</h2>

        <p style={{ marginTop: "10px" }}>
          <strong>Course:</strong> {course.title}
        </p>

        <p>
          <strong>Price:</strong>{" "}
          <span style={{ color: "#030a05f3", fontWeight: "bold" }}>
            {course.price}
          </span>
        </p>

        {/* QR Code Image */}
        <img
          src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PaymentDemo"
          alt="QR Code"
          style={{ margin: "20px 0" }}
        />

        <p style={{ fontSize: "14px", color: "#6b7280" }}>
          Scan the QR code to complete payment
        </p>

        <button
          onClick={handlePaid}
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "12px",
            background: "linear-gradient(90deg,#16a34a,#22c55e)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Paid ✅
        </button>
      </div>
    </div>
  );
}

export default Payment;
