const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const enrollRoutes = require("./routes/enroll");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use("/api/enroll", enrollRoutes);

// Server start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
