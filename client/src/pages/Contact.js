function Contact() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Contact Us</h1>
      <p style={styles.text}>
        Have questions? Reach out to us at <strong>support@eduplatform.com</strong>
      </p>

      <form style={styles.form}>
        <input type="text" placeholder="Your Name" style={styles.input} />
        <input type="email" placeholder="Your Email" style={styles.input} />
        <textarea placeholder="Your Message" style={styles.textarea}></textarea>
        <button style={styles.button}>Send Message</button>
      </form>
    </div>
  );
}

const styles = {
  container: { padding: "40px", textAlign: "center" },
  heading: { color: "#4f46e5", marginBottom: "20px" },
  text: { color: "#555", marginBottom: "20px", fontSize: "16px" },
  form: { display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" },
  input: { padding: "10px", width: "300px", borderRadius: "5px", border: "1px solid #ccc" },
  textarea: { padding: "10px", width: "300px", height: "100px", borderRadius: "5px", border: "1px solid #ccc" },
  button: { padding: "10px 20px", backgroundColor: "#4f46e5", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }
};

export default Contact;
