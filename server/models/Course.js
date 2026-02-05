const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  courseId: String,   // mern, react, python
  title: String,
  price: String,
});

module.exports = mongoose.model("Course", courseSchema);
