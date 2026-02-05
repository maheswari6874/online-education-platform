const express = require("express");
const router = express.Router();
const Enrollment = require("../models/Enrollment");

// Enroll user into course
router.post("/", async (req, res) => {
  const { userEmail, courseId } = req.body;

  try {
    const alreadyEnrolled = await Enrollment.findOne({
      userEmail,
      courseId,
    });

    if (alreadyEnrolled) {
      return res.status(400).json({ message: "Already enrolled" });
    }

    const enrollment = new Enrollment({ userEmail, courseId });
    await enrollment.save();

    res.json({ message: "Enrollment successful" });
  } catch (error) {
    res.status(500).json({ error });
  }
});

module.exports = router;
