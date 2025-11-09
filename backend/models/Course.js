import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  videoUrl: String,
  stream: String,
});

const Course = mongoose.model("Course", courseSchema);

export default Course; // ✅ this fixes the error
